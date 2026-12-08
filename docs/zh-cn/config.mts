import { defineAdditionalConfig } from 'vitepress'

export default defineAdditionalConfig({
  themeConfig: {
    sidebar: [
      {
        text: '入门',
        base: '/zh-cn/intro/',
        items: [
          {
            text: '快速开始',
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
