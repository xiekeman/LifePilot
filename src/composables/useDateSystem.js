import { useAppStore } from '../stores/app';
import { todayStr, yesterdayStr, daysBetween } from '../utils/date';

export function useDateSystem() {
  const appStore = useAppStore();

  /**
   * 跨日推进：遍历所有非归档计划，根据 startDate 和当前日期计算 currentWeek
   * 如果跨日则推进，并连带推进里程碑
   */
  function advanceAllPlans() {
    const plans = appStore.state.plans || [];
    let changed = false;
    const today = todayStr();

    for (const plan of plans) {
      if (plan.archived) continue;
      if (!plan.meta || !plan.meta.startDate) continue;

      const daysSinceStart = daysBetween(plan.meta.startDate, today);
      if (daysSinceStart < 0) continue; // 未来才开始

      const newWeek = Math.floor(daysSinceStart / 7) + 1;
      const totalWeeks = plan.totalWeeks || newWeek;
      const clampedWeek = Math.min(newWeek, totalWeeks);

      if (clampedWeek !== plan.currentWeek) {
        plan.currentWeek = clampedWeek;
        plan.meta.lastAdvancedDate = today;
        changed = true;
        // 跨日推进时检查里程碑是否需要推进
        advanceMilestoneIfNeeded(plan);
      }
    }

    if (changed) {
      appStore.persist();
    }
    return changed;
  }

  /**
   * 检查 streak 是否需要重置
   * 如果 lastCheckInDate 既不是今天也不是昨天，重置 streak=0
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
   * 如果 lastCheckInDate != today：
   *   - 若 lastCheckInDate == yesterday → streak + 1（延续连续）
   *   - 否则 → streak = 1（断链重启）
   *   - totalCheckIns++，lastCheckInDate = today
   */
  function updateStreakOnComplete() {
    const user = appStore.state.user;
    if (!user) return;

    const today = todayStr();
    if (user.lastCheckInDate === today) return; // 今日已打卡

    if (user.lastCheckInDate === yesterdayStr()) {
      user.streak = (user.streak || 0) + 1;
    } else {
      user.streak = 1; // 断链或首次
    }
    user.totalCheckIns = (user.totalCheckIns || 0) + 1;
    user.lastCheckInDate = today;
    appStore.persist();
  }

  /**
   * 检查里程碑是否需要推进到下一个
   * 如果当前 active 里程碑所有子任务已完成，则推进到下一个里程碑
   * - 当前里程碑标记为 done
   * - 下一个里程碑标记为 active，并解锁其第一个子任务
   * - 若无下一个里程碑，标记计划为已完成（archived）
   */
  function advanceMilestoneIfNeeded(plan) {
    if (!plan || !plan.phases || !plan.phases.length) return false;

    for (let pi = 0; pi < plan.phases.length; pi++) {
      const phase = plan.phases[pi];
      if (!phase.milestones || !phase.milestones.length) continue;

      for (let mi = 0; mi < phase.milestones.length; mi++) {
        const ms = phase.milestones[mi];

        if (ms.status !== 'active') continue;

        // 检查所有子任务是否完成
        if (!ms.subTasks || !ms.subTasks.length) return false;
        const allDone = ms.subTasks.every(t => t.status === 'done');
        if (!allDone) return false;

        // 当前里程碑完成
        ms.status = 'done';

        // 寻找下一个里程碑
        let nextMs = null;
        if (mi + 1 < phase.milestones.length) {
          nextMs = phase.milestones[mi + 1];
        } else if (pi + 1 < plan.phases.length && plan.phases[pi + 1].milestones && plan.phases[pi + 1].milestones.length) {
          nextMs = plan.phases[pi + 1].milestones[0];
        }

        if (nextMs) {
          nextMs.status = 'active';
          // 解锁第一个子任务
          if (nextMs.subTasks && nextMs.subTasks.length) {
            // 把所有 locked 任务保持 locked，仅第一个设为 active
            for (let i = 0; i < nextMs.subTasks.length; i++) {
              if (i === 0) {
                nextMs.subTasks[i].status = 'active';
              } else if (nextMs.subTasks[i].status !== 'done') {
                nextMs.subTasks[i].status = 'locked';
              }
            }
            // 更新计划的今日任务标题
            plan.todayTaskTitle = nextMs.subTasks[0].title;
          }
        } else {
          // 计划所有里程碑完成 → 自动归档
          plan.archived = true;
          plan.completedAt = Date.now();
        }

        // 更新进度
        updatePlanProgress(plan);
        appStore.persist();
        return true;
      }
    }
    return false;
  }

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

  return {
    advanceAllPlans,
    checkStreakReset,
    updateStreakOnComplete,
    advanceMilestoneIfNeeded
  };
}
