<template>
  <div class="task-page">
    <!-- Header -->
    <header class="task-header">
      <button class="icon-btn" @click="goBack" aria-label="返回">
        <i data-lucide="chevron-left"></i>
      </button>
      <button class="plan-name-btn" @click="toggleSwitcher">
        <span class="plan-name-text">{{ planName }}</span>
        <i data-lucide="chevron-down" :class="{ rotated: switcherOpen }"></i>
      </button>
      <button class="icon-btn" @click="goHome" aria-label="关闭">
        <i data-lucide="x"></i>
      </button>
    </header>

    <main id="page-body" ref="taskBodyRef" class="task-body">
      <!-- 下拉刷新指示器 -->
      <PullToRefreshIndicator
        :pull-distance="pullDistance"
        :refreshing="refreshing"
        :can-refresh="canRefresh"
      />

      <!-- 骨架屏 -->
      <SkeletonLoader v-if="loading" type="task" />

      <template v-else>
        <!-- 计划切换器（可折叠） -->
        <transition name="switcher">
          <section v-if="switcherOpen" class="plan-switcher">
            <div
              v-for="p in activePlans"
              :key="p.id"
              class="plan-switcher-card switcher-item"
              :data-active="p.id === appStore.state.activePlanId"
              @click="onSwitchPlan(p.id)"
            >
              <div class="switcher-icon" :style="iconStyleOf(p)">
                <i :data-lucide="p.icon || 'target'"></i>
              </div>
              <div class="switcher-info">
                <p class="switcher-name">{{ p.name }}</p>
                <p class="switcher-meta">{{ p.progressPercent || 0 }}%</p>
              </div>
              <span v-if="p.id === appStore.state.activePlanId" class="switcher-check">
                <i data-lucide="check"></i>
              </span>
            </div>
          </section>
        </transition>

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

        <!-- 计划已完成 -->
        <section v-else-if="!activeMilestone" class="empty-state">
          <div class="empty-icon-wrap">
            <i data-lucide="trophy" class="empty-icon"></i>
          </div>
          <p class="empty-title">本计划已全部完成</p>
          <p class="empty-desc">恭喜你走完了所有里程碑，开启新的旅程吧</p>
          <button class="empty-state-cta" @click="goToChat">
            <i data-lucide="message-circle"></i>
            <span>和 AI 聊聊下一步</span>
          </button>
        </section>

        <!-- 任务内容 -->
        <section v-else class="task-content">
          <!-- 日期 + streak（精简，去除重复 Hero） -->
          <div class="task-meta-bar">
            <div class="meta-left">
              <p class="date-text">{{ dateStr }}</p>
              <p class="joined-text">第 <CountUp :value="joinedDays" :duration="600" /> 天</p>
            </div>
            <span v-if="streak > 0" class="streak-chip">
              <i data-lucide="flame"></i>
              <span>连续 <CountUp :value="streak" :duration="600" /> 天</span>
            </span>
          </div>

          <!-- 当前里程碑信息 -->
          <div class="milestone-info">
            <div class="ms-left">
              <span class="ms-week">{{ activeMilestone.weekLabel }}</span>
              <h2 class="ms-title">{{ activeMilestone.title }}</h2>
              <p v-if="activeMilestone.desc" class="ms-desc">{{ activeMilestone.desc }}</p>
            </div>
            <div class="progress-ring">
              <svg width="48" height="48" viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="20" fill="none" stroke="var(--color-border-subtle)" stroke-width="3"/>
                <circle class="progress-ring-circle" cx="24" cy="24" r="20" fill="none"
                        stroke="var(--color-primary)" stroke-width="3" stroke-linecap="round"
                        :stroke-dasharray="125.66"
                        :stroke-dashoffset="125.66 * (1 - progressPercent / 100)"/>
                <text x="24" y="24" text-anchor="middle" dominant-baseline="central"
                      class="progress-ring-text">{{ progressPercent }}%</text>
              </svg>
            </div>
          </div>

          <!-- 步骤列表 -->
          <div class="steps-card">
            <div
              v-for="(step, idx) in steps"
              :key="step.id || idx"
              class="step-card"
              :data-state="step.status"
              :style="{ '--stagger-idx': idx }"
              @click="onStepClick(step)"
            >
              <button
                class="step-checkbox"
                :data-state="step.status"
                :aria-label="step.title"
                @click.stop="onStepClick(step)"
              >
                <i v-if="step.status === 'done'" data-lucide="check"></i>
                <!-- locked 状态使用 inline SVG 避免 vdom diff 问题 -->
                <svg
                  v-else-if="step.status === 'locked'"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </button>
              <div class="step-content">
                <p class="step-title" :class="{ 'is-done': step.status === 'done' }">{{ step.title }}</p>
                <p v-if="step.hint" class="step-hint">{{ step.hint }}</p>
                <span v-if="step.status === 'done'" class="badge-done">已完成</span>
              </div>
            </div>
          </div>

          <!-- 全部完成：反思输入（强化视觉） -->
          <section v-if="allStepsDone && !reflectionSubmitted" class="reflection-section">
            <div class="reflection-glow"></div>
            <div class="reflection-header">
              <div class="reflection-icon-wrap">
                <i data-lucide="check-circle-2" class="reflection-icon"></i>
              </div>
              <div>
                <p class="reflection-title">今日全部完成</p>
                <p class="reflection-sub">记录今天的感受，让成长有迹可循</p>
              </div>
            </div>
            <textarea
              v-model="reflectionText"
              class="reflection-input"
              placeholder="今天的收获、挑战或感悟..."
              rows="3"
            ></textarea>
            <button class="submit-reflection-btn" :disabled="!reflectionText.trim()" @click="submitReflection">
              <i data-lucide="send"></i>
              <span>提交反思</span>
            </button>
          </section>

          <!-- 已提交反思：等待庆祝 -->
          <section v-else-if="reflectionSubmitted && !showCelebration" class="reflection-done">
            <i data-lucide="check-circle-2"></i>
            <p>反思已提交，继续加油</p>
          </section>

          <!-- 底部快捷操作区 -->
          <div class="quick-actions">
            <button class="quick-action quick-action--primary" @click="goToChat">
              <i data-lucide="message-circle"></i>
              <span>和 AI 聊聊</span>
            </button>
            <button class="quick-action quick-action--secondary" @click="goToPlan">
              <i data-lucide="layout-list"></i>
              <span>查看计划</span>
            </button>
          </div>

          <!-- 即将解锁的成就 -->
          <div v-if="upcomingAchievement" class="task-upcoming-card" @click="goToAchievements">
            <div class="task-upcoming-icon" :style="{ '--r-color': upcomingAchievement.rarityColor }">
              <i :data-lucide="upcomingAchievement.icon"></i>
            </div>
            <div class="task-upcoming-info">
              <p class="task-upcoming-label">
                <i data-lucide="sparkles"></i>
                <span>即将解锁</span>
              </p>
              <p class="task-upcoming-name">{{ upcomingAchievement.name }}</p>
              <div class="task-upcoming-progress">
                <div class="task-upcoming-bar">
                  <div class="task-upcoming-fill" :style="{ width: upcomingAchievement.progressPercent + '%' }"></div>
                </div>
                <span class="task-upcoming-text">{{ upcomingAchievement.progressText }}</span>
              </div>
            </div>
            <i data-lucide="chevron-right" class="task-upcoming-arrow"></i>
          </div>
        </section>
      </template>
    </main>

    <!-- 打卡完成动效 -->
    <CelebrationOverlay
      :visible="showStepCelebration"
      :combo-text="stepCelebrateCombo"
      :combo-sub="stepCelebrateSub"
      :hint-text="stepCelebrateHint"
      @dismiss="dismissStepCelebration"
    />

    <!-- 庆祝卡片 -->
    <transition name="fade">
      <div v-if="showCelebration" class="celebration-overlay" @click.self="closeCelebration">
        <div class="celebration-card">
          <div class="celebration-emoji">
            <i data-lucide="party-popper"></i>
          </div>
          <h3 class="celebration-title">太棒了！</h3>
          <p class="celebration-desc">今日任务全部完成，又向前迈进了一步</p>

          <!-- 明日预告 -->
          <div v-if="tomorrowPreview" class="tomorrow-preview">
            <p class="tomorrow-label">明日预告</p>
            <p class="tomorrow-title">{{ tomorrowPreview.title }}</p>
            <p v-if="tomorrowPreview.desc" class="tomorrow-desc">{{ tomorrowPreview.desc }}</p>
          </div>
          <div v-else class="tomorrow-preview">
            <p class="tomorrow-label">明日预告</p>
            <p class="tomorrow-title">本计划已全部完成</p>
            <p class="tomorrow-desc">期待你开启下一段旅程</p>
          </div>

          <button class="celebration-close-btn" @click="closeCelebration">
            <span>继续探索</span>
            <i data-lucide="arrow-right"></i>
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { computed, ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { useAppStore } from '../stores/app'
import { useDateSystem } from '../composables/useDateSystem'
import { useHaptics } from '../composables/useHaptics'
import { usePullToRefresh } from '../composables/usePullToRefresh'
import { todayStr } from '../utils/date'
import { getUpcomingAchievements, RARITY, achievements as allAchievements } from '../data/achievements'
import CelebrationOverlay from '../components/CelebrationOverlay.vue'
import CountUp from '../components/CountUp.vue'
import SkeletonLoader from '../components/SkeletonLoader.vue'
import PullToRefreshIndicator from '../components/PullToRefreshIndicator.vue'

const appStore = useAppStore()
const dateSystem = useDateSystem()
const haptics = useHaptics()

const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']

// ===== 本地 UI 状态 =====
const switcherOpen = ref(false)
const reflectionText = ref('')
const reflectionSubmitted = ref(false)
const showCelebration = ref(false)
const tomorrowPreview = ref(null)

// 打卡动效状态
const showStepCelebration = ref(false)
const stepCelebrateCombo = ref('')
const stepCelebrateSub = ref('')
const stepCelebrateHint = ref('')

// 骨架屏
const loading = ref(true)

// 下拉刷新
const taskBodyRef = ref(null)
const { refreshing, pullDistance, canRefresh, setContainer, cleanup } = usePullToRefresh({
  onRefresh: async () => {
    haptics.light()
    // 重新检查日期系统推进
    dateSystem.advanceAllPlans()
    await new Promise(r => setTimeout(r, 600))
    haptics.success()
  }
})

// ===== 计算属性 =====
const dateStr = computed(() => {
  const d = new Date()
  return `${d.getMonth() + 1}月${d.getDate()}日 星期${WEEKDAYS[d.getDay()]}`
})

const hasPlans = computed(() => appStore.activePlans.length > 0)

const activePlan = computed(() => appStore.activePlan)

const planName = computed(() => activePlan.value.name || '今日任务')

const streak = computed(() => appStore.state.user?.streak || 0)

const userName = computed(() => appStore.state.user?.name || '朋友')
const greetingText = computed(() => {
  const h = new Date().getHours()
  if (h < 6) return '凌晨好'
  if (h < 12) return '早上好'
  if (h < 14) return '中午好'
  if (h < 18) return '下午好'
  return '晚上好'
})
const joinedDays = computed(() => {
  const joined = appStore.state.user?.joinedAt
  if (!joined) return 1
  return Math.max(1, Math.ceil((Date.now() - joined) / (24 * 60 * 60 * 1000)))
})

const activeMilestone = computed(() => {
  const plan = activePlan.value
  if (!plan || !plan.phases) return null
  for (const phase of plan.phases) {
    if (!phase.milestones) continue
    for (const ms of phase.milestones) {
      if (ms.status === 'active') return ms
    }
  }
  return null
})

const steps = computed(() => activeMilestone.value?.subTasks || [])

const allStepsDone = computed(() => {
  const list = steps.value
  if (!list.length) return false
  return list.every(t => t.status === 'done')
})

const progressPercent = computed(() => {
  const s = steps.value
  if (!s || s.length === 0) return 0
  const done = s.filter(t => t.status === 'done').length
  return Math.round((done / s.length) * 100)
})

// 即将解锁的成就（进度最高的一个）
const upcomingAchievement = computed(() => {
  const list = getUpcomingAchievements(appStore.state, 1)
  if (!list.length) return null
  const item = list[0]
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

// ===== 监听切换计划/里程碑：重置本地状态 =====
watch(
  () => appStore.state.activePlanId,
  () => {
    reflectionText.value = ''
    reflectionSubmitted.value = false
    showCelebration.value = false
    tomorrowPreview.value = null
    switcherOpen.value = false
  }
)

watch(
  () => activeMilestone.value?.title,
  () => {
    // 里程碑切换时，重置反思状态（但保留已提交的庆祝状态由用户主动关闭）
    if (!showCelebration.value) {
      reflectionText.value = ''
      reflectionSubmitted.value = false
    }
  }
)

// ===== 方法 =====
function toggleSwitcher() {
  switcherOpen.value = !switcherOpen.value
}

function onSwitchPlan(id) {
  appStore.switchPlan(id)
  switcherOpen.value = false
}

function iconStyleOf(plan) {
  return {
    background: plan.iconBg || 'var(--color-primary-100)',
    color: plan.iconColor || 'var(--color-primary)'
  }
}

function onStepClick(step) {
  if (step.status === 'active') {
    haptics.select()
    completeStep(step)
  }
}

function completeStep(step) {
  if (step.status !== 'active') return

  // 标记完成
  step.status = 'done'
  step.completedAt = Date.now()

  // 解锁下一个 locked 任务
  const ms = activeMilestone.value
  if (ms && ms.subTasks) {
    const idx = ms.subTasks.indexOf(step)
    if (idx >= 0 && idx + 1 < ms.subTasks.length) {
      const next = ms.subTasks[idx + 1]
      if (next.status === 'locked') {
        next.status = 'active'
      }
    }
    // 更新今日任务标题
    const nextActive = ms.subTasks.find(t => t.status === 'active')
    if (nextActive) {
      activePlan.value.todayTaskTitle = nextActive.title
    } else if (ms.subTasks.every(t => t.status === 'done')) {
      activePlan.value.todayTaskTitle = '今日已完成'
    }
  }

  // 更新 streak
  const prevStreak = appStore.state.user?.streak || 0
  dateSystem.updateStreakOnComplete()
  const newStreak = appStore.state.user?.streak || 0

  // 更新进度并持久化
  appStore.persist()

  // 触发打卡动效
  triggerStepCelebration(newStreak, prevStreak)

  // 检查成就解锁（延迟到打卡动效后触发，避免重叠）
  setTimeout(() => {
    appStore.checkAndUnlockAchievements()
  }, 1200)
}

function triggerStepCelebration(streak, prevStreak) {
  // 连击文字
  if (streak > prevStreak) {
    stepCelebrateCombo.value = `第 ${streak} 天！`
    stepCelebrateSub.value = '连续打卡'
    stepCelebrateHint.value = '继续保持，你很棒'
    haptics.success()
  } else {
    stepCelebrateCombo.value = '完成！'
    stepCelebrateSub.value = '又迈出一步'
    stepCelebrateHint.value = ''
    haptics.light()
  }
  showStepCelebration.value = true
}

function dismissStepCelebration() {
  showStepCelebration.value = false
}

function submitReflection() {
  if (!allStepsDone.value) return
  const text = reflectionText.value.trim()
  if (!text) return

  haptics.success()

  // 保存反思
  appStore.state.reflections.push({
    text,
    planId: appStore.state.activePlanId,
    planName: activePlan.value.name,
    milestoneTitle: activeMilestone.value?.title,
    date: todayStr(),
    createdAt: Date.now()
  })

  // 推进里程碑（若所有子任务已完成）
  dateSystem.advanceMilestoneIfNeeded(activePlan.value)

  // 持久化
  appStore.persist()

  // 捕获明日预告（推进后的新活跃里程碑）
  tomorrowPreview.value = activeMilestone.value

  reflectionSubmitted.value = true
  showCelebration.value = true

  // 检查成就解锁（反思者、里程碑类等）
  setTimeout(() => {
    appStore.checkAndUnlockAchievements()
  }, 800)
}

function closeCelebration() {
  showCelebration.value = false
}

function goBack() {
  appStore.goBack()
}

function goHome() {
  appStore.goTo('home')
}

function goToChat() {
  appStore.goTo('chat')
}

function goToPlan() {
  appStore.goTo('plan')
}

function goToAchievements() {
  haptics.select()
  appStore.goTo('achievements')
}

// ===== 生命周期 =====
onMounted(() => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    nextTick(() => {
      if (taskBodyRef.value) {
        setContainer(taskBodyRef.value)
      }
    })
  }, 300)
})

