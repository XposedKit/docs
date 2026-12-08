import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import './style.css'

import { watch, onMounted } from 'vue'
import { useData } from 'vitepress'

export default {
  extends: DefaultTheme,
  enhanceApp({ app, router, siteData }) {
    // ...
  },
  setup() {
    const { localeIndex } = useData()
    onMounted(() => {
      watch(
        localeIndex,
        (value) => {
          localStorage.setItem('preferred-language', value)
        },
        { immediate: true }
      )
    })
  }
} satisfies Theme
