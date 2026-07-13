<template>
  <main id="page-body" ref="homeBodyRef">
    <PullToRefreshIndicator
      :pull-distance="pullDistance"
      :refreshing="refreshing"
      :can-refresh="canRefresh"
    />
    <SkeletonLoader v-if="loading" type="home" />
    <template v-else>
    <!-- 顶部 Hero：今天只做这件事 -->
    <section class="home-hero">
      <div class="sun-cloud-icon" aria-hidden="true">
        <span class="sun-circle"></span>
        <span class="cloud-shape"></span>
      </div>
      <h1 class="hero-title">今天只做这件事</h1>
      <p class="hero-date">{{ dateStr }}</p>
    </section>

    <!-- 空状态：无计划 -->
    <section v-if="!hasPlans" class="empty-state">
      <div class="empty-icon-wrap">
        <i data-lucide="compass" class="empty-icon"></i>
      </div>
      <p class="empty-title">还没有计划</p>
      <p class="empty-desc">和 AI 聊聊，开启你的第一个改变计划</p>
      <button class="empty-state-cta" @click="goToChat">
        <i data-lucide="message-circle"></i>
        <span>开始和 AI 聊聊</span>
      </button>
    </section>

    <!-- 有计划：首页内容 -->
    <section v-else class="home-content">
      <!-- 统计概览栏 -->
      <div class="stats-bar">
        <div class="stat-chip">
          <i data-lucide="flame" class="stat-icon stat-icon--streak"></i>
          <div class="stat-info">
            <span class="stat-num"><CountUp :value="streak" /></span>
            <span class="stat-label">连续打卡</span>
          </div>
        </div>
        <div class="stat-chip">
          <i data-lucide="check-circle-2" class="stat-icon stat-icon--done"></i>
          <div class="stat-info">
            <span class="stat-num"><CountUp :value="completedTasksCount" /></span>
            <span class="stat-label">已完成</span>
          </div>
        </div>
        <div class="stat-chip">
          <i data-lucide="calendar-days" class="stat-icon stat-icon--days"></i>
          <div class="stat-info">
            <span class="stat-num"><CountUp :value="joinedDays" /></span>
            <span class="stat-label">第几天</span>
          </div>
        </div>
      </div>

      <!-- 多计划今日任务总览（冲突感知） -->
      <div v-if="crossPlanToday" class="cross-plan-card" :data-level="crossPlanToday.level">
        <div class="cp-header">
          <div class="cp-title-wrap">
            <i data-lucide="layers" class="cp-icon"></i>
            <div>
              <p class="cp-title">今日多计划总览</p>
              <p class="cp-sub">
                <span v-if="crossPlanToday.level === 'heavy'" class="cp-warn">任务较繁重</span>
                <span v-else-if="crossPlanToday.level === 'warning'" class="cp-warn">任务偏多</span>
                <span v-else>共 {{ crossPlanToday.totalTasks }} 个任务</span>
                · 剩余 {{ crossPlanToday.remaining }}
              </p>
            </div>
          </div>
          <div class="cp-total-ring">
            <svg width="36" height="36" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15" fill="none" stroke="var(--color-border-subtle)" stroke-width="3"/>
              <circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"
                      :stroke-dasharray="94.25"
                      :stroke-dashoffset="94.25 * (1 - (crossPlanToday.totalDone / crossPlanToday.totalTasks))"/>
            </svg>
            <span class="cp-ring-num">{{ Math.round(crossPlanToday.totalDone / crossPlanToday.totalTasks * 100) }}%</span>
          </div>
        </div>
        <div class="cp-plans">
          <button
            v-for="p in crossPlanToday.plans"
            :key="p.id"
            class="cp-plan-row"
            @click="switchPlan(p.id)"
          >
            <div class="cp-plan-icon" :style="{ background: p.iconBg || 'var(--color-primary-100)', color: p.iconColor || 'var(--color-primary)' }">
              <i :data-lucide="p.icon"></i>
            </div>
            <div class="cp-plan-info">
              <p class="cp-plan-name">{{ p.name }}</p>
              <div class="cp-plan-bar">
                <div class="cp-plan-fill" :style="{ width: p.progress + '%' }"></div>
              </div>
            </div>
            <span class="cp-plan-count">{{ p.done }}/{{ p.total }}</span>
          </button>
        </div>
      </div>

      <!-- 即将解锁的成就 -->
      <div v-if="upcomingAchievement" class="upcoming-card" @click="goToAchievements">
        <div class="upcoming-icon" :style="{ '--r-color': upcomingAchievement.rarityColor }">
          <i :data-lucide="upcomingAchievement.icon"></i>
        </div>
        <div class="upcoming-info">
          <p class="upcoming-label">即将解锁</p>
          <p class="upcoming-name">{{ upcomingAchievement.name }}</p>
          <div class="upcoming-progress">
            <div class="upcoming-bar">
              <div class="upcoming-fill" :style="{ width: upcomingAchievement.progressPercent + '%' }"></div>
            </div>
            <span class="upcoming-text">{{ upcomingAchievement.progressText }}</span>
          </div>
        </div>
        <i data-lucide="chevron-right" class="upcoming-arrow"></i>
      </div>

      <!-- 今日微步骤预览 -->
      <div v-if="activeMilestone" class="today-section">
        <div class="section-label">
          <i data-lucide="footprints" class="section-icon"></i>
          <span class="section-text">今日微步骤 · {{ activeMilestone.weekLabel }}</span>
        </div>

        <div class="steps-preview">
          <div
            v-for="(step, idx) in previewSteps"
            :key="step.id || idx"
            class="step-card"
            :class="{
              'step-card--done': step.status === 'done',
              'step-card--active': step.status === 'active',
              'step-card--locked': step.status === 'locked' || (!step.status && idx > 0 && previewSteps[idx-1].status !== 'done')
            }"
            @click="goToTask"
          >
            <span class="step-checkbox" :class="'step-checkbox--' + (step.status === 'done' ? 'done' : (step.status === 'active' ? 'active' : 'locked'))">
              <svg v-if="step.status === 'done'" class="checkmark-svg" viewBox="0 0 14 14" fill="none">
                <path d="M3 7.5L6 10.5L11 4" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg v-else-if="step.status === 'locked' || (!step.status && idx > 0 && previewSteps[idx-1].status !== 'done')"
                   width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </span>
            <div class="step-body">
              <div class="step-title-row">
                <p class="step-title" :class="{ 'is-done': step.status === 'done' }">{{ step.title }}</p>
                <span v-if="step.status === 'done'" class="badge-done">已完成</span>
                <span v-else-if="step.status === 'active'" class="badge-active">进行中</span>
              </div>
              <p v-if="step.hint && step.status !== 'done'" class="step-hint">{{ step.hint }}</p>
            </div>
          </div>

          <!-- 全部完成提示 -->
          <div v-if="allStepsDone" class="all-done-hint" @click="goToTask">
            <i data-lucide="check-circle-2"></i>
            <span>今日任务已全部完成，去记录反思</span>
            <i data-lucide="arrow-right" class="arrow-icon"></i>
          </div>

          <!-- 查看更多 -->
          <button v-else class="view-more-btn" @click="goToTask">
            <span>{{ remainingStepsCount > 0 ? `查看全部 ${stepsTotalCount} 步` : '去完成任务' }}</span>
            <i data-lucide="arrow-right"></i>
          </button>
        </div>
      </div>

      <!-- 当前计划预览 -->
      <div class="plan-section">
        <div class="section-label">
          <i data-lucide="target" class="section-icon"></i>
          <span class="section-text">当前计划</span>
        </div>
        <article class="plan-card preview-card" @click="goToPlan">
          <div class="preview-header">
            <div class="preview-icon" :style="iconStyle">
              <i :data-lucide="planIcon"></i>
            </div>
            <div class="preview-info">
              <h2 class="preview-name">{{ planName }}</h2>
              <p class="preview-meta">{{ weekLabel }} · {{ progressText }}</p>
            </div>
            <div class="preview-progress">
              <span class="progress-num">{{ progressPercent }}%</span>
              <div class="progress-bar">
                <div class="progress-fill" :style="{ width: progressPercent + '%' }"></div>
              </div>
            </div>
          </div>
          <div class="preview-footer">
            <span class="week-tasks">
              <i data-lucide="check-circle-2"></i>
              <span>{{ weekTasksLabel }}</span>
            </span>
            <button class="start-btn" @click.stop="goToTask">
              <span>开始今日任务</span>
              <i data-lucide="arrow-right"></i>
            </button>
          </div>
        </article>

        <!-- 其他计划切换 -->
        <div v-if="otherPlans.length" class="plan-pills">
          <button
            v-for="p in otherPlans"
            :key="p.id"
            class="plan-pill"
            @click="switchPlan(p.id)"
          >
            <i :data-lucide="p.icon || 'compass'"></i>
            <span>{{ p.name }}</span>
          </button>
          <button v-if="appStore.activePlans.length > 1" class="plan-pill plan-pill--more" @click="goToPlan">
            <i data-lucide="layout-grid"></i>
            <span>查看全部</span>
          </button>
        </div>
      </div>

      <!-- 快捷入口 -->
      <div class="quick-actions">
        <button class="quick-action quick-action--primary" @click="goToChat">
          <div class="qa-icon-wrap qa-icon-wrap--primary">
            <i data-lucide="message-circle"></i>
          </div>
          <div class="qa-text">
            <span class="qa-title">和 AI 聊聊</span>
            <span class="qa-desc">探索新的改变方向</span>
          </div>
          <i data-lucide="chevron-right" class="qa-arrow"></i>
        </button>
        <button class="quick-action quick-action--secondary" @click="goToPlan">
          <div class="qa-icon-wrap qa-icon-wrap--secondary">
            <i data-lucide="layout-list"></i>
          </div>
          <div class="qa-text">
            <span class="qa-title">查看全部计划</span>
            <span class="qa-desc">管理你的执行计划</span>
          </div>
          <i data-lucide="chevron-right" class="qa-arrow"></i>
        </button>
        <button class="quick-action quick-action--report" @click="goToWeeklyReport">
          <div class="qa-icon-wrap qa-icon-wrap--report">
            <i data-lucide="file-text"></i>
          </div>
          <div class="qa-text">
            <span class="qa-title">本周周报</span>
            <span class="qa-desc">AI 总结你的本周表现</span>
          </div>
          <i data-lucide="chevron-right" class="qa-arrow"></i>
        </button>
      </div>

      <div class="encouragement-footer">
        <p>坚持到这里的你，已经很了不起了</p>
        <i data-lucide="heart"></i>
      </div>
    </section>
    </template>
  </main>
