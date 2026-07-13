<template>
  <transition name="focus-fade">
    <div v-if="visible" class="focus-overlay" :data-state="focusState">
      <!-- 背景呼吸光晕 -->
      <div class="focus-aura" :class="'aura-' + focusState"></div>

      <!-- 顶部：关闭 + 任务标题 -->
      <header class="focus-header">
        <button class="focus-close-btn" @click="onExit" aria-label="退出专注">
          <i data-lucide="x"></i>
        </button>
        <div class="focus-task-info">
          <p class="focus-task-label">专注中</p>
          <h2 class="focus-task-title">{{ taskTitle }}</h2>
        </div>
        <div class="focus-header-spacer"></div>
      </header>

      <!-- 主体：呼吸圆环 + 倒计时 -->
      <main class="focus-main">
        <div class="focus-ring-wrap" :class="{ breathing: focusState === 'running' }">
          <svg class="focus-ring-svg" viewBox="0 0 240 240">
            <circle cx="120" cy="120" r="110" fill="none" stroke="var(--color-border-subtle)" stroke-width="4" opacity="0.4"/>
            <circle
              class="focus-ring-progress"
              cx="120" cy="120" r="110" fill="none"
              stroke="var(--color-primary)" stroke-width="6"
              stroke-linecap="round"
              :stroke-dasharray="ringCircumference"
              :stroke-dashoffset="ringOffset"
            />
          </svg>
          <div class="focus-ring-center">
            <p v-if="focusState === 'running'" class="focus-time">{{ formattedTime }}</p>
            <p v-else-if="focusState === 'paused'" class="focus-time">{{ formattedTime }}</p>
            <p v-else-if="focusState === 'done'" class="focus-done-icon">
              <i data-lucide="check"></i>
            </p>
            <p v-else class="focus-time">{{ formattedTime }}</p>
            <p v-if="focusState === 'running'" class="focus-state-label">专注中</p>
            <p v-else-if="focusState === 'paused'" class="focus-state-label">已暂停</p>
            <p v-else-if="focusState === 'done'" class="focus-state-label">完成</p>
            <p v-else class="focus-state-label">准备开始</p>
          </div>
        </div>

        <!-- 时长选择（仅 idle 状态） -->
        <div v-if="focusState === 'idle'" class="focus-duration-picker">
          <p class="picker-label">选择专注时长</p>
          <div class="picker-options">
            <button
              v-for="opt in durationOptions"
              :key="opt.value"
              class="picker-opt"
              :data-active="selectedDuration === opt.value"
              @click="selectedDuration = opt.value"
            >
              <span class="picker-opt-num">{{ opt.value }}</span>
              <span class="picker-opt-unit">分钟</span>
            </button>
          </div>
          <button class="focus-start-btn" @click="startFocus">
            <i data-lucide="play"></i>
            <span>开始专注</span>
          </button>
        </div>

        <!-- 控制按钮（运行中/暂停） -->
        <div v-else-if="focusState === 'running' || focusState === 'paused'" class="focus-controls">
          <button v-if="focusState === 'running'" class="focus-ctrl-btn" @click="pauseFocus">
            <i data-lucide="pause"></i>
            <span>暂停</span>
          </button>
          <button v-else class="focus-ctrl-btn focus-ctrl-resume" @click="resumeFocus">
            <i data-lucide="play"></i>
            <span>继续</span>
          </button>
          <button class="focus-ctrl-btn focus-ctrl-complete" @click="completeEarly">
            <i data-lucide="check"></i>
            <span>提前完成</span>
          </button>
        </div>

        <!-- 完成按钮 -->
        <div v-else-if="focusState === 'done'" class="focus-controls">
          <button class="focus-ctrl-btn focus-ctrl-confirm" @click="onConfirmDone">
            <i data-lucide="check-circle-2"></i>
            <span>标记任务完成</span>
          </button>
        </div>
      </main>

      <!-- 底部提示 -->
      <footer class="focus-footer">
        <p v-if="focusState === 'idle'">放下手机，专注当下这一件事</p>
        <p v-else-if="focusState === 'running'">深呼吸，慢慢来</p>
        <p v-else-if="focusState === 'paused'">准备好就继续</p>
        <p v-else-if="focusState === 'done'">很棒，你做到了</p>
      </footer>
    </div>
  </transition>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useHaptics } from '../composables/useHaptics'

