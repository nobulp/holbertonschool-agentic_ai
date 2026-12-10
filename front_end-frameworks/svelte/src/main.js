import { mount } from 'svelte'
import './global.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import App from './App.svelte'

const target = document.getElementById('app')

if (!target) {
  throw new Error('App element not found')
}

const app = mount(App, {
  target: target,
})

export default app