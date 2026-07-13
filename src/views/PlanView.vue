<template>
  <div class="plan-page">
    <!-- Header -->
    <header class="plan-header">
      <button class="icon-btn" @click="goBack" aria-label="返回">
        <i data-lucide="chevron-left"></i>
      </button>
      <h1 class="header-title">执行计划</h1>
      <div class="plan-header-actions">
        <button
          v-if="hasPlans && !editMode"
          class="icon-btn"
          @click="showActionMenu = true"
          aria-label="更多操作"
        >
          <i data-lucide="more-horizontal"></i>
        </button>
        <button
          v-if="editMode"
          class="icon-btn plan-edit-exit-btn"
          @click="exitEditMode"
          aria-label="退出编辑"
        >
          <i data-lucide="check"></i>
        </button>
        <button
          v-if="!editMode"
          class="icon-btn"
          @click="goToChat"
          aria-label="新建计划"
        >
          <i data-lucide="plus"></i>
        </button>
      </div>
    </header>

    <main id="page-body" ref="planBodyRef" class="plan-body">
      <PullToRefreshIndicator
        :pull-distance="pullDistance"
        :refreshing="refreshing"
        :can-refresh="canRefresh"
      />
      <SkeletonLoader v-if="loading" type="plan" />
      <template v-else>
      <!-- 空状态 -->
      <section v-if="!hasPlans" class="empty-state">
        <div class="empty-icon-wrap">
          <i data-lucide="compass" class="empty-icon"></i>
        </div>
        <p class="empty-title">还没有计划</p>
        <p class="empty-desc">和 AI 聊聊，创建第一个属于你的改变计划</p>
        <button class="empty-state-cta" @click="goToChat">
          <i data-lucide="message-circle"></i>
          <span>和 AI 聊聊</span>
        </button>
      </section>

      <template v-else>
        <!-- 页面主标题区 -->
        <div class="page-title-area">
          <div>
            <h1 class="page-title">我的执行计划</h1>
            <p class="page-subtitle">{{ activePlans.length }} 个活跃计划</p>
          </div>
        </div>

        <!-- 计划切换器 -->
        <section class="plan-switcher">
          <div
            v-for="p in activePlans"
            :key="p.id"
            class="plan-switcher-card switcher-item"
            :data-active="p.id === appStore.state.activePlanId"
            @click="switchPlan(p.id)"
          >
            <div class="switcher-icon" :style="iconStyleOf(p)">
              <i :data-lucide="p.icon || 'target'"></i>
            </div>
            <div class="switcher-info">
              <p class="switcher-name">{{ p.name }}</p>
              <p class="switcher-meta">{{ planWeekLabel(p) }} · {{ p.progressPercent || 0 }}%</p>
            </div>
          </div>
        </section>

        <!-- 视图切换 -->
        <div v-if="phases.length > 0" class="view-toggle">
          <button
            class="view-toggle-btn"
            :data-active="viewMode === 'list'"
            @click="viewMode = 'list'"
          >
            <i data-lucide="list"></i>
            <span>列表</span>
          </button>
          <button
            class="view-toggle-btn"
            :data-active="viewMode === 'timeline'"
            @click="viewMode = 'timeline'"
          >
            <i data-lucide="git-commit-horizontal"></i>
            <span>时间轴</span>
          </button>
        </div>

        <!-- ===== 时间轴视图（竖直） ===== -->
        <section v-if="viewMode === 'timeline' && timelineNodes.length" class="timeline-view">
          <!-- 头部统计 -->
          <div class="tv-header">
            <div class="tv-stat">
              <span class="tv-stat-num">{{ timelineNodes.length }}</span>
              <span class="tv-stat-label">里程碑</span>
            </div>
            <div class="tv-stat">
              <span class="tv-stat-num">{{ timelineNodes.filter(n => n.status === 'done').length }}</span>
              <span class="tv-stat-label">已完成</span>
            </div>
            <div class="tv-stat">
              <span class="tv-stat-num">{{ overallProgress }}%</span>
              <span class="tv-stat-label">总进度</span>
            </div>
          </div>

          <!-- 图例 -->
          <div class="tv-legend">
            <span class="legend-item">
              <span class="legend-dot" data-status="done"></span>
              <span>已完成</span>
            </span>
            <span class="legend-item">
              <span class="legend-dot" data-status="active"></span>
              <span>进行中</span>
            </span>
            <span class="legend-item">
              <span class="legend-dot" data-status="locked"></span>
              <span>待解锁</span>
            </span>
          </div>

          <!-- 竖直时间轴 -->
          <div class="tv-track-wrap">
            <!-- 左侧竖线 -->
            <div class="tv-line">
              <div class="tv-line-fill" :style="{ height: todayPercent + '%' }"></div>
            </div>

            <!-- 今日标记 -->
            <div class="tv-today-marker" :style="{ top: todayPercent + '%' }">
              <span class="tv-today-label">今天</span>
            </div>

            <!-- 节点列表 -->
            <div class="tv-nodes">
              <div
                v-for="(node, idx) in timelineNodes"
                :key="node.id"
                class="tv-node"
                :data-status="node.status"
                :data-today="node.isToday"
                @click="onTimelineNodeClick(node)"
              >
                <div class="tv-node-dot">
                  <i v-if="node.status === 'done'" data-lucide="check"></i>
                  <span v-else-if="node.status === 'active'" class="tv-pulse"></span>
                  <i v-else data-lucide="lock"></i>
                </div>
                <div class="tv-card">
                  <div class="tv-card-header">
                    <span class="tv-week">{{ node.weekLabel || `里程碑 ${idx + 1}` }}</span>
                    <span class="tv-status-tag" :data-status="node.status">
                      {{ node.status === 'done' ? '已完成' : node.status === 'active' ? '进行中' : '待解锁' }}
                    </span>
                  </div>
                  <p class="tv-title">{{ node.title }}</p>
                  <div class="tv-progress-row">
                    <span class="tv-progress-num">{{ node.doneTasks }}/{{ node.totalTasks }} 任务</span>
                    <div class="tv-progress-bar">
                      <div class="tv-progress-fill" :style="{ width: node.progress + '%' }"></div>
                    </div>
                    <span class="tv-progress-percent">{{ node.progress }}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </section>

        <!-- ===== 列表视图（原有） ===== -->
        <template v-else>

        <!-- Phase Tabs -->
        <nav v-if="phases.length > 0" class="phase-tabs">
          <button
            v-for="(phase, idx) in phases"
            :key="idx"
            class="phase-tab-btn"
            :data-active="idx === activePhaseIdx"
            :data-current="phaseHasTodayTask(phase)"
            @click="activePhaseIdx = idx"
          >
            {{ phase.name || `第${idx + 1}阶段` }}
            <span v-if="phaseHasTodayTask(phase)" class="phase-today-dot"></span>
          </button>
        </nav>

        <!-- 里程碑列表 -->
        <section v-if="currentMilestones.length" class="milestones">
          <article
            v-for="(ms, idx) in currentMilestones"
            :key="idx"
            class="milestone-card"
            :data-status="ms.status"
            :style="{ '--stagger-idx': idx }"
          >
            <div class="milestone-header">
              <div class="ms-tags">
                <span class="ms-week">{{ ms.weekLabel }}</span>
                <span class="ms-status-badge" :data-state="ms.status">
                  <i v-if="ms.status === 'done'" data-lucide="check-circle" class="ms-status-icon"></i>
                  <span v-else-if="ms.status === 'active'" class="ms-status-dot"></span>
                  {{ statusLabel(ms.status) }}
                </span>
              </div>
              <h3 class="ms-title">{{ ms.title }}</h3>
              <p v-if="ms.desc" class="ms-desc">{{ ms.desc }}</p>
            </div>

            <ul v-if="ms.subTasks && ms.subTasks.length" class="ms-tasks">
              <template v-if="!editMode">
                <!-- 按天分组展示 -->
                <template v-for="group in groupTasksByDay(ms.subTasks)" :key="group.dayOffset">
                  <li class="ms-day-group" :data-unlocked="isDayUnlocked(group.dayOffset)">
                    <div class="ms-day-header">
                      <span class="ms-day-label">{{ group.dayLabel }}</span>
                      <span v-if="group.dayOffset === todayDayOffset" class="ms-day-today">今天</span>
                      <span v-else-if="!isDayUnlocked(group.dayOffset)" class="ms-day-locked">
                        <i data-lucide="lock"></i>
                      </span>
                    </div>
                    <!-- 已解锁：显示任务 -->
                    <ul v-if="isDayUnlocked(group.dayOffset)" class="ms-day-tasks">
                      <li
                        v-for="(t, ti) in group.tasks"
                        :key="ti"
                        class="ms-task"
                        :data-state="t.status"
                      >
                        <span class="task-dot" :data-state="t.status">
                          <i v-if="t.status === 'done'" data-lucide="check"></i>
                        </span>
                        <span class="task-title">{{ t.title }}</span>
                      </li>
                    </ul>
                    <!-- 未解锁：隐藏任务内容 -->
                    <p v-else class="ms-day-locked-text">{{ group.tasks.length }} 个任务待解锁</p>
                  </li>
                </template>
              </template>
              <template v-else>
                <!-- 编辑模式：平铺所有任务 -->
                <li
                  v-for="(t, ti) in ms.subTasks"
                  :key="ti"
                  class="ms-task"
                  :data-state="t.status"
                >
                  <span class="task-dot" :data-state="t.status">
                    <i v-if="t.status === 'done'" data-lucide="check"></i>
                  </span>
                  <span class="task-day-label">第{{ t.dayOffset || 1 }}天</span>
                  <input
                    class="task-edit-input"
                    :value="t.title"
                    @input="onTaskInput(idx, ti, $event.target.value)"
                    placeholder="任务标题"
                  />
                  <button
                    class="task-del-btn"
                    @click="deleteTask(idx, ti)"
                    aria-label="删除任务"
                  >
                    <i data-lucide="trash-2"></i>
                  </button>
                </li>
              </template>
            </ul>

            <!-- 编辑模式：添加任务按钮 -->
            <button
              v-if="editMode"
              class="ms-add-task-btn"
              @click="addTask(idx)"
            >
              <i data-lucide="plus"></i>
              <span>添加任务</span>
            </button>
          </article>
        </section>

        <!-- 当前阶段无里程碑 -->
        <section v-else class="no-milestones">
          <p>本阶段暂无里程碑</p>
        </section>

        <!-- 底部 CTA -->
        <section class="plan-cta">
          <div class="start-task-btn-wrapper">
            <button class="start-task-btn" @click="goToTask">
              <span>开始今日任务</span>
            </button>
          </div>
        </section>
        </template>
      </template>
      </template>
    </main>

    <!-- ===== ActionSheet 操作菜单 ===== -->
    <transition name="sheet">
      <div v-if="showActionMenu" class="action-sheet-overlay" @click="showActionMenu = false">
        <div class="action-sheet" @click.stop>
          <div class="action-sheet-handle"></div>
          <button class="action-item" @click="onMenuRename">
            <i data-lucide="edit-3"></i>
            <span>重命名</span>
          </button>
          <button class="action-item" @click="onMenuEditTasks">
            <i data-lucide="list-checks"></i>
            <span>编辑任务</span>
          </button>
          <button class="action-item" @click="onMenuRegenerate">
            <i data-lucide="sparkles"></i>
            <span>AI 重新生成</span>
          </button>
          <button
            v-if="activePlan && !activePlan.archived"
            class="action-item"
            @click="onMenuArchive"
          >
            <i data-lucide="archive"></i>
            <span>归档</span>
          </button>
          <button
            v-else
            class="action-item"
            @click="onMenuUnarchive"
          >
            <i data-lucide="archive-restore"></i>
            <span>取消归档</span>
          </button>
          <button class="action-item action-danger" @click="onMenuDelete">
            <i data-lucide="trash-2"></i>
            <span>删除</span>
          </button>
          <button class="action-cancel" @click="showActionMenu = false">取消</button>
        </div>
      </div>
    </transition>

    <!-- ===== Rename Modal ===== -->
    <div v-if="showRenameModal" class="celebration-overlay" @click.self="showRenameModal = false">
      <div class="celebration-card plan-modal-card">
        <div class="plan-modal-header">
          <h2 class="plan-modal-title">重命名计划</h2>
          <button class="plan-modal-close" @click="showRenameModal = false" aria-label="关闭">
            <i data-lucide="x"></i>
          </button>
        </div>
        <div class="ai-form-group">
          <input
            v-model="renameText"
            class="ai-form-input"
            type="text"
            placeholder="计划名称"
          />
        </div>
        <div class="plan-modal-actions">
          <button class="plan-modal-btn plan-modal-cancel" @click="showRenameModal = false">取消</button>
          <button class="plan-modal-btn plan-modal-save" @click="confirmRename">确认</button>
        </div>
      </div>
    </div>

    <!-- ===== AI Regenerate Modal ===== -->
    <div v-if="showRegenModal" class="celebration-overlay" @click.self="showRegenModal = false">
      <div class="celebration-card plan-modal-card">
        <div class="plan-modal-header">
          <h2 class="plan-modal-title">AI 重新生成</h2>
          <button class="plan-modal-close" @click="showRegenModal = false" aria-label="关闭">
            <i data-lucide="x"></i>
          </button>
        </div>
        <p class="plan-modal-desc">告诉 AI 你想怎么调整，将基于现有计划重新生成。</p>
        <div class="ai-form-group">
          <textarea
            v-model="regenInstruction"
            class="ai-form-input plan-regen-textarea"
            placeholder="例如：任务太简单了，增加难度；或者：增加更多运动相关的任务"
            rows="3"
          ></textarea>
        </div>
        <div class="plan-modal-actions">
          <button class="plan-modal-btn plan-modal-cancel" @click="showRegenModal = false">取消</button>
          <button
            class="plan-modal-btn plan-modal-save"
            :disabled="regenerating"
            @click="confirmRegenerate"
          >
            {{ regenerating ? '生成中...' : '重新生成' }}
          </button>
        </div>
      </div>
    </div>

    <!-- ===== Delete Confirm Modal ===== -->
    <div v-if="showDeleteModal" class="celebration-overlay" @click.self="showDeleteModal = false">
      <div class="celebration-card plan-modal-card">
        <div class="plan-modal-header">
          <h2 class="plan-modal-title">删除计划</h2>
        </div>
        <p class="plan-modal-desc">确定要删除这个计划吗？此操作不可撤销。</p>
        <div class="plan-modal-actions">
          <button class="plan-modal-btn plan-modal-cancel" @click="showDeleteModal = false">取消</button>
          <button class="plan-modal-btn plan-modal-danger" @click="confirmDelete">删除</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { useAppStore } from '../stores/app'
