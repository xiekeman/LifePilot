<template>
  <transition name="ach-unlock">
    <div v-if="visible && current" class="ach-overlay" @click="dismiss">
      <!-- 背景光晕 -->
      <div class="ach-bg-glow" :style="{ '--glow-color': rarityInfo.glow }"></div>

      <!-- 粒子效果 -->
      <div class="ach-particles" v-if="showParticles">
        <span
          v-for="i in particleCount"
          :key="i"
          class="ach-particle"
          :style="particleStyle(i)"
        ></span>
      </div>

      <!-- 主卡片 -->
      <div class="ach-card" :class="['rarity-' + current.rarity, { 'is-revealed': revealed }]">
        <!-- 顶部：稀有度标签 -->
        <div class="ach-rarity-banner" :style="{ '--rarity-color': rarityInfo.color }">
          <span class="ach-rarity-text">{{ rarityInfo.label }}成就</span>
        </div>

        <!-- 徽章区 -->
        <div class="ach-badge-wrap">
          <div class="ach-badge-ring" :style="{ '--ring-color': rarityInfo.color, '--ring-glow': rarityInfo.glow }"></div>
          <div class="ach-badge" :style="{ background: rarityInfo.color }">
            <i :data-lucide="current.icon"></i>
          </div>
          <div class="ach-shine" v-if="showShine"></div>
        </div>

        <!-- 文案 -->
        <div class="ach-info">
          <p class="ach-label">成就解锁</p>
          <h2 class="ach-name">{{ current.name }}</h2>
          <p class="ach-desc">{{ current.desc }}</p>
        </div>

        <!-- 积分奖励 -->
        <div class="ach-score-reward" :style="{ '--rarity-color': rarityInfo.color }">
          <i data-lucide="star"></i>
          <span>+{{ rarityInfo.score }} 积分</span>
        </div>

        <!-- 下一个成就提示（队列中还有时） -->
        <div v-if="queue.length > 1" class="ach-queue-hint">
          还有 {{ queue.length - 1 }} 个成就待展示
        </div>

        <!-- 关闭提示 -->
        <p class="ach-tap-hint">点击任意位置继续</p>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, computed, watch, onUnmounted } from 'vue'
import { RARITY } from '../data/achievements'

const props = defineProps({
  visible: { type: Boolean, default: false },
  // 解锁队列（可能一次解锁多个）
  queue: { type: Array, default: () => [] }
})

const emit = defineEmits(['dismiss'])

const current = computed(() => props.queue[0] || null)
const rarityInfo = computed(() => {
  if (!current.value) return RARITY.common
  return RARITY[current.value.rarity] || RARITY.common
})

const revealed = ref(false)
const showParticles = ref(false)
const showShine = ref(false)
const particleCount = 20
let timers = []

function clearTimers() {
  timers.forEach(clearTimeout)
  timers = []
}

function runSequence() {
  clearTimers()
  revealed.value = false
  showParticles.value = false
  showShine.value = false

  timers.push(setTimeout(() => { showParticles.value = true }, 100))
  timers.push(setTimeout(() => { revealed.value = true }, 300))
  timers.push(setTimeout(() => { showShine.value = true }, 800))
}

function dismiss() {
  clearTimers()
  emit('dismiss')
}

function particleStyle(i) {
  const colors = ['#C4652A', '#E08A4A', '#D4A24C', '#7C5BD9', '#5A8F5C']
  const color = colors[i % colors.length]
  const angle = (i / particleCount) * Math.PI * 2
  const distance = 100 + Math.random() * 80
  const x = Math.cos(angle) * distance
  const y = Math.sin(angle) * distance
  const delay = Math.random() * 0.3
  const duration = 1.2 + Math.random() * 0.8
  const size = 4 + Math.random() * 6
  return {
    background: color,
    width: size + 'px',
    height: size + 'px',
    animationDelay: delay + 's',
    animationDuration: duration + 's',
    '--tx': x + 'px',
    '--ty': y + 'px'
  }
}

watch(
  () => props.visible,
  (v) => {
    if (v) runSequence()
  }
)

watch(
  () => props.queue[0],
  (newAch) => {
    if (newAch && props.visible) runSequence()
  }
)

onUnmounted(() => clearTimers())
</script>

<style scoped>
.ach-overlay {
  position: fixed;
  inset: 0;
  z-index: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  padding: var(--space-xl);
}

/* === 背景光晕 === */
.ach-bg-glow {
  position: absolute;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--glow-color, rgba(196, 101, 42, 0.4)) 0%, transparent 70%);
  animation: glow-pulse 2s ease-in-out infinite;
  pointer-events: none;
}

@keyframes glow-pulse {
  0%, 100% { transform: scale(1); opacity: 0.6; }
  50% { transform: scale(1.2); opacity: 1; }
}

/* === 粒子 === */
.ach-particles {
  position: absolute;
  top: 50%;
  left: 50%;
  pointer-events: none;
}