onUnmounted(() => {
  cleanup()
})
</script>

<style scoped>
.task-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
  position: relative;
}

/* Header */
.task-header {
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
  width: 20px;
  height: 20px;
}

.plan-name-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  max-width: 60%;
  padding: var(--space-xs) var(--space-md);
  border-radius: var(--radius-full);
  transition: background 0.2s var(--ease-soft);
}

.plan-name-btn:hover {
  background: var(--color-bg-tertiary);
}

.plan-name-btn:active {
  transform: scale(0.97);
}

.plan-name-text {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.plan-name-btn i,
.plan-name-btn svg {
  width: 16px;
  height: 16px;
  color: var(--color-text-tertiary);
  transition: transform 0.2s var(--ease-soft);
}

.plan-name-btn i.rotated {
  transform: rotate(180deg);
}

/* Body */
.task-body {
  flex: 1 1 0%;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding-bottom: 80px;
}

/* 计划切换器（可折叠） */
.plan-switcher {
  display: flex;
  gap: var(--space-md);
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  padding: var(--space-md) var(--space-lg);
  background: var(--color-bg-secondary);
  border-bottom: 1px solid var(--color-border-subtle);
  scrollbar-width: none;
}

.plan-switcher::-webkit-scrollbar {
  display: none;
}

.switcher-item {
  flex-shrink: 0;
  min-width: 220px;
  width: 75%;
  flex-direction: row;
  align-items: center;
  gap: var(--space-md);
}

.switcher-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.switcher-icon i,
.switcher-icon svg {
  width: 20px;
  height: 20px;
}

.switcher-info {
  flex: 1 1 0%;
  min-width: 0;
}

.switcher-name {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.switcher-meta {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  margin-top: 2px;
}

.switcher-check {
  width: 20px;
  height: 20px;
  border-radius: var(--radius-full);
  background: var(--color-primary);
  color: var(--color-text-inverse);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.switcher-check i,
.switcher-check svg {
  width: 12px;
  height: 12px;
}

/* 空状态 */
.empty-icon-wrap {
  width: 80px;
  height: 80px;
  border-radius: var(--radius-full);
  background: var(--color-primary-subtle);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary);
  margin-bottom: var(--space-sm);
}

.empty-icon {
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

.empty-state-cta i,
.empty-state-cta svg {
  width: 16px;
  height: 16px;
}

/* 任务内容 */
.task-content {
  padding: var(--space-lg);
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

/* 日期 + streak 栏 */
.task-meta-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  padding: var(--space-sm) 0;
}

.meta-left {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.date-text {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
}

.joined-text {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
}

.streak-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: var(--space-xs) var(--space-md);
  background: linear-gradient(135deg, var(--color-primary-50, var(--color-primary-100)) 0%, var(--color-bg-secondary) 100%);
  border: 1px solid var(--color-primary-200);
  color: var(--color-primary);
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(196, 101, 42, 0.12);
}

.streak-chip i,
.streak-chip svg {
  width: 14px;
  height: 14px;
}

/* 里程碑信息 */
.milestone-info {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-lg);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  border-left: 4px solid var(--color-primary);
  box-shadow: var(--shadow-md);
  padding: var(--space-xl);
  margin-top: calc(-1 * var(--space-md));
  position: relative;
  z-index: 2;
}

.ms-left {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.ms-week {
  display: inline-block;
  align-self: flex-start;
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-primary);
  background: var(--color-primary-subtle);
  padding: 2px var(--space-sm);
  border-radius: var(--radius-full);
}

.ms-title {
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--color-text-primary);
  line-height: 1.4;
}

.ms-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.5;
}