import { useAIStore } from '../stores/ai'
import { useHaptics } from '../composables/useHaptics'
import { usePullToRefresh } from '../composables/usePullToRefresh'
import { useDateSystem } from '../composables/useDateSystem'
import { todayStr, daysBetween } from '../utils/date'
import SkeletonLoader from '../components/SkeletonLoader.vue'
import PullToRefreshIndicator from '../components/PullToRefreshIndicator.vue'

const appStore = useAppStore()
const aiStore = useAIStore()
const haptics = useHaptics()
const dateSystem = useDateSystem()

const loading = ref(true)
const planBodyRef = ref(null)
const { refreshing, pullDistance, canRefresh, setContainer, cleanup } = usePullToRefresh({
  onRefresh: async () => {
    haptics.light()
    dateSystem.advanceAllPlans()
    await new Promise(r => setTimeout(r, 600))
    haptics.success()
  }
})

const activePhaseIdx = ref(0)
const viewMode = ref('list') // 'list' | 'timeline'

// 时间轴数据：扁平化所有里程碑，标注状态与位置
const timelineNodes = computed(() => {
  const plan = activePlan.value
  if (!plan || !plan.phases) return []
  const nodes = []
  const todayOffset = todayDayOffset.value
  plan.phases.forEach((phase, pi) => {
    (phase.milestones || []).forEach((ms, mi) => {
      const tasks = ms.subTasks || []
      const totalTasks = tasks.length
      const doneTasks = tasks.filter(t => t.status === 'done').length
      // 里程碑覆盖的天数范围
      const offsets = tasks.map(t => t.dayOffset || 0).filter(o => o > 0)
      const minOff = offsets.length ? Math.min(...offsets) : 0
      const maxOff = offsets.length ? Math.max(...offsets) : 0
      const isToday = todayOffset >= minOff && todayOffset <= maxOff
      const isPast = maxOff < todayOffset && totalTasks > 0
      nodes.push({
        id: `${pi}-${mi}`,
        phaseIdx: pi,
        msIdx: mi,
        title: ms.title || `里程碑 ${mi + 1}`,
        weekLabel: ms.weekLabel || '',
        status: ms.status || (isPast ? 'done' : (isToday ? 'active' : 'locked')),
        totalTasks,
        doneTasks,
        progress: totalTasks > 0 ? Math.round(doneTasks / totalTasks * 100) : 0,
        isToday,
        isPast,
        minOff,
        maxOff
      })
    })
  })
  return nodes
})