</template>

<script setup>
import { computed, ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useHaptics } from '../composables/useHaptics'
import { usePullToRefresh } from '../composables/usePullToRefresh'
import { useDateSystem } from '../composables/useDateSystem'
import { getUpcomingAchievements, RARITY, achievements as allAchievements, checkAchievements } from '../data/achievements'
import SkeletonLoader from '../components/SkeletonLoader.vue'
import PullToRefreshIndicator from '../components/PullToRefreshIndicator.vue'
import CountUp from '../components/CountUp.vue'
import { useAppStore } from '../stores/app'
import { todayStr, daysBetween } from '../utils/date'

const appStore = useAppStore()

const haptics = useHaptics()
const dateSystem = useDateSystem()

const loading = ref(true)
const homeBodyRef = ref(null)
const { refreshing, pullDistance, canRefresh, setContainer, cleanup } = usePullToRefresh({
  onRefresh: async () => {
    haptics.light()
    dateSystem.advanceAllPlans()
    await new Promise(r => setTimeout(r, 600))
    haptics.success()
  }
})

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']

const hasPlans = computed(() => appStore.activePlans.length > 0)
const activePlan = computed(() => appStore.activePlan)

const userName = computed(() => appStore.state.user?.name || '朋友')

const dateStr = computed(() => {
  const d = new Date()
  return `${d.getMonth() + 1}月${d.getDate()}日 周${WEEKDAYS[d.getDay()]}`
})

