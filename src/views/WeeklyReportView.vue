<template>
  <div class="report-page">
    <!-- Header -->
    <header class="report-header">
      <button class="icon-btn" @click="goBack" aria-label="返回">
        <i data-lucide="chevron-left"></i>
      </button>
      <h1 class="header-title">本周周报</h1>
      <button class="icon-btn" @click="generateReport" :disabled="generating" aria-label="刷新">
        <i :data-lucide="generating ? 'loader' : 'refresh-cw'"></i>
      </button>
    </header>

    <main id="page-body" class="report-body">
      <!-- 生成中骨架 -->
      <div v-if="generating && !report" class="report-loading">
        <div class="loading-ring">
          <i data-lucide="loader"></i>
        </div>
        <p class="loading-text">AI 正在分析本周数据...</p>
        <p class="loading-sub">生成个性化周报需要几秒钟</p>
      </div>

      <!-- 错误状态 -->
      <div v-else-if="error && !report" class="report-error">
        <div class="error-icon-wrap">
          <i data-lucide="alert-circle"></i>
        </div>
        <p class="error-title">周报生成失败</p>
        <p class="error-msg">{{ error }}</p>
        <button class="error-retry-btn" @click="generateReport">
          <i data-lucide="rotate-ccw"></i>
          <span>重试</span>
        </button>
      </div>

      <!-- 周报内容 -->
      <template v-else-if="report">
        <!-- Hero 区 -->
        <section class="report-hero">
          <div class="hero-aura"></div>
          <div class="hero-icon-wrap">
            <i data-lucide="sparkles"></i>
          </div>
          <p class="hero-label">AI 周报</p>
          <p class="hero-date">{{ reportDateLabel }}</p>
        </section>

        <!-- 数据概览 -->
        <section class="report-stats">
          <div class="stat-card">
            <div class="stat-icon stat-icon--done">
              <i data-lucide="check-circle-2"></i>
            </div>
            <div class="stat-info">
              <span class="stat-num">{{ report.weekDoneCount || 0 }}</span>
              <span class="stat-label">本周完成</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon stat-icon--streak">
              <i data-lucide="flame"></i>
            </div>
            <div class="stat-info">
              <span class="stat-num">{{ report.streak || 0 }}</span>
              <span class="stat-label">连续打卡</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon stat-icon--reflection">
              <i data-lucide="book-open"></i>
            </div>
            <div class="stat-info">
              <span class="stat-num">{{ report.weekReflectionCount || 0 }}</span>
              <span class="stat-label">本周反思</span>
            </div>
          </div>
        </section>

        <!-- AI 总结 -->
        <section v-if="report.summary" class="report-section">
          <div class="section-header">
            <i data-lucide="message-square"></i>
            <h2 class="section-title">本周总结</h2>
          </div>
          <div class="section-card">
            <p class="report-text">{{ report.summary }}</p>
          </div>
        </section>

        <!-- 亮点 + 建议 -->
        <section v-if="report.stats" class="report-section">
          <div class="highlight-suggestion">
            <div v-if="report.stats.highlight" class="highlight-card">
              <div class="hs-icon hs-icon--highlight">
                <i data-lucide="star"></i>
              </div>
              <div class="hs-content">
                <p class="hs-label">本周亮点</p>
                <p class="hs-text">{{ report.stats.highlight }}</p>
              </div>
            </div>
            <div v-if="report.stats.suggestion" class="highlight-card">
              <div class="hs-icon hs-icon--suggestion">
                <i data-lucide="lightbulb"></i>
              </div>
              <div class="hs-content">
                <p class="hs-label">改进建议</p>
                <p class="hs-text">{{ report.stats.suggestion }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- 下周鼓励 -->
        <section v-if="report.encouragement" class="report-section">
          <div class="section-header">
            <i data-lucide="heart"></i>
            <h2 class="section-title">下周鼓励</h2>
          </div>
          <div class="encourage-card">
            <p class="report-text">{{ report.encouragement }}</p>
          </div>
        </section>

        <!-- 下周关注 -->
        <section v-if="report.nextFocus" class="report-section">
          <div class="section-header">
            <i data-lucide="compass"></i>
            <h2 class="section-title">下周关注</h2>
          </div>
          <div class="focus-card">
            <div class="focus-icon">
              <i data-lucide="target"></i>
            </div>
            <p class="report-text">{{ report.nextFocus }}</p>
          </div>
        </section>

        <!-- 底部操作 -->
        <div class="report-actions">
          <button class="report-action-btn" @click="goToTask">
            <i data-lucide="check-square"></i>
            <span>去完成今日任务</span>
          </button>
        </div>
      </template>

      <!-- 空状态：无数据 -->
      <div v-else class="report-empty">
        <div class="empty-icon-wrap">
          <i data-lucide="file-text"></i>
        </div>
        <p class="empty-title">还没有周报</p>
        <p class="empty-desc">坚持几天后，AI 会为你生成本周总结</p>
        <button class="empty-cta" @click="generateReport">
          <i data-lucide="sparkles"></i>
          <span>生成本周周报</span>
        </button>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAppStore } from '../stores/app'
