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
        <section v-else-if="todayTasks.length === 0" class="empty-state">
          <div class="empty-icon-wrap">
            <i data-lucide="trophy" class="empty-icon"></i>
          </div>
          <p class="empty-title">今日任务已全部完成</p>
          <p class="empty-desc">今天没有更多任务了，继续保持</p>
          <button class="empty-state-cta" @click="goToChat">
            <i data-lucide="message-circle"></i>
            <span>和 AI 聊聊下一步</span>
          </button>
        </section>

        <!-- 任务内容 -->
        <section v-else class="task-content">
          <!-- 日期 + streak -->
          <div class="task-meta-bar">
            <div class="meta-left">
              <p class="date-text">{{ dateStr }}</p>
              <p class="joined-text">计划第 <CountUp :value="todayDayOffset" :duration="600" /> 天</p>
            </div>
            <span v-if="streak > 0" class="streak-chip">
              <i data-lucide="flame"></i>
              <span>连续 <CountUp :value="streak" :duration="600" /> 天</span>
            </span>
          </div>

          <!-- 今日任务概览 -->
          <div class="milestone-info">
            <div class="ms-left">
              <span class="ms-week">第 {{ todayDayOffset }} 天</span>
              <h2 class="ms-title">{{ todayMilestoneTitle }}</h2>
              <p class="ms-desc">{{ todayDoneCount }}/{{ todayTasks.length }} 个子任务已完成</p>
            </div>
            <div class="progress-ring">
              <svg width="48" height="48" viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="20" fill="none" stroke="var(--color-border-subtle)" stroke-width="3"/>
                <circle class="progress-ring-circle" cx="24" cy="24" r="20" fill="none"
                        stroke="var(--color-primary)" stroke-width="3" stroke-linecap="round"
                        :stroke-dasharray="125.66"
                        :stroke-dashoffset="125.66 * (1 - todayProgress / 100)"/>
                <text x="24" y="24" text-anchor="middle" dominant-baseline="central"
                      class="progress-ring-text">{{ todayProgress }}%</text>
              </svg>
            </div>
          </div>

          <!-- 今日进度条（实时跳动） -->
          <div v-if="todayTasks.length" class="today-progress-bar-wrap">
            <div class="today-progress-bar">
              <div class="today-progress-fill" :style="{ width: todayProgress + '%' }"></div>
            </div>
            <span class="today-progress-text">{{ todayDoneCount }}/{{ todayTasks.length }}</span>
          </div>

          <!-- AI 难度调整建议卡片 -->
          <transition name="diff-fade">
            <div v-if="difficultySuggestion" class="difficulty-card" :data-action="difficultySuggestion.action">
              <div class="difficulty-icon-wrap">
                <i :data-lucide="difficultyIcon"></i>
              </div>
              <div class="difficulty-body">
                <p class="difficulty-title">{{ difficultyTitle }}</p>
                <p class="difficulty-reason">{{ difficultySuggestion.reason }}</p>
                <p v-if="difficultySuggestion.suggestion" class="difficulty-suggestion">
                  <i data-lucide="lightbulb" class="diff-tip-icon"></i>
                  <span>{{ difficultySuggestion.suggestion }}</span>
                </p>
              </div>
              <button class="difficulty-close" @click="dismissDifficulty" aria-label="关闭">
                <i data-lucide="x"></i>
              </button>
            </div>
          </transition>

          <!-- 难度检测中提示 -->
          <div v-if="checkingDifficulty" class="difficulty-loading">
            <div class="diff-spinner"></div>
            <span>正在分析最近完成情况...</span>
          </div>

          <!-- 今日子任务列表 -->
          <div class="steps-card">
            <div class="steps-card-header">
              <span class="steps-day-label">第 {{ todayDayOffset }} 天的子任务</span>
              <span class="steps-count">{{ todayDoneCount }}/{{ todayTasks.length }}</span>
            </div>
            <div
              v-for="(step, idx) in todayTasks"
              :key="step.id || idx"
              class="step-card"
              :class="{ 'step-card--ticking': tickingStepId === step.id }"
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
              </button>
              <div class="step-content">
                <p class="step-title" :class="{ 'is-done': step.status === 'done' }">{{ step.title }}</p>
                <p v-if="step.hint" class="step-hint">{{ step.hint }}</p>
                <span v-if="step.status === 'done'" class="badge-done">已完成</span>
              </div>
              <!-- 专注按钮（仅 active 状态显示） -->
              <button
                v-if="step.status === 'active'"
                class="step-focus-btn"
                @click.stop="startFocus(step)"
                aria-label="开始专注"
              >
                <i data-lucide="timer"></i>
                <span>专注</span>
              </button>
            </div>
          </div>

          <!-- 全部完成：结构化反思（可选，可跳过） -->
          <section v-if="allTodayDone && !reflectionSubmitted" class="reflection-section">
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

            <!-- 完成度滑块 -->
            <div class="reflection-field">
              <label class="reflection-field-label">
                完成感受
                <span class="reflection-field-value">{{ completionLabel }}</span>
              </label>
              <div class="reflection-slider-wrap">
                <input
                  v-model.number="reflectionCompletion"
                  type="range"
                  min="0"
                  max="100"
                  step="10"
                  class="reflection-slider"
                />
                <div class="reflection-slider-track">
                  <div class="reflection-slider-fill" :style="{ width: reflectionCompletion + '%' }"></div>
                </div>
              </div>
            </div>

            <!-- 情绪选择 -->
            <div class="reflection-field">
              <label class="reflection-field-label">今日情绪</label>
              <div class="mood-picker">
                <button
                  v-for="m in moodOptions"
                  :key="m.value"
                  class="mood-opt"
                  :data-active="reflectionMood === m.value"
                  @click="reflectionMood = m.value"
                >
                  <span class="mood-emoji">{{ m.emoji }}</span>
                  <span class="mood-label">{{ m.label }}</span>
                </button>
              </div>
            </div>

            <!-- 一句话收获 -->
            <div class="reflection-field">
              <label class="reflection-field-label">
                一句话收获
                <span class="reflection-optional">（可选）</span>
                <button
                  v-if="reflectionVoice.isSupported.value"
                  class="reflection-voice-btn"
                  :data-listening="reflectionVoice.isListening.value"
                  @click="toggleReflectionVoice"
                  :aria-label="reflectionVoice.isListening.value ? '停止语音输入' : '语音输入'"
                >
                  <i :data-lucide="reflectionVoice.isListening.value ? 'mic-off' : 'mic'"></i>
                </button>
              </label>
              <textarea
                v-model="reflectionText"
                class="reflection-input"
                :placeholder="reflectionVoice.isListening.value ? (reflectionVoiceInterim || '正在聆听...') : '今天的收获、挑战或感悟...'"
                rows="2"
                maxlength="100"
              ></textarea>
            </div>

            <div class="reflection-actions">
              <button class="skip-reflection-btn" @click="skipReflection">
                <span>跳过</span>
              </button>
              <button class="submit-reflection-btn" @click="submitReflection">
                <i data-lucide="send"></i>
                <span>提交反思</span>
              </button>
            </div>
          </section>

          <!-- 已提交/跳过反思 -->
          <section v-else-if="reflectionSubmitted && !showCelebration" class="reflection-done">
            <i data-lucide="check-circle-2"></i>
            <p>今日任务已完成，继续加油</p>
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

    <!-- 专注模式 -->
    <FocusModeOverlay
      :visible="focusModeVisible"
      :task-title="focusTask?.title || ''"
      :default-duration="5"
      @close="focusModeVisible = false"
      @complete="onFocusComplete"
    />

    <!-- 首次任务引导 -->
    <TaskGuideOverlay
      :visible="guideVisible"
      @finish="onGuideFinish"
      @skip="onGuideSkip"
    />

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
import { useAIStore } from '../stores/ai'
import { useDateSystem } from '../composables/useDateSystem'
import { useHaptics } from '../composables/useHaptics'
import { usePullToRefresh } from '../composables/usePullToRefresh'
import { useVoiceInput } from '../composables/useVoiceInput'
import { todayStr, daysBetween } from '../utils/date'
import { getUpcomingAchievements, RARITY, achievements as allAchievements } from '../data/achievements'
import CelebrationOverlay from '../components/CelebrationOverlay.vue'
import FocusModeOverlay from '../components/FocusModeOverlay.vue'
import TaskGuideOverlay from '../components/TaskGuideOverlay.vue'
import CountUp from '../components/CountUp.vue'
import SkeletonLoader from '../components/SkeletonLoader.vue'
import PullToRefreshIndicator from '../components/PullToRefreshIndicator.vue'

