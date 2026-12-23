<script>
  import { onMount } from 'svelte'
  import DragCursor from './DragCursor.svelte'

  const MAX_REMAINING_PIXEL_RATIO = 0.01

  let {
    brushSize = 144,
    foregroundColor = 'var(--color-background-inverse)',
    children,
    overlay,
    scrollLocked = false,
    onComplete,
  } = $props()

  let container
  let canvas
  let colorProbe
  let initialized = $state(false)
  let cursorX = $state(0)
  let cursorY = $state(0)
  let cursorVisible = $state(false)
  let dimensions = $state({ width: 0, height: 0, pixelRatio: 0 })
  let strokes = []
  let maskStrokes = $state([])
  let activeStroke = null
  let scratchComplete = $state(false)

  function getBrushSize() {
    const size = Number(brushSize)
    return Number.isFinite(size) && size > 0 ? size : 144
  }

  function updateMaskStrokes() {
    const { width, height } = dimensions
    const strokeWidth = getBrushSize()

    maskStrokes = strokes.map((points) => {
      const path = points
        .map((point, index) => {
          const command = index === 0 ? 'M' : 'L'
          return `${command} ${point.x * width} ${point.y * height}`
        })
        .join(' ')

      return {
        path,
        x: points[0].x * width,
        y: points[0].y * height,
        isPoint: points.length === 1,
        strokeWidth,
      }
    })
  }

  function getCanvasContext() {
    return canvas?.getContext('2d', { willReadFrequently: true })
  }

  function drawStroke(context, points, width, height) {
    if (points.length === 0) return

    context.beginPath()
    context.globalCompositeOperation = 'destination-out'
    context.lineWidth = getBrushSize()
    context.lineCap = 'round'
    context.lineJoin = 'round'

    if (points.length === 1) {
      context.arc(points[0].x * width, points[0].y * height, getBrushSize() / 2, 0, Math.PI * 2)
      context.fill()
    } else {
      context.moveTo(points[0].x * width, points[0].y * height)
      for (let index = 1; index < points.length; index += 1) {
        context.lineTo(points[index].x * width, points[index].y * height)
      }
      context.stroke()
    }

    context.globalCompositeOperation = 'source-over'
  }

  function redrawCanvas() {
    if (!canvas || !colorProbe) return

    const bounds = container.getBoundingClientRect()
    if (bounds.width === 0 || bounds.height === 0) return

    const pixelRatio = window.devicePixelRatio || 1
    const width = bounds.width
    const height = bounds.height
    const bitmapWidth = Math.round(width * pixelRatio)
    const bitmapHeight = Math.round(height * pixelRatio)

    if (
      dimensions.width !== width ||
      dimensions.height !== height ||
      dimensions.pixelRatio !== pixelRatio
    ) {
      canvas.width = bitmapWidth
      canvas.height = bitmapHeight
      dimensions = { width, height, pixelRatio }
    }
    updateMaskStrokes()

    const context = getCanvasContext()
    if (!context) return

    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    context.globalCompositeOperation = 'source-over'
    if (scratchComplete) {
      context.clearRect(0, 0, width, height)
      return
    }

    context.fillStyle = getComputedStyle(colorProbe).backgroundColor
    context.fillRect(0, 0, width, height)

    for (const stroke of strokes) {
      drawStroke(context, stroke, width, height)
    }
  }

  function pointFromEvent(event) {
    const bounds = canvas.getBoundingClientRect()
    return {
      x: Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width)),
      y: Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height)),
    }
  }

  function updateCursor(event) {
    if (event.pointerType !== 'mouse') return

    const bounds = container.getBoundingClientRect()
    cursorX = event.clientX - bounds.left
    cursorY = event.clientY - bounds.top
    cursorVisible =
      event.clientX >= bounds.left &&
      event.clientX <= bounds.right &&
      event.clientY >= bounds.top &&
      event.clientY <= bounds.bottom
  }

  function eraseSegment(previousPoint, point) {
    const context = getCanvasContext()
    if (!context) return

    const { width, height } = dimensions
    context.beginPath()
    context.globalCompositeOperation = 'destination-out'
    context.lineWidth = getBrushSize()
    context.lineCap = 'round'
    context.lineJoin = 'round'
    context.moveTo(previousPoint.x * width, previousPoint.y * height)
    context.lineTo(point.x * width, point.y * height)
    context.stroke()
    context.globalCompositeOperation = 'source-over'
  }

  function startScratch(event) {
    updateCursor(event)
    if (event.pointerType === 'mouse' && event.button !== 0) return

    canvas.setPointerCapture(event.pointerId)
    activeStroke = [pointFromEvent(event)]
    strokes.push(activeStroke)
    drawStroke(getCanvasContext(), activeStroke, dimensions.width, dimensions.height)
    updateMaskStrokes()
  }

  function continueScratch(event) {
    updateCursor(event)
    if (!activeStroke) return

    const point = pointFromEvent(event)
    const previousPoint = activeStroke[activeStroke.length - 1]
    activeStroke.push(point)
    eraseSegment(previousPoint, point)
    updateMaskStrokes()
  }

  function isScratchComplete() {
    const context = getCanvasContext()
    if (!context || canvas.width === 0 || canvas.height === 0) return false

    const { data } = context.getImageData(0, 0, canvas.width, canvas.height)
    const maxRemainingAlpha =
      Math.ceil(canvas.width * canvas.height * 255 * MAX_REMAINING_PIXEL_RATIO)
    let remainingAlpha = 0

    for (let index = 3; index < data.length; index += 4) {
      remainingAlpha += data[index]
      if (remainingAlpha > maxRemainingAlpha) return false
    }

    return true
  }

  function endScratch(event) {
    updateCursor(event)
    activeStroke = null

    if (onComplete && !scratchComplete && isScratchComplete()) {
      scratchComplete = true
      onComplete()
    }
  }

  function leaveCanvas(event) {
    if (event.pointerType === 'mouse' && !activeStroke) {
      cursorVisible = false
    }
  }

  $effect(() => {
    brushSize
    foregroundColor
    if (initialized) redrawCanvas()
  })

  onMount(() => {
    const resizeObserver = new ResizeObserver(redrawCanvas)
    resizeObserver.observe(container)
    window.addEventListener('resize', redrawCanvas)
    redrawCanvas()
    initialized = true

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', redrawCanvas)
    }
  })
