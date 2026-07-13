<template>
  <div class="app-shell" :class="{ 'has-input-bar': appStore.currentScreen === 'chat' }" :data-theme="appStore.state.ui.dark ? 'dark' : 'light'" :data-font-size="appStore.state.ui.fontSize || 'standard'">
    <!-- 离线提示条 -->
    <div v-if="!isOnline" class="offline-banner" role="status" aria-live="polite">
      当前处于离线模式
    </div>

    <transition name="page" mode="out-in">
      <component :is="currentScreenComponent" :key="appStore.currentScreen" />
    </transition>

    <!-- Bottom Tab Bar (hidden during onboarding & chat) -->
    <nav v-if="appStore.state.onboarded && !HIDE_TAB_SCREENS.includes(appStore.currentScreen)" class="tab-bar" role="tablist" aria-label="Main navigation">
      <button v-for="tab in tabs" :key="tab.key"
              class="tab-item"
              :data-tab-key="tab.key"
              :data-active="appStore.currentScreen === tab.key"
              :aria-selected="appStore.currentScreen === tab.key"
              @click="appStore.goTo(tab.key)"
              role="tab">
        <span class="tab-icon" aria-hidden="true" v-html="tab.icon"></span>
        <span class="tab-label">{{ tab.label }}</span>
      </button>
    </nav>

    <!-- Toast 容器 -->
    <div class="toast-container">
      <transition-group name="toast">
        <div
          v-for="t in appStore.toasts"
          :key="t.id"
          class="toast"
          :data-type="t.type || 'default'"
        >
          <i
            data-lucide="check-circle-2"
            v-if="t.type === 'success'"
            class="toast-icon"
          ></i>
          <i
            data-lucide="alert-circle"
            v-else-if="t.type === 'error'"
            class="toast-icon"
          ></i>
          <i
            data-lucide="info"
            v-else-if="t.type === 'info'"
            class="toast-icon"
          ></i>
          <span class="toast-text">{{ t.text }}</span>
        </div>
      </transition-group>
    </div>

    <!-- 成就解锁动效 -->
    <AchievementUnlockOverlay
      :visible="appStore.showAchievementOverlay"
      :queue="appStore.achievementQueue"
      @dismiss="appStore.dismissAchievement"
    />
  </div>
</template>

<script setup>
import { computed, onMounted, watch, nextTick } from 'vue'
import { useAppStore } from './stores/app'
import { useNotificationsStore } from './stores/notifications'
import { useDateSystem } from './composables/useDateSystem'
import { useNetworkStatus } from './composables/useNetworkStatus'

import HomeView from './views/HomeView.vue'
import PlanView from './views/PlanView.vue'
import TaskView from './views/TaskView.vue'
import ProfileView from './views/ProfileView.vue'
import ChatView from './views/ChatView.vue'
import OnboardingView from './views/OnboardingView.vue'
import NotificationsView from './views/NotificationsView.vue'
import AchievementsView from './views/AchievementsView.vue'
import WeeklyReportView from './views/WeeklyReportView.vue'
import AchievementUnlockOverlay from './components/AchievementUnlockOverlay.vue'

const appStore = useAppStore()
const notifStore = useNotificationsStore()
const dateSystem = useDateSystem()
const { isOnline } = useNetworkStatus()

// 网络状态监听：离线/恢复时弹出 toast 提示
watch(isOnline, (online) => {
  if (!online) {
    appStore.toast('网络已断开，部分功能不可用', 'error')
  } else {
    appStore.toast('网络已恢复', 'success')
  }
})

const tabs = [
  { key: 'home', label: '首页', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>' },
  { key: 'plan', label: '规划', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>' },
  { key: 'task', label: '任务', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>' },
  { key: 'profile', label: '我的', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' }
]

const screenMap = {
  home: HomeView,
  plan: PlanView,
  task: TaskView,
  profile: ProfileView,
  chat: ChatView,
  onboarding: OnboardingView,
  'notif-settings': NotificationsView,
  achievements: AchievementsView,
  'weekly-report': WeeklyReportView
}

// 隐藏 tab-bar 的页面（含子页面）
const HIDE_TAB_SCREENS = ['chat', 'onboarding', 'notif-settings', 'achievements', 'weekly-report']

const currentScreenComponent = computed(() => screenMap[appStore.currentScreen] || HomeView)

// 路由守卫：未完成 onboarding 时重定向
watch(() => appStore.currentScreen, (screen) => {
  if (!appStore.state.onboarded && !HIDE_TAB_SCREENS.includes(screen)) {
    appStore.currentScreen = 'onboarding'
    return
  }
  // 滚动到顶部
  nextTick(() => {
    const el = document.querySelector('.app-shell > main#page-body, .chat-body, .onboarding-shell, .settings-page > .settings-body')
    if (el) el.scrollTop = 0
  })
}, { immediate: true })

onMounted(() => {
  // 确保新用户进入 onboarding
  if (!appStore.state.onboarded && appStore.currentScreen !== 'onboarding') {
    appStore.currentScreen = 'onboarding'
  }

  // 日期系统检查
  dateSystem.advanceAllPlans()
  dateSystem.checkStreakReset()

  // 通知调度
  if (appStore.state.notifications?.enabled && appStore.state.notifications?.permission === 'granted') {
    notifStore.startScheduler()
  }
})
</script>

<style scoped>
.offline-banner {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 400;
  padding: 8px 16px;
  background-color: #e53935;
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);
}

.toast-container {
  position: fixed;
  bottom: 80px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 300;
  display: flex;
  flex-direction: column;
  gap: 8px;
  pointer-events: none;
}

/* Page transition - slide + fade 组合 */
.page-enter-active {
  transition: opacity 0.28s cubic-bezier(.2,.8,.2,1),
    transform 0.28s cubic-bezier(.2,.8,.2,1);
}
.page-leave-active {
  transition: opacity 0.18s cubic-bezier(.4,0,1,1),
    transform 0.18s cubic-bezier(.4,0,1,1);
}
.page-enter-from {
  opacity: 0;
  transform: translateY(8px) scale(0.99);
}
.page-leave-to {
  opacity: 0;
  transform: translateY(-4px) scale(0.99);
}

@media (prefers-reduced-motion: reduce) {
  .page-enter-active,
  .page-leave-active {
    transition: opacity 0.15s ease;
  }
  .page-enter-from,
  .page-leave-to {
    transform: none;
  }
}

/* Toast transition */
.toast-enter-active {
  transition: all 0.3s cubic-bezier(.2,.8,.2,1);
}
.toast-leave-active {
  transition: all 0.2s ease;
}
.toast-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.toast-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
