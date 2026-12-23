<script>
  import ScratchReveal from './design-systems/components/ScratchReveal.svelte'
  import TextBlock from './design-systems/components/textBlock.svelte'

  let { text } = $props()
</script>

<ScratchReveal>
  <TextBlock variant="screen" {text} />
</ScratchReveal>
