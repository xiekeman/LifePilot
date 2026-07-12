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
                if (t.status === 'active') return false; // 仍有未完成任务
              }
            }
          }
        }
      }
    }
    // 有任务且都完成 → true；无任务 → false（不提醒）
    return hasAnyTask;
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
      const currentMinutes = now.getHours() * 60 + now.getMinutes();
      const [rh, rm] = (cfg.reminderTime || '09:00').split(':').map(Number);
      const reminderMinutes = (rh || 9) * 60 + (rm || 0);

      // 未到提醒时间
      if (currentMinutes < reminderMinutes) return;

      const today = todayStr();
      // 今天已提醒过
      if (cfg.lastReminderDate === today) return;

      const allDone = hasTodayCompletedTasks();

      if (!allDone) {
        sendNotification(
          '今日任务提醒 ⏰',
          '你还有未完成的任务，点击查看今日微步骤'
        );
      } else if (cfg.streakAlert) {
        const user = appStore.state.user;
        const streak = user ? user.streak || 0 : 0;
        sendNotification(
          '今日任务已完成 ✅',
          `继续保持！当前连续打卡 ${streak} 天，你正在变得更好`
        );
      }

      cfg.lastReminderDate = today;
      appStore.persist();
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
      sendNotification('LifePilot 测试通知 🔔', '通知功能正常工作！');
    } catch (e) {
      appStore.logError('testNotification', e);
    }
  }

  function startScheduler() {
    if (notifTimer) return;
    notifTimer = setInterval(() => {
      checkAndNotify();
    }, 60000);
    // 启动时立即检查一次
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
    sendNotification,
    checkAndNotify,
    requestPermission,
    testNotification,
    startScheduler,
    stopScheduler
  };
});