const appStore = useAppStore()
const aiStore = useAIStore()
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

// 即时微反馈：完成时 tick 动画
const tickingStepId = ref(null)

// 专注模式
const focusModeVisible = ref(false)
const focusTask = ref(null)

// 首次任务引导（localStorage 一次性标记）
const GUIDE_KEY = 'lifepilot-task-guide-shown'
const guideVisible = ref(false)

function maybeShowGuide() {
  if (typeof localStorage === 'undefined') return
  if (localStorage.getItem(GUIDE_KEY)) return
  // 只有有今日任务时才展示
  if (!todayTasks.value.length) return
  guideVisible.value = true
}

function onGuideFinish() {
  guideVisible.value = false
  try { localStorage.setItem(GUIDE_KEY, '1') } catch (e) {}
  haptics.success()
}

function onGuideSkip() {
  guideVisible.value = false
  try { localStorage.setItem(GUIDE_KEY, '1') } catch (e) {}
}

// 难度调整建议
const difficultySuggestion = ref(null)
const checkingDifficulty = ref(false)
const difficultyDismissedKey = ref('') // 记录已关闭的检测 key，避免重复弹出

const difficultyIcon = computed(() => {
  const a = difficultySuggestion.value?.action
  if (a === 'increase') return 'trending-up'
  if (a === 'decrease') return 'trending-down'
  return 'bar-chart-3'
})