// 计划总天数（用于时间轴宽度）
const planTotalDays = computed(() => {
  const plan = activePlan.value
  if (!plan || !plan.meta) return 30
  const total = plan.totalWeeks ? plan.totalWeeks * 7 : 30
  return Math.max(7, total)
})

// 今天在时间轴上的位置百分比
const todayPercent = computed(() => {
  const offset = todayDayOffset.value
  const total = planTotalDays.value
  return Math.min(100, Math.round(offset / total * 100))
})

// 总体进度（所有任务完成率）
const overallProgress = computed(() => {
  const nodes = timelineNodes.value
  if (!nodes.length) return 0
  const totalTasks = nodes.reduce((s, n) => s + n.totalTasks, 0)
  const doneTasks = nodes.reduce((s, n) => s + n.doneTasks, 0)
  if (totalTasks === 0) return 0
  return Math.round(doneTasks / totalTasks * 100)
})

// ===== 计划操作状态 =====
const showActionMenu = ref(false)
const showRenameModal = ref(false)
const showRegenModal = ref(false)
const showDeleteModal = ref(false)
const renameText = ref('')
const regenInstruction = ref('')
const regenerating = ref(false)
const editMode = ref(false)

const hasPlans = computed(() => appStore.activePlans.length > 0)
const activePlans = computed(() => appStore.activePlans)

