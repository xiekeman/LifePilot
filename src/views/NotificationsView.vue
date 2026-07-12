<template>
  <div class="settings-page">
    <!-- Header -->
    <header class="settings-header">
      <button class="icon-btn" @click="goBack" aria-label="返回">
        <i data-lucide="chevron-left"></i>
      </button>
      <h1 class="header-title">通知提醒</h1>
      <span class="header-placeholder"></span>
    </header>

    <main id="page-body" class="settings-body">
      <!-- 权限状态 -->
      <div class="ai-form-group">
        <label class="ai-form-label">权限状态</label>
        <div class="notif-permission-row">
          <span class="notif-permission-status" :class="notifPermissionClass">
            <i :data-lucide="notifPermission === 'granted' ? 'check-circle-2' : (notifPermission === 'denied' ? 'x-circle' : 'bell')"></i>
            <span>{{ notifPermissionText }}</span>
          </span>
          <button
            v-if="notifPermission !== 'granted'"
            class="modal-save-btn modal-save-btn--sm"
            @click="enableNotifications"
          >
            <i data-lucide="bell"></i>
            <span>授予权限</span>
          </button>
        </div>
        <p v-if="notifPermission === 'denied'" class="form-hint-block">
          浏览器已拒绝通知权限。请在浏览器设置中手动允许此站点发送通知。
        </p>
      </div>

      <!-- 提醒时间 -->
      <div class="ai-form-group">
        <label class="ai-form-label">每日提醒时间</label>
        <div class="time-input-row">
          <i data-lucide="clock" class="time-icon"></i>
          <input
            v-model="notifDraft.reminderTime"
            class="ai-form-input time-input"
            type="time"
          />
        </div>
        <p class="form-hint-block">每天此时若仍有未完成任务，将收到提醒</p>
      </div>

      <!-- streak 中断提醒 -->
      <div class="ai-form-row ai-form-row--card">
        <div class="ai-form-row-text">
          <span class="ai-form-label">Streak 中断提醒</span>
          <span class="ai-form-hint">连续打卡即将中断时提醒你</span>
        </div>
        <button
          class="ai-toggle"
          :data-on="notifDraft.streakAlert"
          @click="notifDraft.streakAlert = !notifDraft.streakAlert"
          aria-label="切换 streak 提醒"
        ></button>
      </div>

      <!-- 启用通知 -->
      <div class="ai-form-row ai-form-row--card">
        <div class="ai-form-row-text">
          <span class="ai-form-label">启用通知</span>
          <span class="ai-form-hint">总开关：开启后才会发送任何通知</span>
        </div>
        <button
          class="ai-toggle"
          :data-on="notifDraft.enabled"
          @click="notifDraft.enabled = !notifDraft.enabled"
          aria-label="切换启用通知"
        ></button>
      </div>

      <!-- 测试通知 -->
      <button
        class="ai-test-btn"
        :disabled="notifPermission !== 'granted'"
        @click="doTestNotification"
      >
        <i data-lucide="bell-ring"></i>
        <span>发送测试通知</span>
      </button>

      <!-- 当前状态 -->
      <div class="settings-status-card">
        <i :data-lucide="notifEnabled ? 'bell' : 'bell-off'" class="status-icon" :class="{ 'status-icon--on': notifEnabled }"></i>
        <div class="status-text">
          <span class="status-title">当前状态</span>
          <span class="status-desc">
            {{ notifEnabled ? '已启用 · ' + notifDraft.reminderTime : '未启用' }}
          </span>
        </div>
      </div>

      <!-- 功能说明 -->
      <div class="settings-info-card">
        <div class="info-card-title">
          <i data-lucide="info"></i>
          <span>通知功能说明</span>
        </div>
        <ul class="info-card-list">
          <li>每日提醒：到设定时间若仍有未完成任务，会收到通知</li>
          <li>Streak 提醒：连续打卡即将中断时提醒你坚持</li>
          <li>需保持浏览器开启才能收到通知</li>
          <li>添加到主屏幕后体验更佳</li>
        </ul>
      </div>
    </main>

    <!-- 底部固定保存按钮 -->
    <section class="settings-cta">
      <div class="settings-cta-inner">
        <button class="settings-save-btn" @click="save">
          <i data-lucide="check"></i>
          <span>保存设置</span>
        </button>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useAppStore } from '../stores/app'
import { useNotificationsStore } from '../stores/notifications'

const appStore = useAppStore()
const notifStore = useNotificationsStore()

const notifDraft = reactive({
  enabled: false,
  reminderTime: '09:00',
  streakAlert: true
})

const notifEnabled = computed(() => {
  const c = appStore.state.notifications || {}
  return !!c.enabled && c.permission === 'granted'
})

const notifPermission = computed(() => {
  return (appStore.state.notifications && appStore.state.notifications.permission) || 'default'
})

const notifPermissionText = computed(() => {
  const map = { granted: '已授予', denied: '已拒绝', default: '未授权' }
  return map[notifPermission.value] || '未授权'
})

const notifPermissionClass = computed(() => {
  return 'notif-permission--' + notifPermission.value
})

onMounted(() => {
  const cfg = appStore.state.notifications || {}
  notifDraft.enabled = !!cfg.enabled
  notifDraft.reminderTime = cfg.reminderTime || '09:00'
  notifDraft.streakAlert = cfg.streakAlert !== false
})