const props = defineProps({
  visible: { type: Boolean, default: false },
  taskTitle: { type: String, default: '' },
  defaultDuration: { type: Number, default: 5 }
})
const emit = defineEmits(['close', 'complete'])

const haptics = useHaptics()

const durationOptions = [
  { value: 3, label: '3' },
  { value: 5, label: '5' },
  { value: 10, label: '10' },
  { value: 15, label: '15' }
]

const selectedDuration = ref(props.defaultDuration)
const focusState = ref('idle') // idle | running | paused | done
const remainingSeconds = ref(0)
let timerId = null

const ringCircumference = 2 * Math.PI * 110 // r=110
const totalSeconds = computed(() => selectedDuration.value * 60)

const ringOffset = computed(() => {
  const progress = totalSeconds.value > 0 ? (totalSeconds.value - remainingSeconds.value) / totalSeconds.value : 0
  return ringCircumference * (1 - progress)
})

const formattedTime = computed(() => {
  const m = Math.floor(remainingSeconds.value / 60)
  const s = remainingSeconds.value % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
})

function startFocus() {
  haptics.select()
  remainingSeconds.value = totalSeconds.value
  focusState.value = 'running'
  startTimer()
}

function startTimer() {
  clearTimer()
  timerId = setInterval(() => {
    if (focusState.value !== 'running') return
    remainingSeconds.value--
    if (remainingSeconds.value <= 0) {
      finishFocus()
    } else if (remainingSeconds.value === 60) {
      // 最后1分钟轻震提示
      haptics.light()
    }
  }, 1000)
}

function clearTimer() {
  if (timerId) {
    clearInterval(timerId)
    timerId = null
  }
}

function pauseFocus() {
  haptics.light()
  focusState.value = 'paused'
}

function resumeFocus() {
  haptics.light()
  focusState.value = 'running'
}

function completeEarly() {
  haptics.select()
  finishFocus()
}

function finishFocus() {
  clearTimer()
  focusState.value = 'done'
  remainingSeconds.value = 0
  haptics.success()
}

function onConfirmDone() {
  haptics.success()
  emit('complete')
  resetFocus()
}

function onExit() {
  haptics.light()
  clearTimer()
  resetFocus()
  emit('close')
}

function resetFocus() {
  focusState.value = 'idle'
  remainingSeconds.value = 0
  clearTimer()
}

watch(() => props.visible, (v) => {
  if (!v) {
    clearTimer()
    resetFocus()
  } else {
    selectedDuration.value = props.defaultDuration
    focusState.value = 'idle'
  }
})

onUnmounted(() => {
  clearTimer()
})
</script>

<style scoped>
.focus-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: var(--color-bg);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* 背景光晕 */
.focus-aura {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 120vw;
  height: 120vw;
  border-radius: 50%;
  background: radial-gradient(circle, var(--color-primary-subtle) 0%, transparent 60%);
  pointer-events: none;
  opacity: 0.6;
  transition: opacity 0.6s var(--ease-soft);
}

.focus-aura.aura-running {
  animation: aura-pulse 4s ease-in-out infinite;
}

.focus-aura.aura-done {
  background: radial-gradient(circle, rgba(90, 143, 92, 0.15) 0%, transparent 60%);
  opacity: 0.8;
}

@keyframes aura-pulse {
  0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
  50% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.7; }
}

/* Header */
.focus-header {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-lg) var(--space-xl);
  padding-top: max(var(--space-lg), env(safe-area-inset-top));
}

.focus-close-btn {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-secondary);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  transition: transform 0.2s var(--ease-soft);
}

.focus-close-btn:active {
  transform: scale(0.92);
}

.focus-close-btn i,
.focus-close-btn svg {
  width: 20px;
  height: 20px;
}

.focus-task-info {
  flex: 1;
  text-align: center;
  min-width: 0;
  padding: 0 var(--space-md);
}

.focus-task-label {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  margin-bottom: 2px;
}