/* 进度环 */
.progress-ring {
  flex-shrink: 0;
}

.progress-ring-circle {
  transition: stroke-dashoffset 0.4s cubic-bezier(.3,0,0,1);
  transform: rotate(-90deg);
  transform-origin: 50% 50%;
}

.progress-ring-text {
  font-size: 12px;
  font-weight: 600;
  fill: var(--color-text-primary);
  font-variant-numeric: tabular-nums;
}

/* 步骤卡片 */
.steps-card {
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border-subtle);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.step-card {
  display: flex;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  border-bottom: 1px solid var(--color-border-subtle);
  cursor: default;
  transition: background 0.2s var(--ease-soft);
  /* stagger 入场动画 */
  animation: step-enter 0.4s var(--ease-soft) backwards;
  animation-delay: calc(var(--stagger-idx, 0) * 80ms);
}

@keyframes step-enter {
  from {
    opacity: 0;
    transform: translateX(-8px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.step-card:last-child {
  border-bottom: none;
}

.step-card[data-state="active"] {
  cursor: pointer;
  box-shadow: inset 3px 0 0 var(--color-primary-200);
}

.step-card[data-state="active"]:active {
  background: var(--color-bg-tertiary);
}

.step-card[data-state="locked"] {
  opacity: 0.5;
}

.step-checkbox {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  border-radius: var(--radius-full);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s var(--ease-soft),
    border-color 0.2s var(--ease-soft);
  color: var(--color-text-inverse);
  align-self: flex-start;
  margin-top: 1px;
}

.step-checkbox[data-state="done"] {
  background: var(--color-primary);
}

.step-checkbox[data-state="active"] {
  border: 2px solid var(--color-primary);
}

.step-checkbox[data-state="locked"] {
  background: var(--color-neutral-200);
  cursor: not-allowed;
  color: var(--color-text-tertiary);
}

.step-checkbox i,
.step-checkbox svg {
  width: 14px;
  height: 14px;
}

.step-content {
  flex: 1 1 0%;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.step-title {
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-primary);
  line-height: 1.4;
}

.step-title.is-done {
  color: var(--color-text-tertiary);
  text-decoration: line-through;
}

.step-card[data-state="locked"] .step-title {
  color: var(--color-text-tertiary);
}

.step-hint {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  line-height: 1.5;
}

/* 已完成徽章 */
.badge-done {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  background: var(--state-success);
  color: var(--color-text-inverse);
  font-size: var(--text-xs);
  padding: 2px 8px;
  border-radius: var(--radius-full);
  margin-top: var(--space-xs);
  font-weight: 500;
}

/* 反思区域（强化视觉） */
.reflection-section {
  position: relative;
  background: linear-gradient(135deg, var(--color-primary-50, var(--color-primary-100)) 0%, var(--color-bg-secondary) 100%);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-primary-200);
  box-shadow: var(--shadow-md);
  padding: var(--space-lg);
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  overflow: hidden;
}

.reflection-glow {
  position: absolute;
  top: -40px;
  right: -40px;
  width: 120px;
  height: 120px;
  background: radial-gradient(circle, rgba(196, 101, 42, 0.15) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.reflection-header {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  position: relative;
  z-index: 1;
}

.reflection-icon-wrap {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  background: var(--state-success);
  color: var(--color-text-inverse);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(90, 143, 92, 0.3);
}

.reflection-icon {
  width: 22px;
  height: 22px;
}

.reflection-title {
  font-size: var(--text-base);
  font-weight: 700;
  color: var(--color-text-primary);
  letter-spacing: -0.01em;
}

.reflection-sub {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  margin-top: 2px;
}

.reflection-input {
  width: 100%;
  padding: var(--space-md);
  border-radius: var(--radius-md);
  border: 1px dashed var(--color-neutral-300);
  background: var(--color-bg);
  color: var(--color-text-primary);
  font-size: var(--text-sm);
  line-height: 1.5;
  resize: vertical;
  min-height: 80px;
  transition: border-color 0.2s var(--ease-soft);
}

.reflection-input:focus {
  outline: none;
  border-color: var(--color-primary-200);
}

.reflection-input::placeholder {
  color: var(--color-text-tertiary);
  font-style: italic;
}

.submit-reflection-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  height: 44px;
  background: var(--color-primary);
  color: var(--color-text-inverse);
  border-radius: var(--radius-lg);
  font-size: var(--text-sm);
  font-weight: 600;
  transition: transform 0.2s var(--ease-soft),
    box-shadow 0.2s var(--ease-soft),
    opacity 0.2s var(--ease-soft);
}

.submit-reflection-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.submit-reflection-btn:active:not(:disabled) {
  transform: scale(0.98);
}

.submit-reflection-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.submit-reflection-btn i,
.submit-reflection-btn svg {
  width: 16px;
  height: 16px;
}

/* 反思已提交（非庆祝状态） */
.reflection-done {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-xl);
  color: var(--state-success);
  text-align: center;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
}

.reflection-done i,
.reflection-done svg {
  width: 32px;
  height: 32px;
}

.reflection-done p {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
}

/* 庆祝卡片 - 主体样式来自 base.css，这里补充细节 */
.celebration-emoji {
  width: 72px;
  height: 72px;
  border-radius: var(--radius-full);
  background: var(--color-primary-subtle);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
}

.celebration-emoji i,
.celebration-emoji svg {
  width: 36px;
  height: 36px;
}

.celebration-title {
  font-size: var(--text-2xl);
  font-weight: 700;
  color: var(--color-text-primary);
  margin-top: var(--space-sm);
}

.celebration-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  text-align: center;
  max-width: 280px;
  line-height: 1.5;
}

.tomorrow-preview {
  width: 100%;
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-md);
  padding: var(--space-md);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.tomorrow-label {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  font-weight: 500;
}

.tomorrow-title {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
}

.tomorrow-desc {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  line-height: 1.5;
}

.celebration-close-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  width: 100%;
  height: 44px;
  background: var(--color-primary);
  color: var(--color-text-inverse);
  border-radius: var(--radius-lg);
  font-size: var(--text-sm);
  font-weight: 600;
  margin-top: var(--space-sm);
  transition: transform 0.2s var(--ease-soft),
    box-shadow 0.2s var(--ease-soft);
}

