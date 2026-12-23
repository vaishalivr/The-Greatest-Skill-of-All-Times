<script>
  import ScratchReveal from './design-systems/components/ScratchReveal.svelte'
  import TextBlock from './design-systems/components/textBlock.svelte'

  let { title, titleBottom, scrollLocked, onComplete } = $props()
</script>

<ScratchReveal {scrollLocked} {onComplete}>
  <TextBlock text="A first thought is waiting beneath the surface. Scratch to reveal it." />
  {#snippet overlay()}
    <TextBlock as="h1" variant="title" titleBottom={titleBottom}>
      {title.before}<span class="title-cursive">{title.emphasis}</span>{title.after}
    </TextBlock>
  {/snippet}
</ScratchReveal>