const streak = computed(() => appStore.state.user?.streak || 0)

const joinedDays = computed(() => {
  const joined = appStore.state.user?.joinedAt
  if (!joined) return 1
  return Math.max(1, Math.ceil((Date.now() - joined) / (24 * 60 * 60 * 1000)))
})

// 已完成任务总数（所有计划）
const completedTasksCount = computed(() => {
  let count = 0
  appStore.state.plans.forEach(plan => {
    if (!plan.phases) return
    plan.phases.forEach(ph => {
      if (!ph.milestones) return
      ph.milestones.forEach(ms => {
        if (!ms.subTasks) return
        count += ms.subTasks.filter(t => t.status === 'done').length
      })
    })
  })
  return count
})

// 当前活跃里程碑
const activeMilestone = computed(() => {
  const plan = activePlan.value
  if (!plan || !plan.phases) return null
  for (const phase of plan.phases) {
    if (!phase.milestones) continue
    for (const ms of phase.milestones) {
      if (ms.status === 'active') return ms
    }
  }
  // 兜底：取第一个未完成的里程碑
  for (const phase of plan.phases) {
    if (!phase.milestones) continue
    for (const ms of phase.milestones) {
      if (ms.status !== 'done') return ms
    }
  }
  return null
})

// 今日步骤：按 dayOffset 过滤今天的所有子任务
const todayDayOffset = computed(() => {
  const plan = activePlan.value
  if (!plan || !plan.meta || !plan.meta.startDate) return 1
  return Math.max(1, daysBetween(plan.meta.startDate, todayStr()) + 1)
})