.focus-task-title {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.focus-header-spacer {
  width: 40px;
}

/* Main */
.focus-main {
  flex: 1;
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-3xl);
  padding: var(--space-xl);
}

/* 呼吸圆环 */
.focus-ring-wrap {
  position: relative;
  width: 240px;
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.focus-ring-wrap.breathing {
  animation: focus-breath 4s ease-in-out infinite;
}

@keyframes focus-breath {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.04); }
}

.focus-ring-svg {
  position: absolute;
  inset: 0;
  transform: rotate(-90deg);
}

.focus-ring-progress {
  transition: stroke-dashoffset 1s linear;
}

.focus-ring-center {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.focus-time {
  font-size: 48px;
  font-weight: 200;
  color: var(--color-text-primary);
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
  line-height: 1;
}

.focus-state-label {
  font-size: var(--text-sm);
  color: var(--color-text-tertiary);
  font-weight: 500;
}

.focus-done-icon {
  width: 72px;
  height: 72px;
  border-radius: var(--radius-full);
  background: var(--state-success);
  color: var(--color-text-inverse);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: done-pop 0.5s var(--ease-soft);
}

.focus-done-icon i,
.focus-done-icon svg {
  width: 36px;
  height: 36px;
}

@keyframes done-pop {
  0% { transform: scale(0); }
  60% { transform: scale(1.15); }
  100% { transform: scale(1); }
}

/* 时长选择器 */
.focus-duration-picker {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-xl);
}

.picker-label {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  font-weight: 500;
}

.picker-options {
  display: flex;
  gap: var(--space-sm);
  flex-wrap: wrap;
  justify-content: center;
}

.picker-opt {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: var(--space-md) var(--space-lg);
  background: var(--color-bg-secondary);
  border: 2px solid var(--color-border-subtle);
  border-radius: var(--radius-lg);
  transition: all 0.2s var(--ease-soft);
  min-width: 72px;
}

.picker-opt[data-active] {
  border-color: var(--color-primary);
  background: var(--color-primary-subtle);
}

.picker-opt-num {
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--color-text-primary);
  line-height: 1;
}

.picker-opt[data-active] .picker-opt-num {
  color: var(--color-primary);
}

.picker-opt-unit {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
}

.focus-start-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  height: 52px;
  padding: 0 var(--space-3xl);
  background: var(--color-primary);
  color: var(--color-text-inverse);
  border-radius: var(--radius-full);
  font-size: var(--text-base);
  font-weight: 600;
  box-shadow: 0 8px 24px rgba(196, 101, 42, 0.3);
  transition: transform 0.2s var(--ease-soft);
}

.focus-start-btn:active {
  transform: scale(0.97);
}

.focus-start-btn i,
.focus-start-btn svg {
  width: 20px;
  height: 20px;
}

/* 控制按钮 */
.focus-controls {
  display: flex;
  gap: var(--space-md);
}

.focus-ctrl-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  height: 48px;
  padding: 0 var(--space-xl);
  background: var(--color-bg-secondary);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  font-size: var(--text-sm);
  font-weight: 600;
  transition: transform 0.2s var(--ease-soft);
}

.focus-ctrl-btn:active {
  transform: scale(0.97);
}

.focus-ctrl-btn i,
.focus-ctrl-btn svg {
  width: 18px;
  height: 18px;
}

.focus-ctrl-resume {
  background: var(--color-primary);
  color: var(--color-text-inverse);
  border-color: var(--color-primary);
}

.focus-ctrl-complete {
  color: var(--state-success);
  border-color: var(--state-success);
}

.focus-ctrl-confirm {
  background: var(--state-success);
  color: var(--color-text-inverse);
  border-color: var(--state-success);
  padding: 0 var(--space-3xl);
}

/* Footer */
.focus-footer {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: var(--space-xl);
  padding-bottom: max(var(--space-xl), env(safe-area-inset-bottom));
  font-size: var(--text-sm);
  color: var(--color-text-tertiary);
  font-style: italic;
}

/* 过渡动画 */
.focus-fade-enter-active,
.focus-fade-leave-active {
  transition: opacity 0.3s var(--ease-soft);
}

.focus-fade-enter-from,
.focus-fade-leave-to {
  opacity: 0;
}
</style>