async function enableNotifications() {
  const result = await notifStore.requestPermission()
  if (result === 'granted') {
    appStore.toast('通知权限已授予', 'success')
  } else {
    appStore.toast('通知权限被拒绝', 'error')
  }
}

function doTestNotification() {
  notifStore.testNotification()
}

function goBack() {
  appStore.goBack()
}

function save() {
  const existing = appStore.state.notifications || {}
  appStore.state.notifications = {
    ...existing,
    enabled: notifDraft.enabled,
    reminderTime: notifDraft.reminderTime,
    streakAlert: notifDraft.streakAlert
  }
  appStore.persist()
  if (notifDraft.enabled && appStore.state.notifications.permission === 'granted') {
    notifStore.startScheduler()
  } else {
    notifStore.stopScheduler()
  }
  appStore.toast('通知设置已保存', 'success')
  appStore.goBack()
}
</script>

<style scoped>
.settings-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
}

/* === Header === */
.settings-header {
  position: sticky;
  top: 0;
  z-index: 10;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--space-lg);
  height: 44px;
  background: var(--color-bg-blur);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--color-border-subtle);
}

.header-title {
  font-size: var(--text-base);
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--color-text-primary);
}

.header-placeholder {
  width: 32px;
}

.icon-btn {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: var(--color-bg-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-primary);
  cursor: pointer;
  transition: background 0.2s var(--ease-soft),
    transform 0.2s var(--ease-soft);
}

.icon-btn:hover {
  background: var(--color-bg-tertiary);
}

.icon-btn:active {
  transform: scale(0.92);
}

.icon-btn i,
.icon-btn svg {
  width: 16px;
  height: 16px;
}

/* === Body === */
.settings-body {
  flex: 1 1 0%;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: var(--space-lg) var(--space-lg) calc(130px + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

/* === 权限状态行 === */
.notif-permission-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
}

.notif-permission-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-sm);
  font-weight: 500;
  padding: 6px var(--space-md);
  border-radius: var(--radius-full);
  background: var(--color-bg-tertiary);
  color: var(--color-text-secondary);
}

.notif-permission-status i,
.notif-permission-status svg {
  width: 14px;
  height: 14px;
}

.notif-permission--granted {
  background: rgba(90, 143, 92, 0.12);
  color: var(--state-success);
}

.notif-permission--denied {
  background: rgba(181, 67, 58, 0.12);
  color: var(--state-error);
}

.modal-save-btn--sm {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: none;
  padding: 0 var(--space-md);
  height: 32px;
  font-size: var(--text-xs);
}

.modal-save-btn--sm i,
.modal-save-btn--sm svg {
  width: 14px;
  height: 14px;
}

/* === 时间输入 === */
.time-input-row {
  position: relative;
  display: flex;
  align-items: center;
}

.time-icon {
  position: absolute;
  left: var(--space-md);
  width: 16px;
  height: 16px;
  color: var(--color-text-tertiary);
  pointer-events: none;
}

.time-input {
  padding-left: calc(var(--space-md) + 24px);
}

/* === 表单提示块 === */
.form-hint-block {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  line-height: 1.5;
  margin-top: 6px;
}

/* === 卡片式开关行 === */
.ai-form-row--card {
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
  padding: var(--space-md) var(--space-lg);
}

.ai-form-row-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ai-form-hint {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  line-height: 1.4;
}

/* === 测试按钮 === */
.ai-test-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
}

.ai-test-btn i,
.ai-test-btn svg {
  width: 16px;
  height: 16px;
}

/* === 状态卡 === */
.settings-status-card {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
}

.status-icon {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: var(--color-text-tertiary);
}

.status-icon--on {
  color: var(--state-success);
}

.status-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.status-title {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
}

.status-desc {
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-primary);
}

/* === 信息说明卡 === */
.settings-info-card {
  padding: var(--space-md) var(--space-lg);
  background: var(--color-primary-subtle);
  border: 1px solid var(--color-primary-100, var(--color-primary-200));
  border-radius: var(--radius-md);
}

.info-card-title {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-primary-700);
  margin-bottom: var(--space-sm);
}

.info-card-title i,
.info-card-title svg {
  width: 16px;
  height: 16px;
}

.info-card-list {
  margin: 0;
  padding-left: var(--space-lg);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.info-card-list li {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  line-height: 1.6;
}

/* === 底部固定 CTA === */
.settings-cta {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 20;
  background: linear-gradient(180deg, transparent 0%, var(--color-bg-blur) 30%, var(--color-bg) 60%);
  padding: var(--space-xl) var(--space-lg) calc(var(--space-lg) + env(safe-area-inset-bottom, 0px));
  pointer-events: none;
}

.settings-cta-inner {
  max-width: 480px;
  margin: 0 auto;
  pointer-events: auto;
}

.settings-save-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  width: 100%;
  height: 48px;
  background: var(--color-primary);
  color: var(--color-text-inverse);
  border-radius: var(--radius-lg);
  font-size: var(--text-base);
  font-weight: 600;
  letter-spacing: -0.01em;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(196, 101, 42, 0.24);
  transition: transform 0.2s var(--ease-soft),
    box-shadow 0.2s var(--ease-soft);
}

.settings-save-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(196, 101, 42, 0.32);
}

.settings-save-btn:active {
  transform: scale(0.98);
  box-shadow: 0 2px 6px rgba(196, 101, 42, 0.2);
}

.settings-save-btn i,
.settings-save-btn svg {
  width: 18px;
  height: 18px;
}
</style>