const activePlan = computed(() => appStore.activePlan)

const phases = computed(() => activePlan.value?.phases || [])

const currentMilestones = computed(() => {
  const phase = phases.value[activePhaseIdx.value]
  return (phase && phase.milestones) || []
})

// 今天的 dayOffset
const todayDayOffset = computed(() => {
  const plan = activePlan.value
  if (!plan || !plan.meta || !plan.meta.startDate) return 1
  return Math.max(1, daysBetween(plan.meta.startDate, todayStr()) + 1)
})

// 自动定位到包含今天任务的阶段
watch(
  () => appStore.state.activePlanId,
  () => {
    editMode.value = false
    const plan = activePlan.value
    if (!plan || !plan.phases) {
      activePhaseIdx.value = 0
      return
    }
    const offset = todayDayOffset.value
    for (let pi = 0; pi < plan.phases.length; pi++) {
      const ms = plan.phases[pi].milestones || []
      for (const m of ms) {
        if ((m.subTasks || []).some(t => t.dayOffset === offset)) {
          activePhaseIdx.value = pi
          return
        }
      }
    }
    activePhaseIdx.value = 0
  },
  { immediate: true }
)

// 判断某天是否已解锁（dayOffset <= todayDayOffset）
function isDayUnlocked(dayOffset) {
  return dayOffset <= todayDayOffset.value
}

// 时间轴节点点击：跳到对应阶段
function onTimelineNodeClick(node) {
  if (!node) return
  activePhaseIdx.value = node.phaseIdx
  haptics.light()
  // 切回列表视图查看详情
  viewMode.value = 'list'
}

// 判断阶段是否包含今天的任务
function phaseHasTodayTask(phase) {
  if (!phase || !phase.milestones) return false
  const offset = todayDayOffset.value
  for (const ms of phase.milestones) {
    if ((ms.subTasks || []).some(t => t.dayOffset === offset)) return true
  }
  return false
}

// 按天分组任务（用于里程碑内展示）
function groupTasksByDay(subTasks) {
  if (!subTasks || !subTasks.length) return []
  const groups = {}
  for (const t of subTasks) {
    const off = t.dayOffset || 0
    if (!groups[off]) groups[off] = []
    groups[off].push(t)
  }
  return Object.keys(groups).map(k => ({
    dayOffset: parseInt(k, 10),
    dayLabel: `第${parseInt(k, 10)}天`,
    tasks: groups[k]
  })).sort((a, b) => a.dayOffset - b.dayOffset)
}

function iconStyleOf(plan) {
  return {
    background: plan.iconBg || 'var(--color-primary-100)',
    color: plan.iconColor || 'var(--color-primary)'
  }
}

function planWeekLabel(plan) {
  const cw = plan.currentWeek || 1
  const tw = plan.totalWeeks || cw
  return `第 ${cw}/${tw} 周`
}