</script>

<section
  class="scratch-reveal"
  bind:this={container}
  style:--scratch-foreground-color={foregroundColor}
>
  <div class="content">
    {#if children}
      {@render children()}
    {:else}
      <p>
        This is placeholder text beneath the scratchable surface. Drag or swipe across the screen
        to reveal it.
      </p>
    {/if}
  </div>

  <canvas
    class="foreground"
    bind:this={canvas}
    aria-hidden="true"
    onpointerdown={startScratch}
    onpointermove={continueScratch}
    onpointerup={endScratch}
    onpointercancel={endScratch}
    onpointerenter={updateCursor}
    onpointerleave={leaveCanvas}
    style:touch-action={scrollLocked ? 'none' : 'pan-y'}
    style:background-color={initialized ? 'initial' : 'var(--scratch-foreground-color)'}
  ></canvas>

  {#if overlay}
    <div class="overlay">
      {@render overlay({
        width: dimensions.width,
        height: dimensions.height,
        brushSize: getBrushSize(),
        strokes: maskStrokes,
        scratchComplete,
      })}
    </div>
  {/if}

  <span class="color-probe" bind:this={colorProbe} aria-hidden="true"></span>
  <DragCursor x={cursorX} y={cursorY} size={getBrushSize()} visible={cursorVisible} />
</section>

<style>
  .scratch-reveal {
    position: relative;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-height: 100vh;
    min-height: 100svh;
    min-height: 100dvh;
    overflow: hidden;
    background: var(--color-surface-reading);
  }

  .content {
    box-sizing: border-box;
    display: grid;
    min-height: 100vh;
    min-height: 100svh;
    min-height: 100dvh;
    place-content: center;
    width: 100%;
    padding: var(--page-gutter);
    color: var(--color-text-primary);
    font-family: var(--font-family-body);
    font-size: var(--font-size-body);
    line-height: var(--line-height-body);
  }

  .content :global(p) {
    width: 100%;
    max-width: var(--reading-width);
    margin: 0 auto;
  }

  .foreground {
    position: absolute;
    z-index: 1;
    inset: 0;
    display: block;
    width: 100%;
    height: 100%;
    cursor: crosshair;
  }

  .overlay {
    position: absolute;
    z-index: 2;
    inset: 0;
    pointer-events: none;
  }

  @media (hover: hover) and (pointer: fine) and (min-width: 1025px) {
    .foreground {
      cursor: none;
    }
  }

  .color-probe {
    position: absolute;
    width: 0;
    height: 0;
    overflow: hidden;
    visibility: hidden;
    background-color: var(--scratch-foreground-color);
  }

</style>
