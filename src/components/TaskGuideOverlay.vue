<template>
  <transition name="guide-fade">
    <div v-if="visible" class="guide-overlay" @click.stop>
      <!-- 遮罩层 -->
      <div class="guide-mask"></div>

      <!-- 高亮区域（虚线框模拟） -->
      <div
        class="guide-spotlight"
        :style="spotlightStyle"
      ></div>

      <!-- 引导卡片 -->
      <div class="guide-card" :style="cardStyle">
        <div class="guide-card-header">
          <span class="guide-step-num">{{ currentStep + 1 }}/{{ steps.length }}</span>
          <button class="guide-skip-btn" @click="skip">跳过</button>
        </div>
        <div class="guide-icon-wrap">
          <i :data-lucide="currentStepData.icon"></i>
        </div>
        <h3 class="guide-title">{{ currentStepData.title }}</h3>
        <p class="guide-desc">{{ currentStepData.desc }}</p>
        <div class="guide-dots">
          <span
            v-for="(s, i) in steps"
            :key="i"
            class="guide-dot"
            :data-active="i === currentStep"
          ></span>
        </div>
        <div class="guide-actions">
          <button v-if="currentStep > 0" class="guide-prev-btn" @click="prev">上一步</button>
          <button class="guide-next-btn" @click="next">
            {{ currentStep === steps.length - 1 ? '开始体验' : '下一步' }}
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick, watch } from 'vue'

const props = defineProps({
  visible: { type: Boolean, default: false }
})
const emit = defineEmits(['finish', 'skip'])

const steps = [
  {
    selector: '.step-checkbox',
    icon: 'check-circle-2',
    title: '点击打卡',
    desc: '点击左侧圆圈即可标记任务完成，完成后会触发庆祝动画和打卡记录。',
    position: 'bottom'
  },
  {
    selector: '.step-focus-btn',
    icon: 'timer',
    title: '专注模式',
    desc: '点击「专注」按钮进入全屏计时器，帮助你集中注意力完成任务。',
    position: 'bottom'
  },
  {
    selector: '.today-progress-bar-wrap',
    icon: 'trending-up',
    title: '实时进度',
    desc: '今日进度条会随你完成任务实时跳动，让你直观看到进展。',
    position: 'bottom'
  },
  {
    selector: '.plan-switcher, .task-switcher',
    icon: 'layers',
    title: '切换计划',
    desc: '如果有多个计划，可以在这里快速切换今日要执行的任务。',
    position: 'bottom'
  }
]

const currentStep = ref(0)
const targetRect = ref(null)

const currentStepData = computed(() => steps[currentStep.value])

const spotlightStyle = computed(() => {
  if (!targetRect.value) return { display: 'none' }
  const r = targetRect.value
  const pad = 8
  return {
    left: (r.left - pad) + 'px',
    top: (r.top - pad) + 'px',
    width: (r.width + pad * 2) + 'px',
    height: (r.height + pad * 2) + 'px'
  }
})

const cardStyle = computed(() => {
  if (!targetRect.value) return {}
  const r = targetRect.value
  const cardWidth = 280
  const viewportW = window.innerWidth
  const isBottom = currentStepData.value.position === 'bottom'
  let left
  // 居中对齐到目标
  left = r.left + r.width / 2 - cardWidth / 2
  // 边界保护
  if (left < 16) left = 16
  if (left + cardWidth > viewportW - 16) left = viewportW - cardWidth - 16
  const top = isBottom ? (r.bottom + 16) : (r.top - 180)
  return {
    left: left + 'px',
    top: Math.max(80, top) + 'px',
    width: cardWidth + 'px'
  }
})

async function updateTargetRect() {
  await nextTick()
  const sel = currentStepData.value.selector
  if (!sel) {
    targetRect.value = null
    return
  }
  // selector 可能是逗号分隔的多个选择器
  const sels = sel.split(',').map(s => s.trim())
  let el = null
  for (const s of sels) {
    el = document.querySelector(s)
    if (el) break
  }
  if (el) {
    targetRect.value = el.getBoundingClientRect()
  } else {
    targetRect.value = null
  }
}