function statusLabel(status) {
  if (status === 'done') return '已完成'
  if (status === 'active') return '进行中'
  return '未开始'
}

function switchPlan(id) {
  appStore.switchPlan(id)
}

function goBack() {
  appStore.goBack()
}

function goToChat() {
  appStore.goTo('chat')
}

function goToTask() {
  appStore.goTo('task')
}

// ===== ActionSheet 操作 =====
function onMenuRename() {
  showActionMenu.value = false
  renameText.value = activePlan.value.name || ''
  showRenameModal.value = true
}

function onMenuEditTasks() {
  showActionMenu.value = false
  editMode.value = true
}

function onMenuRegenerate() {
  showActionMenu.value = false
  regenInstruction.value = ''
  showRegenModal.value = true
}

function onMenuArchive() {
  showActionMenu.value = false
  if (activePlan.value) {
    appStore.archivePlan(activePlan.value.id)
    appStore.toast('已归档', 'success')
  }
}

function onMenuUnarchive() {
  showActionMenu.value = false
  if (activePlan.value) {
    appStore.unarchivePlan(activePlan.value.id)
    appStore.toast('已取消归档', 'success')
  }
}

function onMenuDelete() {
  showActionMenu.value = false
  showDeleteModal.value = true
}

// ===== 重命名 =====
function confirmRename() {
  const name = (renameText.value || '').trim()
  if (!name) {
    appStore.toast('请输入计划名称', 'error')
    return
  }
  if (activePlan.value) {
    appStore.renamePlan(activePlan.value.id, name)
    appStore.toast('已重命名', 'success')
  }
  showRenameModal.value = false
}

// ===== 删除 =====
function confirmDelete() {
  if (activePlan.value) {
    appStore.deletePlan(activePlan.value.id)
    appStore.toast('已删除', 'success')
  }
  showDeleteModal.value = false
  editMode.value = false
}

// ===== AI 重新生成 =====
async function confirmRegenerate() {
  if (!activePlan.value) return
  if (regenerating.value) return
  regenerating.value = true
  try {
    const updated = await aiStore.aiAdjustPlan(
      JSON.parse(JSON.stringify(activePlan.value)),
      regenInstruction.value
    )
    appStore.updatePlan(updated)
    appStore.toast('计划已重新生成', 'success')
    showRegenModal.value = false
  } catch (e) {
    appStore.logError('ai-adjust-plan', e)
    appStore.toast('AI 生成失败：' + ((e && e.message) || '未知错误'), 'error')
  } finally {
    regenerating.value = false
  }
}

// ===== 编辑任务 =====
function exitEditMode() {
  editMode.value = false
  appStore.toast('已保存', 'success')
}

function onTaskInput(msIdx, taskIdx, value) {
  if (!activePlan.value) return
  appStore.updateTaskTitle(
    activePlan.value.id,
    activePhaseIdx.value,
    msIdx,
    taskIdx,
    value
  )
}

function deleteTask(msIdx, taskIdx) {
  if (!activePlan.value) return
  appStore.deleteTask(
    activePlan.value.id,
    activePhaseIdx.value,
    msIdx,
    taskIdx
  )
  haptics.light()
}