import { useAIStore } from '../stores/ai'
import { useHaptics } from '../composables/useHaptics'

const appStore = useAppStore()
const aiStore = useAIStore()
const haptics = useHaptics()

const report = ref(null)
const generating = ref(false)
const error = ref('')

const reportDateLabel = computed(() => {
  if (!report.value?.generatedAt) return ''
  const d = new Date(report.value.generatedAt)
  return `${d.getMonth() + 1}月${d.getDate()}日`
})

async function generateReport() {
  if (generating.value) return
  if (!appStore.state.plans || appStore.state.plans.length === 0) {
    appStore.toast('还没有计划，无法生成周报', 'info')
    return
  }

  generating.value = true
  error.value = ''
  haptics.light()

  try {
    const result = await aiStore.aiGenerateWeeklyReport(appStore.state)
    report.value = result
    haptics.success()

    // 缓存到 state
    if (!appStore.state.ui) appStore.state.ui = {}
    appStore.state.ui.lastWeeklyReport = result
    appStore.persist()
  } catch (e) {
    appStore.logError('weekly-report', e)
    error.value = e.message || '生成失败，请稍后重试'
    haptics.error()
  } finally {
    generating.value = false
  }
}

function goBack() {
  appStore.goBack()
}

function goToTask() {
  appStore.goTo('task')
}

onMounted(() => {
  // 加载缓存的周报
  const cached = appStore.state.ui?.lastWeeklyReport
  if (cached) {
    // 检查是否是本周的（7天内）
    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000
    if (cached.generatedAt && cached.generatedAt > weekAgo) {
      report.value = cached
      return
    }
  }
  // 自动生成
  if (appStore.state.plans?.length > 0) {
    generateReport()
  }
})
</script>

<style scoped>
.report-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
}

.report-header {
  position: sticky;
  top: 0;
  z-index: 10;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--space-lg);
  height: 56px;
  background: var(--color-bg-secondary);
  border-bottom: 1px solid var(--color-border-subtle);
}

.icon-btn {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-secondary);
  transition: background 0.2s var(--ease-soft), transform 0.2s var(--ease-soft);
}

.icon-btn:hover:not(:disabled) {
  background: var(--color-bg-tertiary);
}

.icon-btn:active:not(:disabled) {
  transform: scale(0.92);
}

.icon-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.icon-btn i, .icon-btn svg {
  width: 20px;
  height: 20px;
}

.header-title {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text-primary);
}

.report-body {
  flex: 1;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: var(--space-lg) var(--space-lg) var(--space-3xl);
}

/* 加载状态 */
.report-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-3xl) var(--space-lg);
  gap: var(--space-md);
  min-height: 60vh;
}

.loading-ring {
  width: 64px;
  height: 64px;
  border-radius: var(--radius-full);
  background: var(--color-primary-subtle);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: spin 1.5s linear infinite;
}

.loading-ring i, .loading-ring svg {
  width: 28px;
  height: 28px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.loading-text {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text-primary);
}

.loading-sub {
  font-size: var(--text-sm);
  color: var(--color-text-tertiary);
}

/* 错误状态 */
.report-error {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-3xl) var(--space-lg);
  gap: var(--space-md);
  text-align: center;
}

.error-icon-wrap {
  width: 64px;
  height: 64px;
  border-radius: var(--radius-full);
  background: rgba(181, 67, 58, 0.1);
  color: var(--state-error);
  display: flex;
  align-items: center;
  justify-content: center;
}

.error-icon-wrap i, .error-icon-wrap svg {
  width: 28px;
  height: 28px;
}

.error-title {
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--color-text-primary);
}

.error-msg {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  max-width: 280px;
}

.error-retry-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  padding: var(--space-md) var(--space-xl);
  background: var(--color-primary);
  color: var(--color-text-inverse);
  border-radius: var(--radius-full);
  font-size: var(--text-sm);
  font-weight: 600;
  margin-top: var(--space-sm);
}

.error-retry-btn i, .error-retry-btn svg {
  width: 16px;
  height: 16px;
}

/* Hero */
.report-hero {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-2xl) var(--space-lg);
  gap: var(--space-sm);
  overflow: hidden;
  margin-bottom: var(--space-xl);
}

.hero-aura {
  position: absolute;
  top: -40px;
  left: 50%;
  transform: translateX(-50%);
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--color-primary-subtle) 0%, transparent 70%);
  pointer-events: none;
}

