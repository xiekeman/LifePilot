<template>
  <transition name="celebrate">
    <div v-if="visible" class="celebration-effect" @click="dismiss">
      <!-- 对勾绘制动画 -->
      <div class="check-animation" :class="{ 'is-drawn': drawCheck }">
        <svg viewBox="0 0 80 80" class="check-svg">
          <circle
            cx="40" cy="40" r="36"
            class="check-circle"
            :class="{ 'is-filled': drawCheck }"
          />
          <path
            d="M24 42 L36 54 L56 30"
            class="check-mark"
            :class="{ 'is-drawn': drawCheck }"
          />
        </svg>
      </div>

      <!-- Combo 文字 -->
      <div v-if="comboText" class="combo-text" :class="{ 'is-show': showCombo }">
        <span class="combo-main">{{ comboText }}</span>
        <span v-if="comboSub" class="combo-sub">{{ comboSub }}</span>
      </div>

      <!-- 粒子撒花 -->
      <div class="confetti-container" v-if="showConfetti">
        <span
          v-for="i in confettiCount"
          :key="i"
          class="confetti"
          :style="confettiStyle(i)"
        ></span>
      </div>

      <!-- 提示文字 -->
      <p v-if="hintText" class="celebrate-hint">{{ hintText }}</p>
    </div>
  </transition>
</template>

<script setup>
import { ref, watch, onUnmounted } from 'vue'

const props = defineProps({
  visible: { type: Boolean, default: false },
  // combo 文字，如 "第 3 天！"
  comboText: { type: String, default: '' },
  // 副标题，如 "连续打卡"
  comboSub: { type: String, default: '' },
  // 底部提示
  hintText: { type: String, default: '' },
  // 是否显示粒子
  showConfetti: { type: Boolean, default: true },
  // 粒子数量
  confettiCount: { type: Number, default: 24 },
  // 自动关闭时长
  duration: { type: Number, default: 2200 }
})

const emit = defineEmits(['dismiss'])

const drawCheck = ref(false)
const showCombo = ref(false)
let timers = []

function clearTimers() {
  timers.forEach(clearTimeout)
  timers = []
}

function runSequence() {
  clearTimers()
  drawCheck.value = false
  showCombo.value = false
  // 100ms 后开始绘制对勾
  timers.push(setTimeout(() => { drawCheck.value = true }, 100))
  // 500ms 后显示 combo
  timers.push(setTimeout(() => { showCombo.value = true }, 500))
  // duration 后自动关闭
  timers.push(setTimeout(() => { dismiss() }, props.duration))
}

function dismiss() {
  clearTimers()
  emit('dismiss')
}

function confettiStyle(i) {
  const colors = ['#C4652A', '#E08A4A', '#5A8F5C', '#5A7FB5', '#D4A24C', '#B55C3A']
  const color = colors[i % colors.length]
  const left = Math.random() * 100
  const delay = Math.random() * 0.3
  const duration = 1.6 + Math.random() * 1.2
  const size = 6 + Math.random() * 6
  const rotate = Math.random() * 360
  const horizontalShift = (Math.random() - 0.5) * 200
  return {
    left: left + '%',
    width: size + 'px',
    height: size * 0.6 + 'px',
    background: color,
    animationDelay: delay + 's',
    animationDuration: duration + 's',
    '--rotate-start': rotate + 'deg',
    '--horizontal-shift': horizontalShift + 'px'
  }
}

watch(
  () => props.visible,
  (v) => {
    if (v) runSequence()
  }
)

onUnmounted(() => clearTimers())
</script>

<style scoped>
.celebration-effect {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 500;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  pointer-events: auto;
  padding: var(--space-xl);
}

/* === 对勾动画 === */
.check-animation {
  width: 100px;
  height: 100px;
  position: relative;
  z-index: 2;
}

.check-svg {
  width: 100%;
  height: 100%;
}

.check-circle {
  fill: none;
  stroke: #fff;
  stroke-width: 3;
  stroke-linecap: round;
  stroke-dasharray: 226;
  stroke-dashoffset: 226;
  transition: stroke-dashoffset 0.5s var(--ease-soft);
}

.check-circle.is-filled {
  stroke-dashoffset: 0;
}

.check-mark {
  fill: none;
  stroke: #fff;
  stroke-width: 5;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 60;
  stroke-dashoffset: 60;
  transition: stroke-dashoffset 0.4s 0.35s var(--ease-soft);
}

.check-mark.is-drawn {
  stroke-dashoffset: 0;
}

/* === Combo 文字 === */
.combo-text {
  margin-top: var(--space-lg);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  opacity: 0;
  transform: scale(0.5) translateY(10px);
  transition: opacity 0.3s var(--ease-soft),
    transform 0.4s var(--ease-soft);
  z-index: 2;
}

.combo-text.is-show {
  opacity: 1;
  transform: scale(1) translateY(0);
}

.combo-main {
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  letter-spacing: -0.02em;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  font-family: var(--font-family-display);
}

.combo-sub {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 500;
}

/* === 提示文字 === */
.celebrate-hint {
  margin-top: var(--space-md);
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
  text-align: center;
  z-index: 2;
}

/* === 粒子撒花 === */
.confetti-container {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 1;
}

.confetti {
  position: absolute;
  top: 45%;
  border-radius: 2px;
  animation: confetti-fall var(--duration, 2s) ease-out forwards;
  animation-delay: var(--delay, 0s);
}

@keyframes confetti-fall {
  0% {
    transform: translate(0, 0) rotate(var(--rotate-start, 0deg));
    opacity: 1;
  }
  100% {
    transform: translate(var(--horizontal-shift, 0), 80vh) rotate(calc(var(--rotate-start, 0deg) + 720deg));
    opacity: 0;
  }
}

/* === 过渡 === */
.celebrate-enter-active {
  transition: opacity 0.2s var(--ease-soft);
}
.celebrate-leave-active {
  transition: opacity 0.3s var(--ease-soft);
}
.celebrate-enter-from,
.celebrate-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .check-circle,
  .check-mark,
  .confetti {
    transition: none !important;
    animation: none !important;
  }
  .check-circle {
    stroke-dashoffset: 0;
  }
  .check-mark {
    stroke-dashoffset: 0;
  }
  .combo-text {
    opacity: 1;
    transform: none;
  }
  .confetti {
    display: none;
  }
}
</style>