.ach-particle {
  position: absolute;
  border-radius: 50%;
  animation: particle-burst var(--duration, 1.5s) ease-out forwards;
  animation-delay: var(--delay, 0s);
}

@keyframes particle-burst {
  0% {
    transform: translate(-50%, -50%) scale(0);
    opacity: 1;
  }
  50% {
    opacity: 1;
  }
  100% {
    transform: translate(calc(-50% + var(--tx, 0)), calc(-50% + var(--ty, 0))) scale(0.3);
    opacity: 0;
  }
}

/* === 主卡片 === */
.ach-card {
  position: relative;
  width: 100%;
  max-width: 320px;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-xl);
  padding: var(--space-2xl) var(--space-xl) var(--space-lg);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-md);
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.3);
  opacity: 0;
  transform: scale(0.8) translateY(20px);
  transition: opacity 0.4s var(--ease-soft),
    transform 0.4s var(--ease-soft);
  overflow: hidden;
}

.ach-card.is-revealed {
  opacity: 1;
  transform: scale(1) translateY(0);
}

/* 稀有度边框光效 */
.ach-card.rarity-rare {
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.3), 0 0 0 2px var(--rarity-color, var(--color-primary));
}
.ach-card.rarity-epic {
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.3), 0 0 0 2px #7C5BD9, 0 0 32px rgba(124, 91, 217, 0.3);
}
.ach-card.rarity-legendary {
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.3), 0 0 0 2px #D4A24C, 0 0 40px rgba(212, 162, 76, 0.4);
}

/* === 稀有度横幅 === */
.ach-rarity-banner {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 28px;
  background: var(--rarity-color, var(--color-primary));
  display: flex;
  align-items: center;
  justify-content: center;
}

.ach-rarity-text {
  font-size: 11px;
  font-weight: 700;
  color: var(--color-text-inverse);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* === 徽章 === */
.ach-badge-wrap {
  position: relative;
  width: 88px;
  height: 88px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: var(--space-md);
}

.ach-badge-ring {
  position: absolute;
  inset: -8px;
  border-radius: 50%;
  border: 2px solid var(--ring-color, var(--color-primary));
  opacity: 0.3;
  animation: ring-expand 2s ease-out infinite;
}

@keyframes ring-expand {
  0% { transform: scale(0.9); opacity: 0.6; }
  100% { transform: scale(1.3); opacity: 0; }
}

.ach-badge {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-inverse);
  box-shadow: 0 8px 24px var(--ring-glow, rgba(196, 101, 42, 0.4));
  animation: badge-pop 0.6s var(--ease-soft);
}

.ach-badge i,
.ach-badge svg {
  width: 36px;
  height: 36px;
}

@keyframes badge-pop {
  0% { transform: scale(0); }
  60% { transform: scale(1.15); }
  100% { transform: scale(1); }
}

/* 闪光扫过 */
.ach-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 50%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
  animation: shine-sweep 1.5s ease-in-out;
}

@keyframes shine-sweep {
  to { left: 200%; }
}

/* === 文案 === */
.ach-info {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ach-label {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.ach-name {
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--color-text-primary);
  letter-spacing: -0.02em;
  font-family: var(--font-family-display);
}

.ach-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.5;
}

/* === 积分奖励 === */
.ach-score-reward {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px var(--space-md);
  background: var(--rarity-color, var(--color-primary));
  color: var(--color-text-inverse);
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: 700;
  box-shadow: 0 4px 12px var(--ring-glow, rgba(196, 101, 42, 0.3));
  animation: score-bounce 0.5s 0.8s var(--ease-soft) backwards;
}

.ach-score-reward i,
.ach-score-reward svg {
  width: 14px;
  height: 14px;
}

@keyframes score-bounce {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.5);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* === 队列提示 === */
.ach-queue-hint {
  font-size: 11px;
  color: var(--color-text-tertiary);
  padding: 2px var(--space-sm);
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-full);
}

/* === 点击提示 === */
.ach-tap-hint {
  font-size: 11px;
  color: var(--color-text-tertiary);
  opacity: 0.6;
  margin-top: var(--space-xs);
  animation: tap-blink 1.5s ease-in-out infinite;
}

@keyframes tap-blink {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 0.8; }
}

/* === 过渡 === */
.ach-unlock-enter-active {
  transition: opacity 0.3s var(--ease-soft);
}
.ach-unlock-leave-active {
  transition: opacity 0.3s var(--ease-soft);
}
.ach-unlock-enter-from,
.ach-unlock-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .ach-card,
  .ach-badge,
  .ach-badge-ring,
  .ach-particle,
  .ach-shine,
  .ach-bg-glow,
  .ach-score-reward {
    animation: none !important;
    transition: none !important;
  }
  .ach-card {
    opacity: 1;
    transform: none;
  }
  .ach-particles {
    display: none;
  }
}
</style>