const difficultyTitle = computed(() => {
  const a = difficultySuggestion.value?.action
  if (a === 'increase') return '建议适当加难度'
  if (a === 'decrease') return '建议降低难度'
  return '保持当前节奏'
})

/**
 * 收集最近 N 天的完成情况统计
 * 返回 [{ dayOffset, doneCount, totalCount }, ...]
 */
function collectRecentStats(days = 3) {
  const plan = activePlan.value
  if (!plan || !plan.phases) return []
  const todayOffset = todayDayOffset.value
  const stats = []
  for (let d = days; d >= 1; d--) {
    const offset = todayOffset - d
    if (offset < 1) continue
    let doneCount = 0
    let totalCount = 0
    for (const phase of plan.phases) {
      if (!phase.milestones) continue
      for (const ms of phase.milestones) {
        if (!ms.subTasks) continue
        for (const t of ms.subTasks) {
          if (t.dayOffset === offset) {
            totalCount++
            if (t.status === 'done') doneCount++
          }
        }
      }
    }
    if (totalCount > 0) {
      stats.push({ dayOffset: offset, doneCount, totalCount })
    }
  }
  return stats
}

/**
 * 快速本地判断（不依赖 AI）：用于决定是否需要调用 AI
 * 返回 'increase' | 'decrease' | 'keep'
 */
function quickJudge(stats) {
  if (stats.length < 2) return 'keep'
  // 连续全部完成
  const allDone = stats.every(s => s.doneCount === s.totalCount)
  if (allDone) return 'increase'
  // 连续低于 50%
  const allLow = stats.every(s => s.totalCount > 0 && s.doneCount / s.totalCount < 0.5)
  if (allLow) return 'decrease'
  return 'keep'
}

