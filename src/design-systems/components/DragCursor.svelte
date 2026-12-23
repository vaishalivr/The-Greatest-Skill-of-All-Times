<script>
  let { x = 0, y = 0, size = 144, visible = false } = $props()
</script>

<div
  class={visible ? 'drag-cursor visible' : 'drag-cursor'}
  aria-hidden="true"
  style:width={`${size}px`}
  style:left={`${x}px`}
  style:top={`${y}px`}
>
  DRAG
</div>

<style>
  .drag-cursor {
    position: absolute;
    z-index: 2;
    display: none;
    aspect-ratio: 1;
    place-items: center;
    border: 1px solid var(--color-text-inverse);
    border-radius: 50%;
    color: var(--color-text-inverse);
    font-family: var(--font-family-body);
    font-size: var(--font-size-caption);
    line-height: var(--line-height-body);
    pointer-events: none;
    transform: translate(-50%, -50%);
  }

  .drag-cursor.visible {
    visibility: visible;
  }

  @media (hover: hover) and (pointer: fine) and (min-width: 1025px) {
    .drag-cursor {
      display: grid;
      visibility: hidden;
    }
  }
</style>
