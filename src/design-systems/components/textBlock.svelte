<script>
  let { text = '', as = 'p', variant = 'body', titleBottom = '10vh', children } = $props()
</script>

<svelte:element
  this={as}
  class={{
    'text-block': true,
    'title-block': variant === 'title',
    'screen-text': variant === 'screen',
  }}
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
    white-space: pre-line;
  }

  .title-block {
    position: absolute;
    inset-inline: 0;
    z-index: 1;
    max-width: none;
    font-family: var(--font-family-heading);
    font-size: clamp(var(--font-size-subheading), 8vw, var(--font-size-display));
    line-height: var(--line-height-heading);
    text-align: center;
    color: var(--color-text-inverse);
    text-shadow:
      -1px 0 var(--color-text-inverse),
      1px 0 var(--color-text-inverse),
      0 -1px var(--color-text-inverse),
      0 1px var(--color-text-inverse);
  }

  .text-block.screen-text {
    position: absolute;
    inset: 0;
    z-index: 0;
    max-width: none;
    padding: var(--page-gutter);
    font-size: clamp(0.375rem, min(2.3vw, 2.5vh), var(--font-size-subheading));
    line-height: 1.2;
    text-align: justify;
  }

  @media (max-width: 31.25rem) {
    .text-block.screen-text {
      font-size: clamp(0.375rem, min(2.5vw, 1.7vh), var(--font-size-subheading));
    }
  }

  .title-block :global(.title-cursive) {
    font-family: cursive;
  }
</style>
