---
layout: false
---

<script setup>
import { onMounted } from 'vue'
import { useData, useRouter, withBase } from 'vitepress'

const { site } = useData()
const router = useRouter()

onMounted(() => {
  const locales = Object.keys(site.value.locales)
  var preferred = localStorage.getItem('preferred-language')
  if (locales.length && !locales.includes(preferred)) preferred = null
  router.go(withBase(`/${preferred || locales[0]}/`))
})
</script>