const allSteps = computed(() => {
  const plan = activePlan.value
  if (!plan || !plan.phases) return []
  // 取 active 里程碑的子任务作为今日预览
  const ms = activeMilestone.value
  return (ms && ms.subTasks) || []
})
const stepsTotalCount = computed(() => allSteps.value.length)
const remainingStepsCount = computed(() => Math.max(0, stepsTotalCount.value - 3))

const allStepsDone = computed(() => {
  const list = allSteps.value
  if (!list.length) return false
  return list.every(t => t.status === 'done')
})

const planIcon = computed(() => activePlan.value?.icon || 'compass')
const planName = computed(() => activePlan.value?.name || '我的计划')
const planIconStyle = computed(() => ({
  background: activePlan.value?.iconBg || 'var(--color-primary-100)',
  color: activePlan.value?.iconColor || 'var(--color-primary)'
}))

const weekLabel = computed(() => {
  const plan = activePlan.value
  if (!plan) return ''
  const cw = plan.currentWeek || 1
  const tw = plan.totalWeeks || cw
  return `第 ${cw}/${tw} 周`
})

const allMilestones = computed(() => {
  const plan = activePlan.value
  if (!plan || !plan.phases) return []
  return plan.phases.flatMap(p => p.milestones || [])
})

// 统一进度：doneTasks / totalTasks
const progressPercent = computed(() => {
  const plan = activePlan.value
  if (!plan) return 0
  let total = 0
  let done = 0
  for (const ph of plan.phases || []) {
    for (const ms of ph.milestones || []) {
      for (const t of ms.subTasks || []) {
        total++
        if (t.status === 'done') done++
      }
    }
  }
  return total > 0 ? Math.round((done / total) * 100) : 0
})

const progressText = computed(() => {
  const plan = activePlan.value
  if (!plan) return ''
  let total = 0
  let done = 0
  for (const ph of plan.phases || []) {
    for (const ms of ph.milestones || []) {
      for (const t of ms.subTasks || []) {
        total++
        if (t.status === 'done') done++
      }
    }
  }
  return `${done}/${total} 任务`
})

const weekTasksLabel = computed(() => {
  const list = allSteps.value
  if (!list.length) return '查看今日任务'
  const done = list.filter(t => t.status === 'done').length
  return `本周 ${done}/${list.length} 任务`
})

const otherPlans = computed(() => {
  const activeId = appStore.state.activePlanId
  return appStore.activePlans.filter(p => p.id !== activeId).slice(0, 3)
})

// 多计划今日任务冲突感知
const crossPlanToday = computed(() => {
  const plans = appStore.activePlans
  if (plans.length < 2) return null
  const result = []
  let totalTasks = 0
  let totalDone = 0
  for (const plan of plans) {
    if (!plan.phases || !plan.meta || !plan.meta.startDate) continue
    const offset = Math.max(1, daysBetween(plan.meta.startDate, todayStr()) + 1)
    let planTotal = 0
    let planDone = 0
    for (const ph of plan.phases) {
      if (!ph.milestones) continue
      for (const ms of ph.milestones) {
        if (!ms.subTasks) continue
        for (const t of ms.subTasks) {
          if (t.dayOffset === offset) {
            planTotal++
            if (t.status === 'done') planDone++
          }
        }
      }
    }
    if (planTotal > 0) {
      result.push({
        id: plan.id,
        name: plan.name,
        icon: plan.icon || 'compass',
        iconBg: plan.iconBg,
        iconColor: plan.iconColor,
        total: planTotal,
        done: planDone,
        progress: Math.round(planDone / planTotal * 100)
      })
      totalTasks += planTotal
      totalDone += planDone
    }
  }
  if (result.length < 2) return null
  // 负荷等级：>8 繁重 / >5 偏多 / 其他 正常
  let level = 'normal'
  if (totalTasks > 8) level = 'heavy'
  else if (totalTasks > 5) level = 'warning'
  return {
    plans: result,
    totalTasks,
    totalDone,
    remaining: totalTasks - totalDone,
    level
  }
})

