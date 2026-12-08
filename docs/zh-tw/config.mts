import { defineAdditionalConfig } from 'vitepress'

export default defineAdditionalConfig({
  themeConfig: {
    sidebar: [
      {
        text: '入門',
        base: '/zh-tw/intro/',
        items: [
          {
            text: '快速開始',
            link: 'getting-started'
          },
          {
            text: 'API 用法',
            link: 'api-usage'
          }
        ]
      }
    ]
  }
})