async function checkDifficultyAdjustment() {
  if (checkingDifficulty.value) return
  const plan = activePlan.value
  if (!plan) return
  const stats = collectRecentStats(3)
  if (stats.length < 2) return

  const quick = quickJudge(stats)
  if (quick === 'keep') return // 没有显著趋势，不弹卡片

  // 检测 key：日期+方向，避免同一天重复弹
  const key = `${todayStr()}-${plan.id}-${quick}`
  if (difficultyDismissedKey.value === key) return

  checkingDifficulty.value = true
  try {
    // 尝试调用 AI 获取更精细的建议
    const aiResult = await aiStore.aiSuggestDifficultyAdjustment(plan, stats)
    if (aiResult && aiResult.action) {
      difficultySuggestion.value = aiResult
    } else {
      // AI 失败，使用本地兜底
      difficultySuggestion.value = buildLocalSuggestion(quick, stats)
    }
  } catch (e) {
    difficultySuggestion.value = buildLocalSuggestion(quick, stats)
  } finally {
    checkingDifficulty.value = false
  }
}

function buildLocalSuggestion(action, stats) {
  const allDone = stats.every(s => s.doneCount === s.totalCount)
  if (action === 'increase') {
    return {
      action: 'increase',
      reason: `最近 ${stats.length} 天全部完成，表现很稳！`,
      suggestion: '可以尝试增加任务时长或难度，挑战自己。'
    }
  }
  if (action === 'decrease') {
    return {
      action: 'decrease',
      reason: `最近 ${stats.length} 天完成率偏低，可能有点吃力。`,
      suggestion: '建议简化任务或缩短时长，先建立节奏。'
    }
  }
  return {
    action: 'keep',
    reason: '保持当前节奏，继续加油。',
    suggestion: ''
  }
}

function dismissDifficulty() {
  const plan = activePlan.value
  if (plan && difficultySuggestion.value) {
    difficultyDismissedKey.value = `${todayStr()}-${plan.id}-${difficultySuggestion.value.action}`
  }
  difficultySuggestion.value = null
  haptics.light()
}

// 结构化反思
const moodOptions = [
  { value: 'great', emoji: '😊', label: '很棒' },
  { value: 'good', emoji: '🙂', label: '不错' },
  { value: 'ok', emoji: '😐', label: '一般' },
  { value: 'tired', emoji: '😮‍💨', label: '疲惫' },
  { value: 'bad', emoji: '😞', label: '不好' }
]
const reflectionMood = ref('good')
const reflectionCompletion = ref(80)

// 反思语音输入
const reflectionVoiceInterim = ref('')
const reflectionVoice = useVoiceInput({
  onResult: (text) => {
    reflectionText.value = (reflectionText.value ? reflectionText.value + ' ' : '') + text
    reflectionVoiceInterim.value = ''
  },
  onInterim: (text) => {
    reflectionVoiceInterim.value = text
  }
})
function toggleReflectionVoice() {
  if (!reflectionVoice.isSupported.value) {
    appStore.toast('当前浏览器不支持语音输入', 'error')
    return
  }
  reflectionVoice.toggle()
}

const completionLabel = computed(() => {
  const v = reflectionCompletion.value
  if (v >= 90) return '非常充实'
  if (v >= 70) return '比较充实'
  if (v >= 50) return '一般'
  if (v >= 30) return '有点吃力'
  return '很吃力'
})

// 骨架屏
const loading = ref(true)

