import { defineAdditionalConfig } from 'vitepress'

export default defineAdditionalConfig({
  themeConfig: {
    sidebar: [
      {
        text: 'Introduction',
        base: '/en/intro/',
        items: [
          {
            text: 'Getting Started',
            link: 'getting-started'
          },
          {
            text: 'API Usage',
            link: 'api-usage'
          }
        ]
      }
    ]
  }
})