// 即将解锁的成就（进度最高的一个）
const upcomingAchievement = computed(() => {
  const list = getUpcomingAchievements(appStore.state, 1)
  if (!list.length) return null
  const item = list[0]
  // 合并定义补齐字段
  const def = allAchievements.find(a => a.id === item.id) || {}
  const rInfo = RARITY[def.rarity || 'common'] || RARITY.common
  let progressText = item.progress
  let progressPercent = 0
  if (typeof progressText === 'string') {
    const m = progressText.match(/^(\d+)\s*\/\s*(\d+)$/)
    if (m) {
      const cur = parseInt(m[1], 10)
      const total = parseInt(m[2], 10)
      progressPercent = total > 0 ? Math.round((cur / total) * 100) : 0
    }
  }
  return {
    id: item.id,
    name: def.name || item.name || '神秘成就',
    icon: def.icon || 'sparkles',
    rarity: def.rarity || 'common',
    rarityColor: rInfo.color,
    rarityGlow: rInfo.glow,
    progressText,
    progressPercent
  }
})

function goToChat() {
  appStore.goTo('chat')
}

function goToTask() {
  appStore.goTo('task')
}

function goToPlan() {
  appStore.goTo('plan')
}

function goToWeeklyReport() {
  appStore.goTo('weekly-report')
}

function goToAchievements() {
  haptics.select()
  appStore.goTo('achievements')
}

function switchPlan(id) {
  appStore.switchPlan(id)
}

onMounted(() => {
  loading.value = true
  // 同步成就进度（不触发解锁动效，仅更新 progress 字段供"即将解锁"展示）
  try {
    const newly = checkAchievements(appStore.state)
    if (newly.length > 0) appStore.persist()
  } catch (e) { /* 忽略 */ }
  setTimeout(() => {
    loading.value = false
    nextTick(() => {
      if (homeBodyRef.value) setContainer(homeBodyRef.value)
    })
  }, 300)
})

onUnmounted(() => {
  cleanup()
})
</script>

<style scoped>
/* === Hero === */
.home-hero {
  background: linear-gradient(180deg, var(--color-primary-50) 0%, var(--color-bg) 100%);
  padding: var(--space-xl) var(--space-lg) var(--space-2xl);
  text-align: center;
}

.sun-cloud-icon {
  position: relative;
  width: 40px;
  height: 24px;
  margin: 0 auto var(--space-md);
}

.sun-circle {
  width: 20px;
  height: 20px;
  border-radius: var(--radius-full);
  background: var(--color-primary-300);
  box-shadow: 0 0 0 3px var(--color-primary-100);
  position: absolute;
  left: 0;
  top: 2px;
}

.cloud-shape {
  width: 22px;
  height: 12px;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-full);
  position: absolute;
  right: 0;
  bottom: 0;
}

.cloud-shape::before {
  content: '';
  position: absolute;
  width: 12px;
  height: 12px;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-full);
  top: -6px;
  left: 3px;
}

.cloud-shape::after {
  content: '';
  position: absolute;
  width: 8px;
  height: 8px;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-full);
  top: -3px;
  left: 11px;
}

.hero-title {
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--color-primary);
  line-height: 1.3;
  text-wrap: balance;
  word-break: keep-all;
}

.hero-date {
  font-size: var(--text-sm);
  color: var(--color-text-tertiary);
  margin-top: var(--space-xs);
}

/* === Home Content === */
.home-content {
  padding: 0 var(--space-lg) var(--space-xl);
  display: flex;
  flex-direction: column;
  gap: var(--space-xl);
}

/* === 统计概览栏 === */
.stats-bar {
  display: flex;
  gap: var(--space-sm);
  margin-top: calc(-1 * var(--space-lg));
}

