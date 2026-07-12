/**
 * 触觉反馈 composable
 * 封装 navigator.vibrate，提供分级震动模式
 */
export function useHaptics() {
  const supported = typeof navigator !== 'undefined' && 'vibrate' in navigator

  function vibrate(pattern) {
    if (!supported) return
    try {
      navigator.vibrate(pattern)
    } catch (e) {
      // 静默失败
    }
  }

  // 轻触：10ms 单次轻震
  function light() {
    vibrate(10)
  }

  // 选择：20ms 单次
  function select() {
    vibrate(20)
  }

  // 成功：短-停-短 的双震
  function success() {
    vibrate([15, 40, 25])
  }

  // 警告：长震
  function warning() {
    vibrate(80)
  }

  // 错误：三短震
  function error() {
    vibrate([30, 30, 30, 30, 30])
  }

  // 成就解锁：节奏型
  function achievement() {
    vibrate([20, 60, 20, 60, 40, 80, 60])
  }

  // 中断震动
  function cancel() {
    vibrate(0)
  }

  return {
    supported,
    vibrate,
    light,
    select,
    success,
    warning,
    error,
    achievement,
    cancel
  }
}
