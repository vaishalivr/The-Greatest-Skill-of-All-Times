<script>
  import FirstScreen from './firstScreen.svelte'
  import ScratchReveal from './design-systems/components/ScratchReveal.svelte'
  import TextBlock from './design-systems/components/textBlock.svelte'
  import TextBox from './design-systems/components/TextBox.svelte'
</script>

<main class="story">
  <section class="screen" aria-label="Screen 1">
    <FirstScreen />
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
  }

  .screen {
    width: 100%;
    height: 100dvh;
    min-height: 100dvh;
  }

  .screen :global(.scratch-reveal) {
    height: 100%;
    min-height: 100%;
  }
</style>
