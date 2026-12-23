<script>
  import TextBox from './design-systems/components/TextBox.svelte'

  let { text, ending } = $props()
</script>

<TextBox>
  {text}<br /><br /><em>{ending}</em>
</TextBox>
