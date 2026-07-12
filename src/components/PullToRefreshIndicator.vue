<template>
  <div
    v-if="refreshing || pullDistance > 0"
    class="pull-refresh-indicator"
    :style="style"
  >
    <div class="indicator-icon" :class="{ 'is-spinning': refreshing }">
      <i :data-lucide="refreshing ? 'loader-2' : (canRefresh ? 'arrow-down-circle' : 'arrow-down')"></i>
    </div>
    <span class="indicator-text">{{ text }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  pullDistance: { type: Number, default: 0 },
  refreshing: { type: Boolean, default: false },
  canRefresh: { type: Boolean, default: false }
})

const style = computed(() => ({
  transform: `translateY(${props.pullDistance}px)`,
  opacity: Math.min(1, props.pullDistance / 40),
  transition: props.refreshing ? 'none' : 'opacity 0.2s ease'
}))

const text = computed(() => {
  if (props.refreshing) return '刷新中...'
  if (props.canRefresh) return '释放刷新'
  if (props.pullDistance > 0) return '下拉刷新'
  return ''
})
</script>

<style scoped>
.pull-refresh-indicator {
  position: absolute;
  top: -44px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  z-index: 5;
  pointer-events: none;
}

.indicator-icon {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary);
}

.indicator-icon i,
.indicator-icon svg {
  width: 22px;
  height: 22px;
}

.indicator-icon.is-spinning i,
.indicator-icon.is-spinning svg {
  animation: spin 0.8s linear infinite;
}

.indicator-text {
  font-size: 11px;
  color: var(--color-text-tertiary);
  font-weight: 500;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
