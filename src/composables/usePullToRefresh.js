/**
 * 下拉刷新 composable
 * 支持触摸下拉触发刷新
 */
import { ref } from 'vue'

export function usePullToRefresh(options = {}) {
  const {
    onRefresh,
    threshold = 70,
    maxPull = 100
  } = options

  const pulling = ref(false)
  const pullDistance = ref(0)
  const refreshing = ref(false)
  const canRefresh = ref(false)

  let startY = 0
  let container = null

  function setContainer(el) {
    container = el
    if (!container) return
    container.addEventListener('touchstart', onTouchStart, { passive: true })
    container.addEventListener('touchmove', onTouchMove, { passive: false })
    container.addEventListener('touchend', onTouchEnd, { passive: true })
  }

  function cleanup() {
    if (!container) return
    container.removeEventListener('touchstart', onTouchStart)
    container.removeEventListener('touchmove', onTouchMove)
    container.removeEventListener('touchend', onTouchEnd)
    container = null
  }

  function onTouchStart(e) {
    if (refreshing.value) return
    if (!container || container.scrollTop > 0) return
    startY = e.touches[0].clientY
    pulling.value = true
  }

  function onTouchMove(e) {
    if (!pulling.value || refreshing.value) return
    const currentY = e.touches[0].clientY
    const diff = currentY - startY
    if (diff <= 0) {
      pullDistance.value = 0
      canRefresh.value = false
      return
    }
    // 阻尼效果
    const dampened = Math.min(maxPull, diff * 0.5)
    pullDistance.value = dampened
    canRefresh.value = dampened >= threshold
    if (dampened > 4 && container.scrollTop <= 0) {
      e.preventDefault()
    }
  }

  async function onTouchEnd() {
    if (!pulling.value) return
    pulling.value = false
    if (canRefresh.value && !refreshing.value) {
      refreshing.value = true
      pullDistance.value = threshold * 0.6
      try {
        await onRefresh?.()
      } finally {
        refreshing.value = false
        pullDistance.value = 0
        canRefresh.value = false
      }
    } else {
      pullDistance.value = 0
      canRefresh.value = false
    }
  }

  function getIndicatorStyle() {
    return {
      transform: `translateY(${pullDistance.value}px)`,
      transition: pulling.value ? 'none' : 'transform 0.3s var(--ease-soft)'
    }
  }

  return {
    pulling,
    pullDistance,
    refreshing,
    canRefresh,
    setContainer,
    cleanup,
    getIndicatorStyle
  }
}