.celebration-close-btn:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.celebration-close-btn:active {
  transform: scale(0.98);
}

.celebration-close-btn i,
.celebration-close-btn svg {
  width: 16px;
  height: 16px;
}

/* 底部快捷操作区 */
.quick-actions {
  display: flex;
  gap: var(--space-md);
  padding: 0 var(--space-lg) var(--space-lg);
}

/* 即将解锁卡片 */
.task-upcoming-card {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  margin: 0 var(--space-lg) var(--space-2xl);
  padding: var(--space-md) var(--space-lg);
  background: linear-gradient(135deg, var(--color-bg-secondary) 0%, var(--color-primary-50, var(--color-primary-100)) 100%);
  border: 1px solid var(--color-border-subtle);
  border-left: 3px solid var(--color-primary);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  transition: transform 0.2s var(--ease-soft), box-shadow 0.2s var(--ease-soft);
}

.task-upcoming-card:hover {
  box-shadow: var(--shadow-md);
}

.task-upcoming-card:active {
  transform: scale(0.99);
}

.task-upcoming-icon {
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

.task-upcoming-icon i,
.task-upcoming-icon svg {
  width: 20px;
  height: 20px;
}

.task-upcoming-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.task-upcoming-label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 10px;
  font-weight: 600;
  color: var(--color-primary);
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.task-upcoming-label i,
.task-upcoming-label svg {
  width: 11px;
  height: 11px;
}

.task-upcoming-name {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.task-upcoming-progress {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.task-upcoming-bar {
  flex: 1;
  height: 4px;
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
  max-width: 120px;
}

.task-upcoming-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary-300), var(--color-primary));
  border-radius: var(--radius-full);
  transition: width 0.5s var(--ease-soft);
}

.task-upcoming-text {
  font-size: 10px;
  color: var(--color-text-tertiary);
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}

.task-upcoming-arrow {
  width: 16px;
  height: 16px;
  color: var(--color-text-tertiary);
  flex-shrink: 0;
}

.quick-action {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-xl) var(--space-lg);
  border-radius: var(--radius-md);
  transition: transform 0.16s var(--ease-soft);
}

.quick-action:active {
  transform: scale(0.98);
}

.quick-action--primary {
  background: var(--color-primary-subtle);
  border: 1px solid var(--color-primary-200);
  color: var(--color-primary);
}

.quick-action--secondary {
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
}

.quick-action i,
.quick-action svg {
  width: 24px;
  height: 24px;
}

.quick-action span {
  font-size: var(--text-sm);
  font-weight: 500;
}

/* 切换器折叠动画 */
.switcher-enter-active,
.switcher-leave-active {
  transition: max-height 0.25s var(--ease-soft),
    opacity 0.2s var(--ease-soft);
  overflow: hidden;
  max-height: 200px;
}

.switcher-enter-from,
.switcher-leave-to {
  max-height: 0;
  opacity: 0;
}

/* 庆祝淡入动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s var(--ease-soft);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
