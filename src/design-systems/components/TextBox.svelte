<script>
  import TextBlock from './textBlock.svelte'

  let { text = '', children } = $props()
</script>

<div class="text-box">
  {#if children}
    <TextBlock>
      {@render children()}
    </TextBlock>
  {:else}
    <TextBlock {text} />
  {/if}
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
