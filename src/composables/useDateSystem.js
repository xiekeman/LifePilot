import { useAppStore } from '../stores/app';
import { todayStr, yesterdayStr, daysBetween } from '../utils/date';

export function useDateSystem() {
  const appStore = useAppStore();

  /**
   * 跨日推进：遍历所有非归档计划，根据 startDate 计算今天是第几天
   * 自动解锁对应日期的任务（dayOffset <= todayOffset 的非 done 任务设为 active）
   */
  function advanceAllPlans() {
    const plans = appStore.state.plans || [];
    let changed = false;
    const today = todayStr();

    for (const plan of plans) {
      if (plan.archived) continue;

      // 数据修复：补全缺失的 meta.startDate
      if (!plan.meta) plan.meta = {};
      if (!plan.meta.startDate) {
        // 兜底：用 plan.startDate 或今天
        plan.meta.startDate = plan.startDate || today;
        changed = true;
      }

      // 数据修复：补全缺失的 dayOffset（按出现顺序编号）
      let needsDayOffsetRepair = false;
      let globalIdx = 0;
      for (const phase of plan.phases || []) {
        for (const ms of phase.milestones || []) {
          for (const t of ms.subTasks || []) {
            if (typeof t.dayOffset !== 'number' || t.dayOffset < 1) {
              needsDayOffsetRepair = true;
              break;
            }
            globalIdx++;
          }
          if (needsDayOffsetRepair) break;
        }
        if (needsDayOffsetRepair) break;
      }
      if (needsDayOffsetRepair) {
        let autoIdx = 0;
        for (const phase of plan.phases || []) {
          for (const ms of phase.milestones || []) {
            for (const t of ms.subTasks || []) {
              autoIdx++;
              if (typeof t.dayOffset !== 'number' || t.dayOffset < 1) {
                t.dayOffset = autoIdx;
              }
            }
          }
        }
        changed = true;
      }

      const daysSinceStart = daysBetween(plan.meta.startDate, today);
      if (daysSinceStart < 0) continue; // 未来才开始

      const todayOffset = daysSinceStart + 1; // 第1天 = 开始当天
      const totalDays = plan.meta.duration || 30;
      const clampedOffset = Math.min(todayOffset, totalDays);

      // 更新 currentWeek
      const newWeek = Math.floor(daysSinceStart / 7) + 1;
      const totalWeeks = plan.totalWeeks || newWeek;
      plan.currentWeek = Math.min(newWeek, totalWeeks);

      // 基于日期解锁任务
      unlockTasksByDate(plan, clampedOffset);

      // 更新进度
      updatePlanProgress(plan);

      changed = true;
    }

    if (changed) {
      appStore.persist();
    }
    return changed;
  }

  /**
   * 根据 dayOffset 解锁任务
   * - dayOffset <= targetDayOffset 且非 done → active
   * - dayOffset > targetDayOffset 且非 done → locked
   * - 里程碑状态：有 active → active，全 done → done，否则 locked
   */
  function unlockTasksByDate(plan, targetDayOffset) {
    if (!plan || !plan.phases) return;
    let foundActiveMilestone = false;

    for (const phase of plan.phases) {
      if (!phase.milestones) continue;
      for (const ms of phase.milestones) {
        if (!ms.subTasks || ms.subTasks.length === 0) continue;

        let hasActive = false;
        let allDone = true;

        for (const t of ms.subTasks) {
          if (t.status === 'done') continue;
          if (t.dayOffset <= targetDayOffset) {
            t.status = 'active';
            hasActive = true;
            allDone = false;
          } else {
            t.status = 'locked';
            allDone = false;
          }
        }

        if (hasActive) {
          ms.status = 'active';
          foundActiveMilestone = true;
        } else if (allDone) {
          ms.status = 'done';
        } else {
          ms.status = 'locked';
        }
      }
    }

    // 全部完成 → 自动归档
    if (!foundActiveMilestone) {
      const hasAnyTask = plan.phases.some(p => p.milestones?.some(ms => ms.subTasks?.length > 0));
      const allDone = plan.phases.every(p => p.milestones?.every(ms => ms.subTasks?.every(t => t.status === 'done')));
      if (hasAnyTask && allDone) {
        plan.archived = true;
        plan.completedAt = Date.now();
      }
    }

    // 更新 todayTaskTitle
    const firstActive = findFirstActiveTask(plan);
    plan.todayTaskTitle = firstActive ? firstActive.title : '今日已完成';
  }

  /**
   * 检查 streak 是否需要重置
   */
  function checkStreakReset() {
    const user = appStore.state.user;
    if (!user || !user.lastCheckInDate) return false;

    const today = todayStr();
    const yesterday = yesterdayStr();

    if (user.lastCheckInDate !== today && user.lastCheckInDate !== yesterday) {
      user.streak = 0;
      appStore.persist();
      return true;
    }
    return false;
  }

  /**
   * 完成任务时更新 streak
   */
  function updateStreakOnComplete() {
    const user = appStore.state.user;
    if (!user) return;

    const today = todayStr();
    if (user.lastCheckInDate === today) return;

    if (user.lastCheckInDate === yesterdayStr()) {
      user.streak = (user.streak || 0) + 1;
    } else {
      user.streak = 1;
    }
    user.totalCheckIns = (user.totalCheckIns || 0) + 1;
    user.lastCheckInDate = today;
    appStore.persist();
  }

  /**
   * 更新计划进度（doneTasks / totalTasks * 100）
   */
  function updatePlanProgress(plan) {
    if (!plan || !plan.phases) return;
    let totalTasks = 0;
    let doneTasks = 0;
    for (const phase of plan.phases) {
      for (const ms of phase.milestones || []) {
        for (const t of ms.subTasks || []) {
          totalTasks++;
          if (t.status === 'done') doneTasks++;
        }
      }
    }
    plan.progressPercent = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;
  }

  /**
   * 获取今天该做的所有任务
   */
  function getTodayTasks(plan) {
    if (!plan || !plan.meta || !plan.meta.startDate) return [];
    const todayOffset = Math.max(1, daysBetween(plan.meta.startDate, todayStr()) + 1);
    const tasks = [];
    for (const phase of plan.phases || []) {
      for (const ms of phase.milestones || []) {
        for (const t of ms.subTasks || []) {
          if (t.dayOffset === todayOffset) {
            tasks.push({ ...t, milestoneTitle: ms.title });
          }
        }
      }
    }
    return tasks;
  }

  /**
   * 获取今天对应的 dayOffset
   */
  function getTodayOffset(plan) {
    if (!plan || !plan.meta || !plan.meta.startDate) return 1;
    return Math.max(1, daysBetween(plan.meta.startDate, todayStr()) + 1);
  }

  function findFirstActiveTask(plan) {
    for (const phase of plan.phases || []) {
      for (const ms of phase.milestones || []) {
        for (const t of ms.subTasks || []) {
          if (t.status === 'active') return t;
        }
      }
    }
    return null;
  }

  return {
    advanceAllPlans,
    checkStreakReset,
    updateStreakOnComplete,
    updatePlanProgress,
    unlockTasksByDate,
    getTodayTasks,
    getTodayOffset
  };
}
