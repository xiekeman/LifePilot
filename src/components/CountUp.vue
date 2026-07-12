<template>
  <span class="count-up">{{ displayValue }}</span>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'

const props = defineProps({
  value: {
    type: Number,
    required: true
  },
  duration: {
    type: Number,
    default: 800
  },
  decimals: {
    type: Number,
    default: 0
  },
  // 是否启用动画（false 则直接显示）
  animate: {
    type: Boolean,
    default: true
  }
})

const displayValue = ref(format(props.value))
let rafId = null

function format(n) {
  return Number(n).toFixed(props.decimals)
}

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4)
}

function animateTo(from, to) {
  if (rafId) cancelAnimationFrame(rafId)
  if (!props.animate || from === to) {
    displayValue.value = format(to)
    return
  }
  const start = performance.now()
  const diff = to - from

  function step(now) {
    const elapsed = now - start
    const progress = Math.min(1, elapsed / props.duration)
    const eased = easeOutQuart(progress)
    const current = from + diff * eased
    displayValue.value = format(current)
    if (progress < 1) {
      rafId = requestAnimationFrame(step)
    } else {
      displayValue.value = format(to)
      rafId = null
    }
  }

  rafId = requestAnimationFrame(step)
}

onMounted(() => {
  if (props.animate) {
    animateTo(0, props.value)
  } else {
    displayValue.value = format(props.value)
  }
})

watch(
  () => props.value,
  (newVal, oldVal) => {
    animateTo(Number(oldVal) || 0, newVal)
  }
)
</script>

<style scoped>
.count-up {
  font-feature-settings: 'tnum';
  font-variant-numeric: tabular-nums;
}
</style>
