<script>
  import TextBlock from './textBlock.svelte'

  let { text = '' } = $props()
</script>

<div class="text-box">
  <TextBlock {text} />
</div>

<style>
  .text-box {
    display: grid;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-height: 100dvh;
    place-items: center;
    background: var(--color-background);
  }
</style>
