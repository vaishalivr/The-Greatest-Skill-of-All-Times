<script>
  let { text = '', as = 'p', variant = 'body', titleBottom = '10vh', children } = $props()
</script>

<svelte:element
  this={as}
  class={{ 'text-block': true, 'title-block': variant === 'title' }}
  style:bottom={variant === 'title' ? titleBottom : undefined}
>
  {#if children}
    {@render children()}
  {:else}
    {text}
  {/if}
</svelte:element>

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

  .title-block {
    position: absolute;
    inset-inline: 0;
    max-width: none;
    font-family: var(--font-family-heading);
    font-size: clamp(var(--font-size-subheading), 8vw, var(--font-size-display));
    line-height: var(--line-height-heading);
    text-align: center;
    color: var(--color-text-inverse);
  }

  .title-block :global(.title-cursive) {
    font-family: cursive;
  }
</style>