.stat-chip {
  flex: 1 1 0%;
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-md) var(--space-sm);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}

.stat-icon {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
}

.stat-icon--streak { color: var(--color-primary); }
.stat-icon--done { color: var(--state-success); }
.stat-icon--days { color: var(--state-info); }

.stat-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.stat-num {
  font-size: var(--text-base);
  font-weight: 700;
  color: var(--color-text-primary);
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.stat-label {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  line-height: 1.2;
  margin-top: 2px;
}

/* === 多计划今日总览卡片 === */
.cross-plan-card {
  margin: 0 var(--space-lg) var(--space-md);
  padding: var(--space-md);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-lg);
  border-left: 3px solid var(--color-primary);
}

.cross-plan-card[data-level="warning"] {
  border-left-color: var(--color-warning);
  background: linear-gradient(135deg, var(--color-warning-bg), var(--color-bg-secondary));
}

.cross-plan-card[data-level="heavy"] {
  border-left-color: var(--color-danger);
  background: linear-gradient(135deg, var(--color-danger-bg), var(--color-bg-secondary));
}

.cp-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
}

.cp-title-wrap {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  min-width: 0;
}

.cp-icon {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: var(--color-primary);
}

.cross-plan-card[data-level="warning"] .cp-icon { color: var(--color-warning); }
.cross-plan-card[data-level="heavy"] .cp-icon { color: var(--color-danger); }

.cp-title {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0;
  line-height: 1.3;
}

.cp-sub {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  margin: 2px 0 0;
  line-height: 1.3;
}

.cp-warn {
  color: var(--color-warning);
  font-weight: 600;
}

.cross-plan-card[data-level="heavy"] .cp-warn {
  color: var(--color-danger);
}

.cp-total-ring {
  position: relative;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  color: var(--color-primary);
}

.cross-plan-card[data-level="warning"] .cp-total-ring { color: var(--color-warning); }
.cross-plan-card[data-level="heavy"] .cp-total-ring { color: var(--color-danger); }

.cp-ring-num {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 10px;
  font-weight: 700;
  color: var(--color-text-primary);
  font-variant-numeric: tabular-nums;
}

.cp-plans {
  margin-top: var(--space-md);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cp-plan-row {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: 8px 10px;
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-md);
  transition: transform 0.15s var(--ease-soft), background 0.2s;
  width: 100%;
  text-align: left;
}

.cp-plan-row:hover {
  transform: translateX(2px);
  background: var(--color-bg-secondary);
}

.cp-plan-icon {
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
}

.cp-plan-icon i,
.cp-plan-icon svg {
  width: 16px;
  height: 16px;
}

.cp-plan-info {
  flex: 1;
  min-width: 0;
}

.cp-plan-name {
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0 0 4px;
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cp-plan-bar {
  height: 4px;
  background: var(--color-border-subtle);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.cp-plan-fill {
  height: 100%;
  background: var(--color-primary);
  border-radius: var(--radius-full);
  transition: width 0.4s var(--ease-soft);
}

.cp-plan-count {
  flex-shrink: 0;
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  min-width: 32px;
  text-align: right;
}

/* === 即将解锁卡片 === */
.upcoming-card {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  background: linear-gradient(135deg, var(--color-bg-secondary) 0%, var(--color-primary-50, var(--color-primary-100)) 100%);
  border: 1px solid var(--color-border-subtle);
  border-left: 3px solid var(--color-primary);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition: transform 0.2s var(--ease-soft), box-shadow 0.2s var(--ease-soft);
}

.upcoming-card:hover {
  box-shadow: var(--shadow-md);
}

.upcoming-card:active {
  transform: scale(0.99);
}

.upcoming-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  background: var(--r-color, var(--color-primary));
  color: var(--color-text-inverse);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.upcoming-icon i,
.upcoming-icon svg {
  width: 20px;
  height: 20px;
}

.upcoming-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.upcoming-label {
  font-size: 10px;
  font-weight: 600;
  color: var(--color-primary);
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.upcoming-name {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.upcoming-progress {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.upcoming-bar {
  flex: 1;
  height: 4px;
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
  max-width: 120px;
}

.upcoming-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary-300), var(--color-primary));
  border-radius: var(--radius-full);
  transition: width 0.5s var(--ease-soft);
}

.upcoming-text {
  font-size: 10px;
  color: var(--color-text-tertiary);
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}

.upcoming-arrow {
  width: 16px;
  height: 16px;
  color: var(--color-text-tertiary);
  flex-shrink: 0;
}

/* === Section Label === */
.section-label {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-md);
}

.section-icon {
  width: 16px;
  height: 16px;
  color: var(--color-primary);
}

.section-text {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-secondary);
  letter-spacing: -0.01em;
}

