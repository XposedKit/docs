import { defineConfig } from 'vitepress'

export default defineConfig({
  base: "./",
  srcDir: "docs",
  title: "XposedKit",
  description: "Documentation for XposedKit",
  themeConfig: {
    socialLinks: [
      { icon: 'github', link: 'https://github.com/XposedKit/XposedKit' }
    ]
  },
  locales: {
    'en': {
      label: 'English',
      lang: 'en'
    },
    'zh-cn': {
      label: '简体中文',
      lang: 'zh-Hans'
    },
    'zh-tw': {
      label: '繁體中文',
      lang: 'zh-Hant'
    }
  }
})