// 下拉刷新
const taskBodyRef = ref(null)
const { refreshing, pullDistance, canRefresh, setContainer, cleanup } = usePullToRefresh({
  onRefresh: async () => {
    haptics.light()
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

const planName = computed(() => activePlan.value?.name || '今日任务')

const streak = computed(() => appStore.state.user?.streak || 0)

// 今天的 dayOffset（计划第几天）
const todayDayOffset = computed(() => {
  const plan = activePlan.value
  if (!plan || !plan.meta || !plan.meta.startDate) return 1
  return Math.max(1, daysBetween(plan.meta.startDate, todayStr()) + 1)
})

// 今天该做的所有子任务
const todayTasks = computed(() => {
  const plan = activePlan.value
  if (!plan || !plan.phases) return []
  const offset = todayDayOffset.value
  const tasks = []
  for (const phase of plan.phases) {
    if (!phase.milestones) continue
    for (const ms of phase.milestones) {
      if (!ms.subTasks) continue
      for (const t of ms.subTasks) {
        if (t.dayOffset === offset) {
          tasks.push(t)
        }
      }
    }
  }
  return tasks
})

// 今天的里程碑标题（取第一个匹配的任务所在里程碑）
const todayMilestoneTitle = computed(() => {
  const plan = activePlan.value
  if (!plan || !plan.phases) return '今日任务'
  const offset = todayDayOffset.value
  for (const phase of plan.phases) {
    if (!phase.milestones) continue
    for (const ms of phase.milestones) {
      if (!ms.subTasks) continue
      if (ms.subTasks.some(t => t.dayOffset === offset)) {
        return ms.title
      }
    }
  }
  return '今日任务'
})

const todayDoneCount = computed(() => {
  return todayTasks.value.filter(t => t.status === 'done').length
})

const allTodayDone = computed(() => {
  const list = todayTasks.value
  if (!list.length) return false
  return list.every(t => t.status === 'done')
})

const todayProgress = computed(() => {
  const s = todayTasks.value
  if (!s.length) return 0
  const done = s.filter(t => t.status === 'done').length
  return Math.round((done / s.length) * 100)
})

// 即将解锁的成就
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

// ===== 监听切换计划：重置本地状态 =====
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

// 监听 dayOffset 变化（跨日时重置反思状态）
watch(
  () => todayDayOffset.value,
  () => {
    reflectionText.value = ''
    reflectionSubmitted.value = false
  }
)

// ===== 方法 =====
function toggleSwitcher() {
  switcherOpen.value = !switcherOpen.value
  haptics.light()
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

  // 即时微反馈：tick 动画
  tickingStepId.value = step.id
  setTimeout(() => {
    if (tickingStepId.value === step.id) tickingStepId.value = null
  }, 600)

  // 更新 streak
  const prevStreak = appStore.state.user?.streak || 0
  dateSystem.updateStreakOnComplete()
  const newStreak = appStore.state.user?.streak || 0

  // 实时更新计划进度
  const plan = activePlan.value
  if (plan) {
    dateSystem.updatePlanProgress(plan)
    // 更新 todayTaskTitle
    const remaining = todayTasks.value.filter(t => t.status === 'active')
    if (remaining.length > 0) {
      plan.todayTaskTitle = remaining[0].title
    } else if (allTodayDone.value) {
      plan.todayTaskTitle = '今日已完成'
    }
  }

  // 持久化
  appStore.persist()

  // 触发打卡动效
  triggerStepCelebration(newStreak, prevStreak)

  // 检查成就解锁
  setTimeout(() => {
    appStore.checkAndUnlockAchievements()
  }, 1200)
}

// ===== 专注模式 =====
function startFocus(step) {
  haptics.select()
  focusTask.value = step
  focusModeVisible.value = true
}

function onFocusComplete() {
  const step = focusTask.value
  focusModeVisible.value = false
  focusTask.value = null
  if (step && step.status === 'active') {
    completeStep(step)
  }
}

function triggerStepCelebration(streak, prevStreak) {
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
  if (!allTodayDone.value) return

  haptics.success()

  // 保存结构化反思
  appStore.state.reflections.push({
    text: reflectionText.value.trim(),
    mood: reflectionMood.value,
    completion: reflectionCompletion.value,
    planId: appStore.state.activePlanId,
    planName: activePlan.value?.name,
    dayOffset: todayDayOffset.value,
    date: todayStr(),
    createdAt: Date.now()
  })

  appStore.persist()
  reflectionSubmitted.value = true
  showCelebration.value = true

  // 获取明日预告
  const plan = activePlan.value
  if (plan) {
    const tomorrowOffset = todayDayOffset.value + 1
    for (const phase of plan.phases || []) {
      for (const ms of phase.milestones || []) {
        if (ms.subTasks?.some(t => t.dayOffset === tomorrowOffset)) {
          tomorrowPreview.value = { title: ms.title, desc: ms.desc }
          break
        }
      }
    }
  }

  setTimeout(() => {
    appStore.checkAndUnlockAchievements()
  }, 800)
}

function skipReflection() {
  if (!allTodayDone.value) return
  haptics.light()
  reflectionSubmitted.value = true
  showCelebration.value = true

  // 获取明日预告
  const plan = activePlan.value
  if (plan) {
    const tomorrowOffset = todayDayOffset.value + 1
    for (const phase of plan.phases || []) {
      for (const ms of phase.milestones || []) {
        if (ms.subTasks?.some(t => t.dayOffset === tomorrowOffset)) {
          tomorrowPreview.value = { title: ms.title, desc: ms.desc }
          break
        }
      }
    }
  }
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
      // 延迟触发难度检测，避免阻塞首屏
      setTimeout(() => {
        checkDifficultyAdjustment()
      }, 800)
      // 首次引导（延迟更久，确保渲染完成）
      setTimeout(() => {
        maybeShowGuide()
      }, 1200)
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

.steps-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-md) var(--space-lg);
  border-bottom: 1px solid var(--color-border-subtle);
  background: var(--color-bg-tertiary);
}

.steps-day-label {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
}

.steps-count {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  font-variant-numeric: tabular-nums;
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

/* 即时微反馈：tick 动画 */
.step-card--ticking {
  animation: step-tick 0.6s var(--ease-soft);
}

@keyframes step-tick {
  0% { transform: scale(1); background: var(--color-bg-secondary); }
  30% { transform: scale(0.97); background: var(--color-primary-subtle); }
  60% { transform: scale(1.02); }
  100% { transform: scale(1); background: var(--color-bg-secondary); }
}

.step-card--ticking .step-checkbox[data-state="done"] {
  animation: check-pop 0.5s var(--ease-soft);
}

@keyframes check-pop {
  0% { transform: scale(0.5); }
  50% { transform: scale(1.25); }
  100% { transform: scale(1); }
}

/* 今日进度条（实时跳动） */
.today-progress-bar-wrap {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: 0 var(--space-lg);
}

.today-progress-bar {
  flex: 1;
  height: 8px;
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.today-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary-300), var(--color-primary));
  border-radius: var(--radius-full);
  transition: width 0.5s var(--ease-soft);
}

.today-progress-text {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  min-width: 36px;
  text-align: right;
}

/* AI 难度调整建议卡片 */
.difficulty-card {
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
  margin: var(--space-md) var(--space-lg) 0;
  padding: var(--space-md);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-lg);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  position: relative;
}

