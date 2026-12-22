<script>
  let { text = '', children } = $props()
</script>

<p class="text-block">
  {#if children}
    {@render children()}
  {:else}
    {text}
  {/if}
</p>

<style>
  .text-block {
    box-sizing: border-box;
    width: 100%;
    max-width: var(--reading-width);
    margin: 0;
    padding-inline: var(--page-gutter);
    color: var(--color-text-primary);
    font-family: var(--font-family-body);
    font-size: var(--font-size-body);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-body);
    overflow-wrap: anywhere;
  }
</style>
