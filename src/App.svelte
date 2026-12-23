<script>
  import { onMount } from 'svelte'
  import FirstScreen from './firstScreen.svelte'
  import ScratchReveal from './design-systems/components/ScratchReveal.svelte'
  import TextBlock from './design-systems/components/textBlock.svelte'
  import TextBox from './design-systems/components/TextBox.svelte'
  import { screens } from './data/screens.js'
  import { interactionConfig } from './interaction.config.js'

  let firstScreenComplete = $state(false)
  let story

  onMount(() => {
    let wheelDelta = 0
    let navigating = false
    let navigationTimeout

    function navigate(direction) {
      if (!firstScreenComplete || navigating) return

      const currentScreen = Math.round(story.scrollTop / story.clientHeight)
      const screenCount = story.querySelectorAll('.screen').length
      const nextScreen = Math.max(0, Math.min(screenCount - 1, currentScreen + direction))
      if (nextScreen === currentScreen) return

      navigating = true
      story.scrollTo({
        top: nextScreen * story.clientHeight,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      })
      navigationTimeout = window.setTimeout(() => {
        navigating = false
      }, interactionConfig.scrollWheelCooldown)
    }

    function handleWheel(event) {
      event.preventDefault()

      if (!firstScreenComplete || navigating || event.deltaY === 0) {
        wheelDelta = 0
        return
      }

      const delta =
        event.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? event.deltaY * 16
          : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
            ? event.deltaY * story.clientHeight
            : event.deltaY

      if (wheelDelta !== 0 && Math.sign(wheelDelta) !== Math.sign(delta)) {
        wheelDelta = 0
      }
      wheelDelta += delta

      if (Math.abs(wheelDelta) < interactionConfig.scrollWheelThreshold) return

      const direction = Math.sign(wheelDelta)
      wheelDelta = 0
      navigate(direction)
    }

    function handleKeydown(event) {
      const target = event.target
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable || target.closest('input, textarea, select, button, a[href]'))
      ) {
        return
      }

      const direction =
        event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === ' '
          ? event.key === ' ' && event.shiftKey
            ? -1
            : 1
          : event.key === 'ArrowUp' || event.key === 'PageUp'
            ? -1
            : 0

      if (direction === 0) return

      event.preventDefault()
      wheelDelta = 0
      navigate(direction)
    }

    story.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('keydown', handleKeydown)

    return () => {
      story.removeEventListener('wheel', handleWheel)
      window.removeEventListener('keydown', handleKeydown)
      window.clearTimeout(navigationTimeout)
    }
  })
</script>

<main
  bind:this={story}
  class={{ story: true, 'scroll-locked': !firstScreenComplete }}
>
  <section class="screen" aria-label="Screen 1">
    <FirstScreen
      title={screens[0].title}
      titleBottom={interactionConfig.titleBottom}
      scrollLocked={!firstScreenComplete}
      onComplete={() => (firstScreenComplete = true)}
    />
  </section>

  <section class="screen" aria-label="Screen 2">
    <TextBox text="The day began beneath a quiet blue sky, and the world seemed to be waiting." />
  </section>

  <section class="screen" aria-label="Screen 3">
    <TextBox text="By evening, the same streets held a different story, shaped by every step." />
  </section>

  <section class="screen" aria-label="Screen 4">
    <ScratchReveal>
      <TextBlock text="What remains is not the path we took, but the colors we carried with us." />
    </ScratchReveal>
  </section>
</main>

<style>
  .story {
    width: 100%;
    height: 100dvh;
    overflow-y: auto;
    scroll-snap-type: y mandatory;
  }

  .story.scroll-locked {
    overflow: hidden;
    overscroll-behavior: none;
  }

  .screen {
    width: 100%;
    height: 100dvh;
    min-height: 100dvh;
    scroll-snap-align: start;
    scroll-snap-stop: always;
  }

  .screen :global(.scratch-reveal) {
    height: 100%;
    min-height: 100%;
  }
</style>