.hero-icon-wrap {
  position: relative;
  z-index: 1;
  width: 56px;
  height: 56px;
  border-radius: var(--radius-full);
  background: var(--color-primary);
  color: var(--color-text-inverse);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 24px rgba(196, 101, 42, 0.25);
}

.hero-icon-wrap i, .hero-icon-wrap svg {
  width: 24px;
  height: 24px;
}

.hero-label {
  position: relative;
  z-index: 1;
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--color-text-primary);
}

.hero-date {
  position: relative;
  z-index: 1;
  font-size: var(--text-sm);
  color: var(--color-text-tertiary);
}

/* 数据概览 */
.report-stats {
  display: flex;
  gap: var(--space-sm);
  margin-bottom: var(--space-xl);
}

.stat-card {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-md) var(--space-sm);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border-subtle);
  box-shadow: var(--shadow-sm);
}

.stat-icon {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-icon--done {
  background: rgba(90, 143, 92, 0.12);
  color: var(--state-success);
}

.stat-icon--streak {
  background: var(--color-primary-subtle);
  color: var(--color-primary);
}

.stat-icon--reflection {
  background: rgba(90, 127, 181, 0.12);
  color: var(--state-info);
}

.stat-icon i, .stat-icon svg {
  width: 16px;
  height: 16px;
}

.stat-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.stat-num {
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--color-text-primary);
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.stat-label {
  font-size: 10px;
  color: var(--color-text-tertiary);
  font-weight: 500;
}

/* 区块 */
.report-section {
  margin-bottom: var(--space-lg);
}

.section-header {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-sm);
  padding: 0 var(--space-xs);
}

.section-header i, .section-header svg {
  width: 16px;
  height: 16px;
  color: var(--color-primary);
}

.section-title {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
}

.section-card {
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border-subtle);
  box-shadow: var(--shadow-sm);
  padding: var(--space-lg);
}

.report-text {
  font-size: var(--text-sm);
  color: var(--color-text-primary);
  line-height: 1.7;
}

/* 亮点 + 建议 */
.highlight-suggestion {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.highlight-card {
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border-subtle);
  box-shadow: var(--shadow-sm);
}

.hs-icon {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.hs-icon--highlight {
  background: rgba(196, 154, 42, 0.15);
  color: var(--state-warning);
}

.hs-icon--suggestion {
  background: rgba(90, 127, 181, 0.12);
  color: var(--state-info);
}

.hs-icon i, .hs-icon svg {
  width: 16px;
  height: 16px;
}

.hs-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.hs-label {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  font-weight: 600;
}

.hs-text {
  font-size: var(--text-sm);
  color: var(--color-text-primary);
  line-height: 1.5;
}

/* 鼓励卡片 */
.encourage-card {
  background: linear-gradient(135deg, var(--color-primary-subtle) 0%, var(--color-bg-secondary) 100%);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-primary-200);
  padding: var(--space-lg);
}

/* 关注卡片 */
.focus-card {
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border-subtle);
  border-left: 3px solid var(--color-primary);
  padding: var(--space-lg);
}

.focus-icon {
  width: 28px;
  height: 28px;
  border-radius: var(--radius-full);
  background: var(--color-primary-subtle);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.focus-icon i, .focus-icon svg {
  width: 14px;
  height: 14px;
}

/* 空状态 */
.report-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--space-3xl) var(--space-lg);
  gap: var(--space-md);
  text-align: center;
}

.empty-icon-wrap {
  width: 80px;
  height: 80px;
  border-radius: var(--radius-full);
  background: var(--color-primary-subtle);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
}

.empty-icon-wrap i, .empty-icon-wrap svg {
  width: 36px;
  height: 36px;
}

.empty-title {
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--color-text-primary);
}

.empty-desc {
  font-size: var(--text-sm);
  color: var(--color-text-tertiary);
  max-width: 260px;
}

.empty-cta {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  padding: var(--space-md) var(--space-xl);
  background: var(--color-primary);
  color: var(--color-text-inverse);
  border-radius: var(--radius-full);
  font-size: var(--text-sm);
  font-weight: 600;
  margin-top: var(--space-sm);
}

.empty-cta i, .empty-cta svg {
  width: 16px;
  height: 16px;
}

/* 底部操作 */
.report-actions {
  margin-top: var(--space-xl);
  display: flex;
  justify-content: center;
}

.report-action-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  padding: var(--space-md) var(--space-2xl);
  background: var(--color-primary);
  color: var(--color-text-inverse);
  border-radius: var(--radius-full);
  font-size: var(--text-sm);
  font-weight: 600;
  box-shadow: 0 4px 16px rgba(196, 101, 42, 0.2);
}

.report-action-btn i, .report-action-btn svg {
  width: 16px;
  height: 16px;
}
</style>