function next() {
  if (currentStep.value < steps.length - 1) {
    currentStep.value++
    updateTargetRect()
  } else {
    emit('finish')
  }
}

function prev() {
  if (currentStep.value > 0) {
    currentStep.value--
    updateTargetRect()
  }
}

function skip() {
  emit('skip')
}

let resizeHandler = null

watch(
  () => props.visible,
  async (v) => {
    if (v) {
      currentStep.value = 0
      await nextTick()
      await new Promise(r => setTimeout(r, 100))
      await updateTargetRect()
    }
  },
  { immediate: true }
)

onMounted(() => {
  resizeHandler = () => updateTargetRect()
  window.addEventListener('resize', resizeHandler)
  window.addEventListener('scroll', resizeHandler, true)
})

onUnmounted(() => {
  if (resizeHandler) {
    window.removeEventListener('resize', resizeHandler)
    window.removeEventListener('scroll', resizeHandler, true)
  }
})
</script>

<style scoped>
.guide-overlay {
  position: fixed;
  inset: 0;
  z-index: 500;
  pointer-events: auto;
}

.guide-mask {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(2px);
}

.guide-spotlight {
  position: absolute;
  border-radius: var(--radius-md);
  box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.55);
  border: 2px dashed rgba(196, 101, 42, 0.8);
  pointer-events: none;
  transition: all 0.35s cubic-bezier(.2,.8,.2,1);
  z-index: 1;
}

.guide-card {
  position: absolute;
  background: var(--color-bg-secondary, #fff);
  border-radius: var(--radius-lg, 16px);
  padding: 20px;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.2);
  z-index: 2;
  transition: all 0.35s cubic-bezier(.2,.8,.2,1);
}

.guide-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.guide-step-num {
  font-size: 12px;
  color: var(--color-text-tertiary, #999);
  font-weight: 600;
  letter-spacing: 0.5px;
}

.guide-skip-btn {
  font-size: 12px;
  color: var(--color-text-tertiary, #999);
  padding: 4px 8px;
  border-radius: 6px;
  transition: color 0.2s, background 0.2s;
}

.guide-skip-btn:hover {
  color: var(--color-text-primary, #333);
  background: var(--color-bg-tertiary, #f5f5f5);
}

.guide-icon-wrap {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: var(--color-primary-100, #fce4d4);
  color: var(--color-primary, #c4652a);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
}

.guide-icon-wrap i,
.guide-icon-wrap svg {
  width: 24px;
  height: 24px;
}

.guide-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text-primary, #333);
  margin: 0 0 6px;
  line-height: 1.3;
}

.guide-desc {
  font-size: 13px;
  color: var(--color-text-secondary, #666);
  line-height: 1.6;
  margin: 0 0 16px;
}

.guide-dots {
  display: flex;
  gap: 6px;
  margin-bottom: 16px;
}

.guide-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-border, #e0e0e0);
  transition: all 0.2s;
}

.guide-dot[data-active="true"] {
  background: var(--color-primary, #c4652a);
  width: 18px;
  border-radius: 3px;
}

.guide-actions {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}

.guide-prev-btn {
  padding: 8px 14px;
  font-size: 13px;
  color: var(--color-text-secondary, #666);
  background: var(--color-bg-tertiary, #f5f5f5);
  border-radius: 8px;
  font-weight: 600;
  transition: background 0.2s;
}

.guide-prev-btn:hover {
  background: var(--color-border-subtle, #e8e8e8);
}

.guide-next-btn {
  padding: 8px 16px;
  font-size: 13px;
  color: #fff;
  background: var(--color-primary, #c4652a);
  border-radius: 8px;
  font-weight: 600;
  transition: transform 0.15s, box-shadow 0.2s;
  box-shadow: 0 2px 8px rgba(196, 101, 42, 0.3);
}

.guide-next-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(196, 101, 42, 0.4);
}

.guide-next-btn:active {
  transform: translateY(0);
}

.guide-fade-enter-active {
  transition: opacity 0.3s var(--ease-soft, ease);
}
.guide-fade-leave-active {
  transition: opacity 0.2s ease;
}
.guide-fade-enter-from,
.guide-fade-leave-to {
  opacity: 0;
}
</style>