.difficulty-card[data-action="increase"] {
  background: linear-gradient(135deg, var(--color-success-bg), var(--color-bg-secondary));
  border-color: var(--color-success-border);
}

.difficulty-card[data-action="decrease"] {
  background: linear-gradient(135deg, var(--color-warning-bg), var(--color-bg-secondary));
  border-color: var(--color-warning-border);
}

.difficulty-card[data-action="keep"] {
  background: linear-gradient(135deg, var(--color-info-bg), var(--color-bg-secondary));
  border-color: var(--color-info-border);
}

.difficulty-icon-wrap {
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg-tertiary);
  color: var(--color-text-secondary);
}

.difficulty-card[data-action="increase"] .difficulty-icon-wrap {
  background: var(--color-success-bg);
  color: var(--color-success);
}

.difficulty-card[data-action="decrease"] .difficulty-icon-wrap {
  background: var(--color-warning-bg);
  color: var(--color-warning);
}

.difficulty-icon-wrap i,
.difficulty-icon-wrap svg {
  width: 18px;
  height: 18px;
}

.difficulty-body {
  flex: 1;
  min-width: 0;
}

.difficulty-title {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0 0 4px;
  line-height: 1.3;
}

.difficulty-reason {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  margin: 0 0 6px;
  line-height: 1.5;
}

.difficulty-suggestion {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  margin: 0;
  line-height: 1.5;
  padding: 6px 8px;
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-sm);
}

.diff-tip-icon {
  flex-shrink: 0;
  width: 14px;
  height: 14px;
  color: var(--color-primary);
  margin-top: 1px;
}

.difficulty-close {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 24px;
  height: 24px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-tertiary);
  background: transparent;
  transition: background 0.2s, color 0.2s;
}

.difficulty-close:hover {
  background: var(--color-bg-tertiary);
  color: var(--color-text-primary);
}

.difficulty-close i,
.difficulty-close svg {
  width: 14px;
  height: 14px;
}