/* === 今日微步骤预览 === */
.today-section {
  display: flex;
  flex-direction: column;
}

.steps-preview {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.step-card {
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  display: flex;
  gap: var(--space-md);
  align-items: flex-start;
  cursor: pointer;
  transition: transform 0.2s var(--ease-soft),
    box-shadow 0.2s var(--ease-soft),
    border-color 0.2s var(--ease-soft);
}

.step-card:hover {
  border-color: var(--color-primary-200);
  box-shadow: var(--shadow-sm);
}

.step-card:active {
  transform: scale(0.99);
}

.step-card--done {
  opacity: 0.85;
}

.step-card--active {
  border-color: var(--color-primary-200);
  box-shadow: var(--shadow-sm);
}

.step-card--locked {
  opacity: 0.5;
}

.step-checkbox {
  width: 24px;
  height: 24px;
  border-radius: var(--radius-full);
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 2px;
}

.step-checkbox--done {
  background: var(--color-primary);
}

.step-checkbox--active {
  background: transparent;
  border: 2px solid var(--color-primary);
}

.step-checkbox--locked {
  background: var(--color-neutral-200);
  color: var(--color-text-tertiary);
}

.checkmark-svg {
  width: 14px;
  height: 14px;
}

.step-body {
  flex: 1 1 0%;
  min-width: 0;
}

.step-title-row {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: 2px;
  flex-wrap: wrap;
}

.step-title {
  font-size: var(--text-base);
  font-weight: 500;
  color: var(--color-text-primary);
  line-height: 1.4;
  margin: 0;
}

.step-title.is-done {
  color: var(--color-text-tertiary);
  text-decoration: line-through;
  font-weight: 500;
}

.step-card--active .step-title {
  font-weight: 600;
}

.badge-done {
  display: inline-flex;
  align-items: center;
  background: var(--state-success);
  color: #fff;
  font-size: var(--text-xs);
  padding: 2px 8px;
  border-radius: var(--radius-full);
  font-weight: 500;
  line-height: 1.2;
}

.badge-active {
  display: inline-flex;
  align-items: center;
  background: var(--color-primary-100);
  color: var(--color-primary);
  font-size: var(--text-xs);
  padding: 2px 8px;
  border-radius: var(--radius-full);
  font-weight: 600;
  line-height: 1.2;
}

.step-hint {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  margin: 4px 0 0 0;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* === 全部完成提示 === */
.all-done-hint {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-md) var(--space-lg);
  background: var(--color-primary-subtle);
  border-radius: var(--radius-md);
  border-left: 3px solid var(--color-primary-300);
  font-size: var(--text-sm);
  color: var(--color-primary);
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s var(--ease-soft);
}

.all-done-hint:hover {
  background: var(--color-primary-100);
}

.all-done-hint i,
.all-done-hint svg {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.all-done-hint .arrow-icon {
  margin-left: auto;
  color: var(--color-primary);
}

/* === 查看更多按钮 === */
.view-more-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  align-self: center;
  padding: 8px var(--space-lg);
  border: 1.5px solid var(--color-primary);
  background: transparent;
  color: var(--color-primary);
  font-size: var(--text-sm);
  font-weight: 600;
  border-radius: var(--radius-full);
  cursor: pointer;
  transition: background 0.2s var(--ease-soft);
  margin-top: var(--space-xs);
}

.view-more-btn:hover {
  background: var(--color-primary-50, var(--color-primary-100));
}

.view-more-btn:active {
  transform: scale(0.98);
}

.view-more-btn i,
.view-more-btn svg {
  width: 14px;
  height: 14px;
}

/* === 计划预览 === */
.plan-section {
  display: flex;
  flex-direction: column;
}

.preview-card {
  gap: var(--space-md);
  box-shadow: var(--shadow-md);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: transform 0.2s var(--ease-soft);
}

.preview-card:active {
  transform: scale(0.99);
}

.preview-header {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.preview-icon {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-sm);
}

.preview-icon i,
.preview-icon svg {
  width: 22px;
  height: 22px;
}

.preview-info {
  flex: 1 1 0%;
  min-width: 0;
}

.preview-name {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.preview-meta {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  margin-top: 2px;
}

.preview-progress {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.progress-num {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-primary);
}

.progress-bar {
  width: 48px;
  height: 6px;
  background: var(--color-border);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--color-primary);
  border-radius: var(--radius-full);
  transition: width 0.3s var(--ease-soft);
}

.preview-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  padding-top: var(--space-sm);
  border-top: 1px solid var(--color-border-subtle);
}

