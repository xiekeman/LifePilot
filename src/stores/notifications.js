import { defineStore } from 'pinia';
import { useAppStore } from './app';
import { todayStr } from '../utils/date';

export const useNotificationsStore = defineStore('notifications', () => {
  const appStore = useAppStore();
  let notifTimer = null;

  function hasTodayCompletedTasks() {
    const plans = appStore.state.plans || [];
    let hasAnyTask = false;
    for (const plan of plans) {
      if (plan.archived) continue;
      for (const phase of plan.phases || []) {
        for (const ms of phase.milestones || []) {
          if (ms.status === 'active') {
            for (const t of ms.subTasks || []) {
              if (t.status === 'active' || t.status === 'locked') {
                hasAnyTask = true;
                if (t.status === 'active') return false;
              }
            }
          }
        }
      }
    }
    return hasAnyTask;
  }

  /**
   * 智能提醒：分析历史打卡时间，返回用户最常完成任务的时段
   * @returns {number|null} 小时数（0-23），null 表示数据不足
   */
  function getGoldenHour() {
    const plans = appStore.state.plans || [];
    const hourCounts = new Array(24).fill(0);
    let totalSamples = 0;

    for (const plan of plans) {
      for (const phase of plan.phases || []) {
        for (const ms of phase.milestones || []) {
          for (const t of ms.subTasks || []) {
            if (t.status === 'done' && t.completedAt) {
              const hour = new Date(t.completedAt).getHours();
              hourCounts[hour]++;
              totalSamples++;
            }
          }
        }
      }
    }

    // 至少需要 3 个样本才能判断
    if (totalSamples < 3) return null;

    // 找到完成次数最多的小时
    let maxHour = 9;
    let maxCount = 0;
    for (let h = 6; h <= 23; h++) {
      if (hourCounts[h] > maxCount) {
        maxCount = hourCounts[h];
        maxHour = h;
      }
    }
    return maxHour;
  }

  /**
   * 获取智能提醒时间（小时）
   * 优先使用历史黄金时段，否则用用户设置的固定时间
   */
  function getSmartReminderHour() {
    const cfg = appStore.state.notifications;
    if (cfg?.smartReminderEnabled === false) {
      // 用户关闭了智能提醒，使用固定时间
      const [rh] = (cfg?.reminderTime || '09:00').split(':').map(Number);
      return rh || 9;
    }
    const golden = getGoldenHour();
    return golden !== null ? golden : 9;
  }

  function sendNotification(title, body) {
    try {
      if (typeof Notification === 'undefined') return;
      if (Notification.permission !== 'granted') return;
      const n = new Notification(title, {
        body,
        icon: '/icon.svg',
        badge: '/icon.svg',
        tag: 'lifepilot-reminder'
      });
      n.onclick = () => {
        window.focus();
        n.close();
      };
    } catch (e) {
      appStore.logError('notification', e);
    }
  }

  function checkAndNotify() {
    try {
      const cfg = appStore.state.notifications;
      if (!cfg || !cfg.enabled) return;
      if (cfg.permission !== 'granted') return;

      const now = new Date();
      const currentHour = now.getHours();
      const currentMinutes = now.getHours() * 60 + now.getMinutes();
      const today = todayStr();

      // 记录已发送的提醒类型（用 lastReminderDate 的格式区分）
      // 格式：'2026-07-12|golden' 或 '2026-07-12|fallback'
      const lastRecord = cfg.lastReminderDate || '';
      const [lastDate, lastType] = lastRecord.split('|');
      const todayStrValue = today;

      const allDone = hasTodayCompletedTasks();
      const goldenHour = getSmartReminderHour();

      // 黄金时段提醒：到达黄金小时且今天还没发过 golden 提醒
      if (currentHour >= goldenHour && lastType !== 'golden' && lastDate !== todayStrValue) {
        if (!allDone) {
          const goldenLabel = getGoldenHour() !== null ? '这是你常打卡的时段' : '';
          sendNotification(
            '今日任务提醒 ⏰',
            goldenLabel ? `你还有未完成的任务。${goldenLabel}，趁现在完成吧！` : '你还有未完成的任务，点击查看今日微步骤'
          );
        } else if (cfg.streakAlert) {
          const streak = appStore.state.user?.streak || 0;
          sendNotification(
            '今日任务已完成 ✅',
            `继续保持！当前连续打卡 ${streak} 天，你正在变得更好`
          );
        }
        cfg.lastReminderDate = `${todayStrValue}|golden`;
        appStore.persist();
        return;
      }

      // 兜底提醒：晚上 21:00 如果还没完成且没发过 fallback
      const fallbackHour = 21;
      if (currentHour >= fallbackHour && lastType !== 'fallback' && !allDone) {
        // 如果已经发过 golden 但没发 fallback
        const sentGoldenToday = lastDate === todayStrValue && lastType === 'golden';
        if (!sentGoldenToday || lastType !== 'fallback') {
          sendNotification(
            '今日任务还没完成 🌙',
            '今天还剩一点任务，现在完成还能延续打卡 streak！'
          );
          cfg.lastReminderDate = `${todayStrValue}|fallback`;
          appStore.persist();
        }
      }
    } catch (e) {
      appStore.logError('checkAndNotify', e);
    }
  }

  async function requestPermission() {
    try {
      if (typeof Notification === 'undefined') {
        appStore.state.notifications.permission = 'denied';
        return 'denied';
      }
      const result = await Notification.requestPermission();
      appStore.state.notifications.permission = result;
      appStore.persist();
      return result;
    } catch (e) {
      appStore.logError('requestPermission', e);
      return 'denied';
    }
  }

  function testNotification() {
    try {
      if (typeof Notification === 'undefined') {
        appStore.toast('当前浏览器不支持通知', 'error');
        return;
      }
      if (Notification.permission !== 'granted') {
        appStore.toast('请先授予通知权限', 'info');
        return;
      }
      const goldenHour = getSmartReminderHour();
      const golden = getGoldenHour();
      let body = '通知功能正常工作！';
      if (golden !== null) {
        body = `通知功能正常！你的黄金打卡时段是 ${golden}:00 左右`;
      }
      sendNotification('LifePilot 测试通知 🔔', body);
    } catch (e) {
      appStore.logError('testNotification', e);
    }
  }

  function startScheduler() {
    if (notifTimer) return;
    notifTimer = setInterval(() => {
      checkAndNotify();
    }, 60000);
    checkAndNotify();
  }

  function stopScheduler() {
    if (notifTimer) {
      clearInterval(notifTimer);
      notifTimer = null;
    }
  }

  return {
    hasTodayCompletedTasks,
    getGoldenHour,
    getSmartReminderHour,
    sendNotification,
    checkAndNotify,
    requestPermission,
    testNotification,
    startScheduler,
    stopScheduler
  };
});