.difficulty-loading {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: var(--space-md) var(--space-lg) 0;
  padding: var(--space-sm) var(--space-md);
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
}

.diff-spinner {
  width: 14px;
  height: 14px;
  border: 2px solid var(--color-border-subtle);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: diff-spin 0.8s linear infinite;
}

@keyframes diff-spin {
  to { transform: rotate(360deg); }
}

.diff-fade-enter-active {
  transition: all 0.3s var(--ease-soft);
}
.diff-fade-leave-active {
  transition: all 0.2s ease;
}
.diff-fade-enter-from {
  opacity: 0;
  transform: translateY(-6px);
}
.diff-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

/* 专注按钮 */
.step-focus-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px var(--space-md);
  background: var(--color-primary-subtle);
  color: var(--color-primary);
  border: 1px solid var(--color-primary-200);
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: 600;
  flex-shrink: 0;
  align-self: center;
  transition: transform 0.2s var(--ease-soft);
}

.step-focus-btn:active {
  transform: scale(0.95);
}

.step-focus-btn i,
.step-focus-btn svg {
  width: 14px;
  height: 14px;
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

/* 结构化反思字段 */
.reflection-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  position: relative;
  z-index: 1;
}

.reflection-field-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
}

.reflection-field-value {
  font-size: var(--text-xs);
  color: var(--color-primary);
  font-weight: 500;
}

.reflection-optional {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  font-weight: 400;
}

.reflection-voice-btn {
  margin-left: auto;
  width: 28px;
  height: 28px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-tertiary);
  background: var(--color-bg-tertiary);
  transition: all 0.2s var(--ease-soft);
}

.reflection-voice-btn:hover {
  color: var(--color-text-primary);
  background: var(--color-border-subtle);
}

.reflection-voice-btn[data-listening="true"] {
  background: var(--color-danger);
  color: #fff;
  animation: ref-voice-pulse 1.4s ease-in-out infinite;
}

.reflection-voice-btn i,
.reflection-voice-btn svg {
  width: 14px;
  height: 14px;
}

@keyframes ref-voice-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(240, 112, 106, 0.4); }
  50% { box-shadow: 0 0 0 6px rgba(240, 112, 106, 0); }
}

/* 滑块 */
.reflection-slider-wrap {
  position: relative;
  height: 36px;
  display: flex;
  align-items: center;
}

.reflection-slider {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
  z-index: 2;
  margin: 0;
}

.reflection-slider-track {
  width: 100%;
  height: 8px;
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
  pointer-events: none;
}

.reflection-slider-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary-300), var(--color-primary));
  border-radius: var(--radius-full);
  transition: width 0.15s var(--ease-soft);
}

/* 情绪选择 */
.mood-picker {
  display: flex;
  gap: var(--space-xs);
  flex-wrap: wrap;
}

.mood-opt {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: var(--space-sm) var(--space-md);
  background: var(--color-bg);
  border: 2px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
  transition: all 0.2s var(--ease-soft);
  flex: 1;
  min-width: 56px;
}

.mood-opt[data-active] {
  border-color: var(--color-primary);
  background: var(--color-primary-subtle);
  transform: translateY(-2px);
}

.mood-emoji {
  font-size: 24px;
  line-height: 1;
}

.mood-label {
  font-size: 10px;
  color: var(--color-text-secondary);
  font-weight: 500;
}

.mood-opt[data-active] .mood-label {
  color: var(--color-primary);
  font-weight: 600;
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

/* 反思操作区 */
.reflection-actions {
  display: flex;
  gap: var(--space-sm);
}

.skip-reflection-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 44px;
  padding: 0 var(--space-lg);
  background: var(--color-bg-tertiary);
  color: var(--color-text-secondary);
  border-radius: var(--radius-lg);
  font-size: var(--text-sm);
  font-weight: 500;
  border: 1px solid var(--color-border);
  transition: background 0.2s var(--ease-soft);
}

.skip-reflection-btn:hover {
  background: var(--color-bg-blur);
}

.skip-reflection-btn:active {
  transform: scale(0.98);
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
