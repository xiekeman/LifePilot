import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import { useAppStore } from './stores/app'
import { useChatStore } from './stores/chat'
import { useAIStore } from './stores/ai'
import { useNotificationsStore } from './stores/notifications'

import './styles/main.css'
import { createIcons, icons } from 'lucide'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)

// 初始化 stores
const appStore = useAppStore(pinia)
const chatStore = useChatStore(pinia)
const aiStore = useAIStore(pinia)
const notifStore = useNotificationsStore(pinia)

// 加载持久化状态
appStore.loadFromStorage()

// 全局错误处理
app.config.errorHandler = (err, vm, info) => {
  console.error('[Vue Error]', err, info)
  appStore.logError('vue-global', err)
}

app.mount('#app')

// ====== Lucide 图标自动渲染 ======
function renderIcons() {
  try {
    createIcons({ icons })
  } catch (e) {
    console.error('[Lucide] createIcons failed:', e)
  }
}

// 首次渲染
renderIcons()

// 监听 DOM 变化自动渲染（30ms 防抖）
let lucideTimer = null
const observer = new MutationObserver(() => {
  if (lucideTimer) clearTimeout(lucideTimer)
  lucideTimer = setTimeout(renderIcons, 30)
})
observer.observe(document.getElementById('app'), {
  childList: true,
  subtree: true
})
