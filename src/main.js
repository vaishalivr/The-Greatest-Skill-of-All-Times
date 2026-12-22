import { mount } from 'svelte'
import './design-systems/tokens.css'
import './app.css'
import App from './App.svelte'

const app = mount(App, {
  target: /** @type {HTMLElement} */ (document.getElementById('app')),
})

export default app
