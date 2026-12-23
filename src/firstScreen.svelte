<script>
  import ScratchReveal from './design-systems/components/ScratchReveal.svelte'
  import TextBlock from './design-systems/components/textBlock.svelte'

  let { title, text, titleBottom, scrollLocked, onComplete } = $props()
</script>

<ScratchReveal {scrollLocked} {onComplete}>
  <TextBlock variant="screen" {text} />
  {#snippet overlay({ width, height, brushSize, strokes, scratchComplete })}
    <svg
      class="title-mask-definitions"
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      aria-hidden="true"
    >
      <defs>
        <mask
          id="first-screen-covered-mask"
          maskUnits="userSpaceOnUse"
          maskContentUnits="userSpaceOnUse"
          x="0"
          y="0"
          width={width}
          height={height}
          style="mask-type: luminance"
        >
          <rect
            width={width}
            height={height}
            fill={scratchComplete ? 'var(--color-background-inverse)' : 'var(--color-background)'}
          />
          {#each strokes as stroke}
            {#if stroke.isPoint}
              <circle
                cx={stroke.x}
                cy={stroke.y}
                r={brushSize / 2}
                fill="var(--color-background-inverse)"
              />
            {:else}
              <path
                d={stroke.path}
                fill="none"
                stroke="var(--color-background-inverse)"
                stroke-width={stroke.strokeWidth}
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            {/if}
          {/each}
        </mask>
        <mask
          id="first-screen-revealed-mask"
          maskUnits="userSpaceOnUse"
          maskContentUnits="userSpaceOnUse"
          x="0"
          y="0"
          width={width}
          height={height}
          style="mask-type: luminance"
        >
          <rect
            width={width}
            height={height}
            fill={scratchComplete ? 'var(--color-background)' : 'var(--color-background-inverse)'}
          />
          {#each strokes as stroke}
            {#if stroke.isPoint}
              <circle
                cx={stroke.x}
                cy={stroke.y}
                r={brushSize / 2}
                fill="var(--color-background)"
              />
            {:else}
              <path
                d={stroke.path}
                fill="none"
                stroke="var(--color-background)"
                stroke-width={stroke.strokeWidth}
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            {/if}
          {/each}
        </mask>
      </defs>
    </svg>
    <div class="title-layer title-layer--covered">
      <TextBlock as="h1" variant="title" titleBottom={titleBottom}>
        {title.before}<span class="title-cursive">{title.emphasis}</span>{title.after}
      </TextBlock>
    </div>
    <div class="title-layer title-layer--revealed" aria-hidden="true">
      <TextBlock as="span" variant="title" titleBottom={titleBottom}>
        {title.before}<span class="title-cursive">{title.emphasis}</span>{title.after}
      </TextBlock>
    </div>
  {/snippet}
</ScratchReveal>

<style>
  .title-mask-definitions {
    position: absolute;
    width: 0;
    height: 0;
  }

  .title-layer {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .title-layer--covered {
    -webkit-mask: url(#first-screen-covered-mask);
    mask: url(#first-screen-covered-mask);
  }

  .title-layer--revealed {
    -webkit-mask: url(#first-screen-revealed-mask);
    mask: url(#first-screen-revealed-mask);
  }

  .title-layer--covered :global(.title-block) {
    color: var(--color-text-inverse);
  }

  .title-layer--revealed :global(.title-block) {
    color: var(--color-text-primary);
  }
</style>