function addTask(msIdx) {
  if (!activePlan.value) return
  const planId = activePlan.value.id
  // 新任务默认 dayOffset 为今天
  const newTask = {
    id: `${planId}-t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: '新任务',
    status: 'locked',
    hint: '',
    dayOffset: todayDayOffset.value,
    completedAt: null
  }
  appStore.addTaskToMilestone(planId, activePhaseIdx.value, msIdx, newTask)
  haptics.light()
}

onMounted(() => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    nextTick(() => {
      if (planBodyRef.value) setContainer(planBodyRef.value)
    })
  }, 300)
})

onUnmounted(() => {
  cleanup()
})
</script>

<style scoped>
.plan-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
}

/* === Header (毛玻璃效果) === */
.plan-header {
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

.plan-body {
  flex: 1 1 0%;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  /* 覆盖 base.css 中 .app-shell > main#page-body 的 padding-bottom，
     为固定 CTA 留出空间 */
  padding-bottom: calc(130px + env(safe-area-inset-bottom, 0px)) !important;
}

/* === 页面主标题区 === */
.page-title-area {
  padding: var(--space-xl) var(--space-lg) var(--space-md);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.page-title {
  font-family: var(--font-family-display);
  font-size: var(--text-xl);
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--color-text-primary);
}

.page-subtitle {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-top: 2px;
}

/* === 空状态 === */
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
  box-shadow: var(--shadow-sm);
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

/* === 计划切换器 === */
.plan-switcher {
  display: flex;
  gap: var(--space-md);
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  padding: var(--space-md) var(--space-lg) var(--space-md);
  scrollbar-width: none;
  scroll-snap-type: x mandatory;
}

.plan-switcher::-webkit-scrollbar {
  display: none;
}

.switcher-item {
  flex-shrink: 0;
  width: 200px;
  flex-direction: row;
  align-items: center;
  gap: var(--space-md);
  position: relative;
  scroll-snap-align: start;
  background: var(--color-neutral-50);
  border: 1px solid var(--color-border-subtle);
  border-left: 1px solid var(--color-border-subtle);
  padding: var(--space-md);
}

.switcher-item[data-active="true"] {
  width: 240px;
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-left: 3px solid var(--color-primary);
  box-shadow: var(--shadow-sm);
}

.switcher-icon {
  width: 28px;
  height: 28px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.switcher-icon i,
.switcher-icon svg {
  width: 16px;
  height: 16px;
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

/* === 视图切换按钮 === */
.view-toggle {
  display: flex;
  gap: 4px;
  padding: 4px;
  margin: 0 var(--space-lg) var(--space-md);
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-md);
}

.view-toggle-btn {
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 12px;
  font-size: var(--text-sm);
  color: var(--color-text-tertiary);
  border-radius: var(--radius-sm);
  transition: all 0.2s var(--ease-soft);
}

.view-toggle-btn[data-active="true"] {
  background: var(--color-bg-secondary);
  color: var(--color-text-primary);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  font-weight: 600;
}

.view-toggle-btn i,
.view-toggle-btn svg {
  width: 16px;
  height: 16px;
}

/* === 竖直时间轴视图 === */
.timeline-view {
  padding: var(--space-lg);
  margin: 0 var(--space-lg) var(--space-md);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border-subtle);
}

/* 头部统计 */
.tv-header {
  display: flex;
  gap: var(--space-sm);
  margin-bottom: var(--space-lg);
  padding-bottom: var(--space-md);
  border-bottom: 1px solid var(--color-border-subtle);
}

.tv-stat {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.tv-stat-num {
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--color-primary);
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
}

.tv-stat-label {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
}

/* 时间轴主体 */
.tv-track-wrap {
  position: relative;
  padding-left: 32px;
}

/* 左侧竖线 */
.tv-line {
  position: absolute;
  left: 11px;
  top: 12px;
  bottom: 12px;
  width: 2px;
  background: var(--color-border);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.tv-line-fill {
  width: 100%;
  background: linear-gradient(180deg, var(--color-primary-300), var(--color-primary));
  border-radius: var(--radius-full);
  transition: height 0.5s var(--ease-soft);
}

/* 今日标记（横线穿入） */
.tv-today-marker {
  position: absolute;
  left: 0;
  right: 0;
  height: 0;
  z-index: 3;
  pointer-events: none;
}

.tv-today-marker::before {
  content: '';
  position: absolute;
  left: 6px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--color-primary);
  box-shadow: 0 0 0 4px var(--color-primary-subtle);
  top: -6px;
}

.tv-today-label {
  position: absolute;
  left: 28px;
  top: -8px;
  font-size: 10px;
  color: var(--color-primary);
  font-weight: 600;
  background: var(--color-primary-subtle);
  padding: 1px 6px;
  border-radius: var(--radius-full);
  white-space: nowrap;
}

/* 节点列表 */
.tv-nodes {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.tv-node {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: var(--space-md);
  cursor: pointer;
  padding: 4px 0;
}

/* 节点圆点 */
.tv-node-dot {
  position: absolute;
  left: -32px;
  top: 8px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--color-bg-secondary);
  border: 2px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  transition: all 0.2s var(--ease-soft);
  flex-shrink: 0;
}

.tv-node[data-status="done"] .tv-node-dot {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: var(--color-text-inverse);
}

.tv-node[data-status="active"] .tv-node-dot {
  background: var(--color-bg-secondary);
  border-color: var(--color-primary);
  border-width: 3px;
}

.tv-node[data-status="locked"] .tv-node-dot {
  background: var(--color-bg-tertiary);
  border-color: var(--color-border);
  color: var(--color-text-tertiary);
}

.tv-node-dot i,
.tv-node-dot svg {
  width: 12px;
  height: 12px;
}

.tv-pulse {
  display: block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-primary);
  animation: tv-pulse-anim 1.6s ease-in-out infinite;
}

@keyframes tv-pulse-anim {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.5); opacity: 0.4; }
}

/* 节点卡片 */
.tv-card {
  flex: 1;
  min-width: 0;
  padding: var(--space-sm) var(--space-md);
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border-subtle);
  transition: all 0.2s var(--ease-soft);
}

.tv-node:hover .tv-card {
  border-color: var(--color-primary-200);
  transform: translateX(2px);
}

.tv-node[data-today="true"] .tv-card {
  background: var(--color-primary-subtle);
  border-color: var(--color-primary-200);
}

.tv-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  margin-bottom: 4px;
}

.tv-week {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  font-weight: 500;
}

.tv-status-tag {
  font-size: 10px;
  font-weight: 600;
  padding: 1px 8px;
  border-radius: var(--radius-full);
  white-space: nowrap;
}

.tv-status-tag[data-status="done"] {
  background: var(--color-success-bg);
  color: var(--color-success);
}

.tv-status-tag[data-status="active"] {
  background: var(--color-primary-100);
  color: var(--color-primary);
}

.tv-status-tag[data-status="locked"] {
  background: var(--color-bg-secondary);
  color: var(--color-text-tertiary);
}

.tv-title {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 0 0 var(--space-sm);
  line-height: 1.4;
}

.tv-progress-row {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.tv-progress-num {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  font-weight: 500;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.tv-progress-bar {
  flex: 1;
  height: 4px;
  background: var(--color-border-subtle);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.tv-progress-fill {
  height: 100%;
  background: var(--color-primary);
  border-radius: var(--radius-full);
  transition: width 0.3s var(--ease-soft);
}

.tv-progress-percent {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  min-width: 32px;
  text-align: right;
}

/* 图例 */
.tv-legend {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-md);
  padding: 0 0 var(--space-md);
  margin-bottom: var(--space-md);
  justify-content: center;
  border-bottom: 1px solid var(--color-border-subtle);
}

.legend-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: var(--color-text-tertiary);
}

.legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 2px solid var(--color-border);
  background: var(--color-bg-secondary);
}

.legend-dot[data-status="done"] {
  background: var(--color-primary);
  border-color: var(--color-primary);
}

.legend-dot[data-status="active"] {
  background: var(--color-bg-secondary);
  border-color: var(--color-primary);
  border-width: 3px;
}

.legend-dot[data-status="locked"] {
  background: var(--color-bg-tertiary);
  border-color: var(--color-border);
}

/* === Phase Tabs 覆盖（去掉容器 gap/padding，调整按钮样式） === */
.phase-tabs {
  gap: 0;
  padding: 0;
  margin-bottom: var(--space-md);
}

.phase-tab-btn {
  padding: 12px 16px;
  color: var(--color-text-tertiary);
}

.phase-tab-btn:hover {
  background: none;
}

/* === 里程碑列表 === */
.milestones {
  padding: 0 var(--space-lg);
}

.milestone-card {
  margin-bottom: var(--space-md);
  box-shadow: var(--shadow-sm);
  transition: opacity 0.2s var(--ease-soft);
  animation: ms-enter 0.4s var(--ease-soft) backwards;
  animation-delay: calc(var(--stagger-idx, 0) * 80ms);
}

.milestone-card[data-status="active"] {
  border: 1.5px solid var(--color-primary);
}

.milestone-card[data-status="done"] {
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-secondary);
}

.milestone-card[data-status="locked"] {
  opacity: 0.5;
}

.milestone-header {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  padding: var(--space-md) var(--space-lg);
}

.ms-tags {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.ms-week {
  display: inline-block;
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-primary);
  background: var(--color-primary-subtle);
  padding: 2px var(--space-sm);
  border-radius: var(--radius-md);
}

.ms-title {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text-primary);
  line-height: 1.4;
  margin-top: var(--space-xs);
}

.ms-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  margin-top: var(--space-xs);
  line-height: 1.5;
}

.ms-status-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  font-size: var(--text-xs);
  font-weight: 500;
  padding: 2px var(--space-sm);
  border-radius: var(--radius-md);
  background: var(--color-bg-tertiary);
  color: var(--color-text-tertiary);
}

.ms-status-icon {
  width: 12px;
  height: 12px;
}

.ms-status-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: var(--radius-full);
  background: var(--color-primary);
}

.ms-status-badge[data-state="done"] {
  background: var(--color-success-bg);
  color: var(--color-success);
}

.ms-status-badge[data-state="active"] {
  background: var(--color-primary-subtle);
  color: var(--color-primary);
}

/* === 子任务容器（带背景） === */
.ms-tasks {
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-md);
  padding: var(--space-sm) var(--space-md);
  margin: 0 var(--space-lg) var(--space-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.ms-task {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-size: var(--text-sm);
}

.ms-task[data-state="done"] .task-title {
  color: var(--color-text-tertiary);
  text-decoration: line-through;
}

.ms-task[data-state="locked"] .task-title {
  color: var(--color-text-tertiary);
}

.task-dot {
  width: 16px;
  height: 16px;
  border-radius: 4px;
  border: 1.5px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--color-text-inverse);
}

.task-dot[data-state="done"] {
  background: var(--state-success);
  border-color: var(--state-success);
}

.task-dot[data-state="locked"] {
  background: var(--color-neutral-200);
  border-color: var(--color-neutral-200);
}

.task-dot i,
.task-dot svg {
  width: 10px;
  height: 10px;
}

.task-title {
  flex: 1 1 0%;
  color: var(--color-text-primary);
}

.task-day-label {
  flex-shrink: 0;
  font-size: 11px;
  font-weight: 600;
  color: var(--color-primary);
  background: var(--color-primary-50, var(--color-primary-100));
  padding: 1px 6px;
  border-radius: var(--radius-full);
  font-variant-numeric: tabular-nums;
}

/* 按天分组 */
.ms-day-group {
  padding: var(--space-sm) 0;
  border-bottom: 1px solid var(--color-border-subtle);
}

.ms-day-group:last-child {
  border-bottom: none;
}

.ms-day-header {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-xs);
}

.ms-day-label {
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-text-secondary);
  font-variant-numeric: tabular-nums;
}

.ms-day-today {
  font-size: 10px;
  font-weight: 600;
  color: var(--color-primary);
  background: var(--color-primary-subtle);
  padding: 1px 6px;
  border-radius: var(--radius-full);
}

.ms-day-locked {
  display: inline-flex;
  align-items: center;
  color: var(--color-text-tertiary);
}

.ms-day-locked svg,
.ms-day-locked i {
  width: 12px;
  height: 12px;
}

.ms-day-locked-text {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  font-style: italic;
  padding: var(--space-xs) 0;
}

.ms-day-tasks {
  list-style: none;
  padding: 0;
  margin: 0;
}

.ms-day-group[data-unlocked="false"] {
  opacity: 0.6;
}

/* 阶段 tab 今天指示点 */
.phase-today-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-primary);
  margin-left: 4px;
  vertical-align: middle;
}

.no-milestones {
  padding: var(--space-2xl) var(--space-lg);
  text-align: center;
  color: var(--color-text-tertiary);
  font-size: var(--text-sm);
}

/* === 底部 CTA（固定定位 + 渐变遮罩） === */
.plan-cta {
  position: fixed;
  bottom: 50px;
  left: 0;
  right: 0;
  z-index: 50;
  padding: var(--space-md) var(--space-lg);
  padding-bottom: calc(var(--space-md) + env(safe-area-inset-bottom, 0px));
  background: linear-gradient(to top, var(--color-bg) 60%, transparent);
}

.plan-cta .start-task-btn-wrapper {
  max-width: 390px;
  margin: 0 auto;
}

.start-task-btn {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  height: 48px;
  background: var(--color-primary);
  color: var(--color-text-inverse);
  border-radius: var(--radius-lg);
  font-size: var(--text-base);
  font-weight: 600;
  letter-spacing: -0.01em;
  transition: transform 0.2s var(--ease-soft),
    box-shadow 0.2s var(--ease-soft);
}

.start-task-btn:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.start-task-btn:active {
  transform: scale(0.98);
}

@keyframes ms-enter {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* === Header Actions === */
.plan-header-actions {
  display: flex;
  align-items: center;
  gap: 4px;
}

.plan-edit-exit-btn {
  color: var(--color-primary);
}

/* === ActionSheet === */
.action-sheet-overlay {
  position: fixed;
  inset: 0;
  background: var(--color-bg-overlay);
  z-index: 200;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  animation: fade-in 0.2s var(--ease-soft);
}

.action-sheet {
  width: 100%;
  max-width: 480px;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-xl) var(--radius-xl) 0 0;
  padding: 8px var(--space-md) calc(var(--space-md) + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  gap: 2px;
  animation: sheet-up 0.3s var(--ease-soft);
}

@keyframes sheet-up {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}

.action-sheet-handle {
  width: 36px;
  height: 4px;
  background: var(--color-border);
  border-radius: var(--radius-full);
  margin: 4px auto 12px;
}

.action-item {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: 14px var(--space-md);
  background: transparent;
  border: none;
  border-radius: var(--radius-md);
  font-size: var(--text-base);
  color: var(--color-text-primary);
  cursor: pointer;
  transition: background 0.15s var(--ease-soft);
  text-align: left;
}

.action-item:hover {
  background: var(--color-bg-tertiary);
}

.action-item:active {
  background: var(--color-bg-blur);
}

.action-item svg,
.action-item i {
  width: 20px;
  height: 20px;
  color: var(--color-text-secondary);
  flex-shrink: 0;
}

.action-danger {
  color: var(--color-danger);
}

.action-danger svg,
.action-danger i {
  color: var(--color-danger);
}

.action-cancel {
  margin-top: 8px;
  padding: 14px;
  background: var(--color-bg-tertiary);
  border: none;
  border-radius: var(--radius-md);
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text-secondary);
  cursor: pointer;
}

.sheet-enter-active,
.sheet-leave-active {
  transition: opacity 0.2s var(--ease-soft);
}

.sheet-enter-from,
.sheet-leave-to {
  opacity: 0;
}

@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* === Plan Modal === */
.plan-modal-card {
  max-width: 360px;
  width: 90%;
  padding: var(--space-lg);
  gap: var(--space-md);
}

.plan-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.plan-modal-title {
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--color-text-primary);
}

.plan-modal-close {
  width: 28px;
  height: 28px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  cursor: pointer;
  color: var(--color-text-secondary);
}

.plan-modal-close:hover {
  background: var(--color-bg-tertiary);
}

.plan-modal-close svg,
.plan-modal-close i {
  width: 18px;
  height: 18px;
}

.plan-modal-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.5;
  width: 100%;
}

.plan-regen-textarea {
  resize: vertical;
  min-height: 60px;
  font-family: inherit;
}

.plan-modal-actions {
  display: flex;
  gap: var(--space-sm);
  width: 100%;
  margin-top: 4px;
}

.plan-modal-btn {
  flex: 1;
  height: 40px;
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s var(--ease-soft);
}

.plan-modal-cancel {
  background: var(--color-bg-tertiary);
  color: var(--color-text-secondary);
  border: none;
}

.plan-modal-cancel:hover {
  background: var(--color-bg-blur);
}

.plan-modal-save {
  background: var(--color-primary);
  color: var(--color-text-inverse);
  border: none;
}

.plan-modal-save:hover {
  filter: brightness(1.05);
}

.plan-modal-save:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.plan-modal-danger {
  background: var(--color-danger);
  color: #fff;
  border: none;
}

.plan-modal-danger:hover {
  filter: brightness(1.05);
}

/* === Task Edit Mode === */
.task-edit-input {
  flex: 1;
  min-width: 0;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 4px 8px;
  font-size: var(--text-sm);
  color: var(--color-text-primary);
  background: var(--color-bg-secondary);
}

.task-edit-input:focus {
  outline: none;
  border-color: var(--color-primary);
}

.task-del-btn {
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  color: var(--color-danger);
  cursor: pointer;
  transition: background 0.15s var(--ease-soft);
}

.task-del-btn:hover {
  background: var(--color-danger-bg);
}

.task-del-btn svg,
.task-del-btn i {
  width: 16px;
  height: 16px;
}

.ms-add-task-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 8px;
  padding: 8px;
  width: 100%;
  background: transparent;
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
  cursor: pointer;
  transition: border-color 0.15s var(--ease-soft), color 0.15s var(--ease-soft);
}

.ms-add-task-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.ms-add-task-btn svg,
.ms-add-task-btn i {
  width: 16px;
  height: 16px;
}
</style>
