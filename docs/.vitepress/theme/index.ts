import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import SessionHeader from './components/SessionHeader.vue'
import SessionDirectory from './components/SessionDirectory.vue'
import MermaidDiagram from './components/MermaidDiagram.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(SessionHeader),
    })
  },
  enhanceApp({ app }) {
    app.component('SessionDirectory', SessionDirectory)
    app.component('MermaidDiagram', MermaidDiagram)
  },
} satisfies Theme
