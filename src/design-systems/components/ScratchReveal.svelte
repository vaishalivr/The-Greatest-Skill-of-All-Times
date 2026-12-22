<script>
  import { onMount } from 'svelte'

  let {
    brushSize = 48,
    foregroundColor = 'var(--color-background-inverse)',
    children,
  } = $props()

  let container
  let canvas
  let colorProbe
  let initialized = $state(false)
  let revealedAll = $state(false)
  let dimensions = { width: 0, height: 0, pixelRatio: 0 }
  let strokes = []
  let activeStroke = null

  function getBrushSize() {
    const size = Number(brushSize)
    return Number.isFinite(size) && size > 0 ? size : 48
  }

  function getCanvasContext() {
    return canvas?.getContext('2d')
  }

  function drawStroke(context, points, width, height) {
    if (points.length === 0) return

    context.beginPath()
    context.globalCompositeOperation = 'destination-out'
    context.lineWidth = getBrushSize()
    context.lineCap = 'round'
    context.lineJoin = 'round'
    context.strokeStyle = '#000'
    context.fillStyle = '#000'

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

    const context = getCanvasContext()
    if (!context) return

    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    context.globalCompositeOperation = 'source-over'
    context.fillStyle = getComputedStyle(colorProbe).backgroundColor
    context.fillRect(0, 0, width, height)

    if (revealedAll) {
      context.clearRect(0, 0, width, height)
      return
    }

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

  function eraseSegment(previousPoint, point) {
    const context = getCanvasContext()
    if (!context || revealedAll) return

    const { width, height } = dimensions
    context.beginPath()
    context.globalCompositeOperation = 'destination-out'
    context.lineWidth = getBrushSize()
    context.lineCap = 'round'
    context.lineJoin = 'round'
    context.strokeStyle = '#000'
    context.moveTo(previousPoint.x * width, previousPoint.y * height)
    context.lineTo(point.x * width, point.y * height)
    context.stroke()
    context.globalCompositeOperation = 'source-over'
  }

  function startScratch(event) {
    if (revealedAll || (event.pointerType === 'mouse' && event.button !== 0)) return

    event.preventDefault()
    canvas.setPointerCapture(event.pointerId)
    activeStroke = [pointFromEvent(event)]
    strokes.push(activeStroke)
    drawStroke(getCanvasContext(), activeStroke, dimensions.width, dimensions.height)
  }

  function continueScratch(event) {
    if (!activeStroke) return

    const point = pointFromEvent(event)
    const previousPoint = activeStroke[activeStroke.length - 1]
    activeStroke.push(point)
    eraseSegment(previousPoint, point)
  }

  function endScratch() {
    activeStroke = null
  }

  function revealAll() {
    revealedAll = true
    strokes = []
    activeStroke = null
    redrawCanvas()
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
    style:background-color={initialized ? 'transparent' : 'var(--scratch-foreground-color)'}
  ></canvas>

  <span class="color-probe" bind:this={colorProbe} aria-hidden="true"></span>

  <button class="reveal-button" type="button" onclick={revealAll} disabled={revealedAll}>
    {revealedAll ? 'Content revealed' : 'Reveal all content'}
  </button>
</section>

<style>
  .scratch-reveal {
    position: relative;
    box-sizing: border-box;
    width: 100%;
    min-height: 100vh;
    min-height: 100svh;
    overflow: hidden;
    background: var(--color-surface-reading);
  }

  .content {
    box-sizing: border-box;
    display: grid;
    min-height: 100vh;
    min-height: 100svh;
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
    touch-action: none;
    cursor: crosshair;
  }

  .color-probe {
    position: absolute;
    width: 0;
    height: 0;
    overflow: hidden;
    visibility: hidden;
    background-color: var(--scratch-foreground-color);
  }

  .reveal-button {
    position: absolute;
    z-index: 2;
    top: var(--page-gutter);
    right: var(--page-gutter);
    padding: var(--space-2) var(--space-4);
    border: 1px solid var(--color-background-inverse);
    border-radius: 0;
    background: var(--color-surface-reading);
    color: var(--color-text-primary);
    font-family: var(--font-family-body);
    font-size: var(--font-size-caption);
    line-height: var(--line-height-body);
    cursor: pointer;
  }

  .reveal-button:focus-visible {
    outline: 2px solid var(--color-text-primary);
    outline-offset: 3px;
  }

  .reveal-button:disabled {
    cursor: default;
  }
</style>