.week-tasks {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
}

.week-tasks i,
.week-tasks svg {
  width: 14px;
  height: 14px;
  color: var(--color-text-tertiary);
}

.start-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-primary);
  padding: 6px var(--space-sm);
  border-radius: var(--radius-md);
  letter-spacing: -0.01em;
  transition: background 0.2s var(--ease-soft);
}

.start-btn:hover {
  background: var(--color-primary-50, var(--color-primary-100));
}

.start-btn:active {
  transform: scale(0.98);
}

.start-btn i,
.start-btn svg {
  width: 14px;
  height: 14px;
}

/* === 计划 Pills === */
.plan-pills {
  display: flex;
  gap: var(--space-sm);
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  padding-bottom: 4px;
  scroll-snap-type: x mandatory;
  margin-top: var(--space-md);
}

.plan-pills::-webkit-scrollbar {
  display: none;
}

.plan-pill {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px var(--space-md);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  box-shadow: var(--shadow-sm);
  scroll-snap-align: start;
  transition: background 0.2s var(--ease-soft);
  cursor: pointer;
}

.plan-pill:hover {
  background: var(--color-bg-tertiary);
}

.plan-pill:active {
  transform: scale(0.97);
}

.plan-pill i,
.plan-pill svg {
  width: 14px;
  height: 14px;
}

.plan-pill--more {
  color: var(--color-primary);
  border-color: var(--color-primary-100);
}

/* === 快捷入口 === */
.quick-actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.quick-action {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: transform 0.2s var(--ease-soft),
    box-shadow 0.2s var(--ease-soft),
    border-color 0.2s var(--ease-soft);
  text-align: left;
}

.quick-action:hover {
  border-color: var(--color-primary-200);
  box-shadow: var(--shadow-sm);
}

.quick-action:active {
  transform: scale(0.99);
}

.qa-icon-wrap {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
}

.qa-icon-wrap--primary {
  background: var(--color-primary-100);
  color: var(--color-primary);
}

.qa-icon-wrap--secondary {
  background: var(--color-neutral-100);
  color: var(--color-text-secondary);
}

.qa-icon-wrap--report {
  background: var(--color-info-bg);
  color: var(--color-info);
}

.quick-action--report {
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  color: var(--color-text-secondary);
}

.qa-icon-wrap i,
.qa-icon-wrap svg {
  width: 20px;
  height: 20px;
}

.qa-text {
  flex: 1 1 0%;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.qa-title {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
  letter-spacing: -0.01em;
}

.qa-desc {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
}

.qa-arrow {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  color: var(--color-text-tertiary);
}

/* === 空状态 === */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: var(--space-3xl) var(--space-lg);
  gap: var(--space-xs);
}

.empty-icon-wrap {
  width: 72px;
  height: 72px;
  border-radius: var(--radius-full);
  background: var(--color-primary-subtle);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--space-sm);
  box-shadow: var(--shadow-sm);
}

.empty-icon {
  width: 32px;
  height: 32px;
  color: var(--color-primary);
}

.empty-title {
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--color-text-primary);
}

.empty-desc {
  font-size: var(--text-sm);
  color: var(--color-text-tertiary);
  max-width: 240px;
}

.empty-state-cta {
  letter-spacing: -0.01em;
}

/* === 鼓励页脚 === */
.encouragement-footer {
  text-align: center;
  padding: var(--space-xl) 0 var(--space-3xl);
}

.encouragement-footer p {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  font-style: italic;
}

.encouragement-footer i,
.encouragement-footer svg {
  width: 14px;
  height: 14px;
  color: var(--color-primary-300);
  display: block;
  margin: var(--space-sm) auto 0;
}
</style>
