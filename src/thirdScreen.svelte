<script>
  import TextBox from './design-systems/components/TextBox.svelte'

  let { text, author } = $props()
</script>

<TextBox>
  “{text}” — <em>{author}</em>
</TextBox>
