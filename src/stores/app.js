import { defineStore } from 'pinia';
import { reactive, ref, computed } from 'vue';
import { saveState, loadState, clearStorage } from '../utils/storage';
import { logError } from '../utils/errorLog';
import { todayStr } from '../utils/date';
import { buildPlanFromTemplate } from '../data/planTemplates';
import { checkAchievements } from '../data/achievements';

function createDefaultState() {
  return {
    onboarded: false,
    identityTags: [],
    user: null,
    activePlanId: null,
    plans: [],
    chatMessages: [],
    reflections: [],
    achievements: [],
    achievementScore: 0,
    ui: { dark: false, fontSize: 'standard', theme: 'light', hasExported: false },
    aiConfig: { provider: 'openai', apiKey: '', baseUrl: '', model: '', enabled: false },
    notifications: { enabled: false, permission: 'default', reminderTime: '09:00', streakAlert: true, lastReminderDate: null },
    errorLog: []
  };
}

export const useAppStore = defineStore('app', () => {
  const state = reactive(createDefaultState());

  // 非持久化的 UI 状态
  const currentScreen = ref('home');
  const previousScreen = ref(null);
  const toasts = ref([]);
  // 成就解锁队列（一次可能解锁多个，排队展示）
  const achievementQueue = ref([]);
  const showAchievementOverlay = ref(false);

  // computed
  const activePlan = computed(() => state.plans.find(p => p.id === state.activePlanId) || null);
  const activePlans = computed(() => state.plans.filter(p => !p.archived));
  const archivedPlans = computed(() => state.plans.filter(p => p.archived));

  // ===== 持久化 =====
  function loadFromStorage() {
    try {
      const params = new URLSearchParams(window.location.search);
      // ?fresh=1：清除数据，使用默认空状态
      if (params.get('fresh') === '1') {
        clearStorage();
        return;
      }
      // ?demo=1：加载示例种子数据
      if (params.get('demo') === '1') {
        loadDemoData();
        return;
      }
      const loaded = loadState();
      if (loaded && typeof loaded === 'object') {
        Object.keys(loaded).forEach(key => {
          if (key in state) {
            state[key] = loaded[key];
          }
        });
      }
    } catch (e) {
      logError(state, 'loadFromStorage', e);
    }
  }

  // 加载示例数据（供 ?demo=1 和 Onboarding「先看看示例数据」按钮共用）
  function loadDemoData() {
    state.onboarded = true;
    state.identityTags = ['career', 'learner'];
    state.user = {
      name: '示例用户',
      streak: 3,
      totalCheckIns: 5,
      lastCheckInDate: todayStr(),
      joinedAt: Date.now() - 7 * 24 * 60 * 60 * 1000
    };
    const plan = buildPlanFromTemplate('career', 30, 'standard', {
      name: '示例：职业转型 30 天'
    });
    // 标记第一个任务为完成，演示进度
    const firstPhase = plan.phases && plan.phases[0];
    const firstMs = firstPhase && firstPhase.milestones && firstPhase.milestones[0];
    if (firstMs && firstMs.subTasks && firstMs.subTasks[0]) {
      firstMs.subTasks[0].status = 'done';
      firstMs.subTasks[0].completedAt = Date.now() - 2 * 24 * 60 * 60 * 1000;
      if (firstMs.subTasks[1]) {
        firstMs.subTasks[1].status = 'active';
      }
      plan.todayTaskTitle = firstMs.subTasks[1] ? firstMs.subTasks[1].title : firstMs.subTasks[0].title;
    }
    plan.progressPercent = 8;
    state.plans = [plan];
    state.activePlanId = plan.id;
    persist();
  }

  function persist() {
    try {
      saveState(state);
    } catch (e) {
      logError(state, 'persist', e);
    }
  }

  function resetApp() {
    try {
      clearStorage();
      const defaults = createDefaultState();
      Object.keys(defaults).forEach(key => {
        state[key] = JSON.parse(JSON.stringify(defaults[key]));
      });
      // 清除非默认字段
      Object.keys(state).forEach(key => {
        if (!(key in defaults)) {
          state[key] = undefined;
        }
      });
      currentScreen.value = 'home';
      previousScreen.value = null;
      toasts.value = [];
      achievementQueue.value = [];
      showAchievementOverlay.value = false;
    } catch (e) {
      logError(state, 'resetApp', e);
    }
  }

  // ===== 导航 =====
  function goTo(screen) {
    if (currentScreen.value === screen) return;
    previousScreen.value = currentScreen.value;
    currentScreen.value = screen;
  }

  function goBack() {
    if (!previousScreen.value) return;
    const tmp = currentScreen.value;
    currentScreen.value = previousScreen.value;
    previousScreen.value = tmp;
  }

  // ===== 计划切换 =====
  function switchPlan(planId) {
    state.activePlanId = planId;
    persist();
  }

  function addPlan(plan) {
    state.plans.push(plan);
    state.activePlanId = plan.id;
    persist();
  }

  // ===== UI =====
  function toggleDark() {
    state.ui.dark = !state.ui.dark;
    // 同步 theme 字段（成就系统检测用）
    state.ui.theme = state.ui.dark ? 'dark' : 'light';
    persist();
    checkAndUnlockAchievements();
  }

  function setFontSize(size) {
    if (!['small', 'standard', 'large'].includes(size)) return;
    state.ui.fontSize = size;
    persist();
  }

  function toast(msg, type = 'default') {
    const id = Date.now() + Math.random();
    toasts.value.push({ id, text: msg, type, visible: true });
    setTimeout(() => {
      const t = toasts.value.find(t => t.id === id);
      if (t) t.visible = false;
      setTimeout(() => {
        toasts.value = toasts.value.filter(t => t.id !== id);
      }, 300);
    }, 2500);
  }

  // ===== 成就系统 =====
  function checkAndUnlockAchievements() {
    const newlyUnlocked = checkAchievements(state);
    if (newlyUnlocked.length > 0) {
      persist();
      // 加入队列，触发解锁动效
      achievementQueue.value.push(...newlyUnlocked);
      showAchievementOverlay.value = true;
    }
  }

  function dismissAchievement() {
    achievementQueue.value.shift();
    if (achievementQueue.value.length === 0) {
      showAchievementOverlay.value = false;
    }
  }

  function logErr(source, err) {
    logError(state, source, err);
    persist();
  }

  // ===== 计划管理 =====
  function renamePlan(id, name) {
    const plan = state.plans.find(p => p.id === id);
    if (!plan) return;
    plan.name = name;
    persist();
  }

  function archivePlan(id) {
    const plan = state.plans.find(p => p.id === id);
    if (!plan) return;
    plan.archived = true;
    if (state.activePlanId === id) {
      const nextActive = state.plans.find(p => !p.archived);
      state.activePlanId = nextActive ? nextActive.id : null;
    }
    persist();
  }

  function unarchivePlan(id) {
    const plan = state.plans.find(p => p.id === id);
    if (!plan) return;
    plan.archived = false;
    persist();
  }

  function deletePlan(id) {
    const idx = state.plans.findIndex(p => p.id === id);
    if (idx === -1) return;
    state.plans.splice(idx, 1);
    if (state.activePlanId === id) {
      const nextActive = state.plans.find(p => !p.archived);
      state.activePlanId = nextActive ? nextActive.id : (state.plans[0] ? state.plans[0].id : null);
    }
    persist();
  }

  function movePlanPriority(id, dir) {
    const idx = state.plans.findIndex(p => p.id === id);
    if (idx === -1) return;
    const targetIdx = dir === 'up' || dir === -1 ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= state.plans.length) return;
    const [moved] = state.plans.splice(idx, 1);
    state.plans.splice(targetIdx, 0, moved);
    persist();
  }

  // 替换计划内容（用于 AI 重新生成）
  function updatePlan(updatedPlan) {
    const idx = state.plans.findIndex(p => p.id === updatedPlan.id);
    if (idx === -1) return;
    state.plans[idx] = updatedPlan;
    persist();
  }

  // 添加任务到指定里程碑
  function addTaskToMilestone(planId, phaseIdx, msIdx, task) {
    const plan = state.plans.find(p => p.id === planId);
    if (!plan) return;
    const ms = plan.phases?.[phaseIdx]?.milestones?.[msIdx];
    if (!ms) return;
    ms.subTasks = ms.subTasks || [];
    ms.subTasks.push(task);
    persist();
  }

  // 删除任务
  function deleteTask(planId, phaseIdx, msIdx, taskIdx) {
    const plan = state.plans.find(p => p.id === planId);
    if (!plan) return;
    const ms = plan.phases?.[phaseIdx]?.milestones?.[msIdx];
    if (!ms || !ms.subTasks) return;
    ms.subTasks.splice(taskIdx, 1);
    persist();
  }

  // 更新任务标题
  function updateTaskTitle(planId, phaseIdx, msIdx, taskIdx, title) {
    const plan = state.plans.find(p => p.id === planId);
    if (!plan) return;
    const t = plan.phases?.[phaseIdx]?.milestones?.[msIdx]?.subTasks?.[taskIdx];
    if (!t) return;
    t.title = title;
    persist();
  }

  // ===== 数据导入导出 =====
  function exportData() {
    try {
      const data = JSON.stringify(state, null, 2);
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `lifepilot-backup-${todayStr()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      // 标记已导出（成就系统检测用）
      if (!state.ui) state.ui = {};
      state.ui.hasExported = true;
      toast('数据已导出', 'success');
      checkAndUnlockAchievements();
      return true;
    } catch (e) {
      logErr('exportData', e);
      toast('导出失败', 'error');
      return false;
    }
  }

  function importData(json) {
    try {
      const data = typeof json === 'string' ? JSON.parse(json) : json;
      if (!data || typeof data !== 'object') throw new Error('无效的数据格式');
      if (!('plans' in data) || !Array.isArray(data.plans)) throw new Error('缺少 plans 数组');
      if (!('user' in data)) throw new Error('缺少 user 字段');

      state.onboarded = data.onboarded !== undefined ? !!data.onboarded : state.onboarded;
      state.identityTags = Array.isArray(data.identityTags) ? data.identityTags : [];
      state.user = data.user || null;
      state.activePlanId = data.activePlanId || null;
      state.plans = data.plans;
      state.chatMessages = Array.isArray(data.chatMessages) ? data.chatMessages : [];
      state.reflections = Array.isArray(data.reflections) ? data.reflections : [];
      state.ui = data.ui || { dark: false };
      if (data.aiConfig) state.aiConfig = data.aiConfig;
      if (data.notifications) state.notifications = data.notifications;
      state.errorLog = Array.isArray(data.errorLog) ? data.errorLog : [];

      persist();
      toast('数据已导入', 'success');
      return true;
    } catch (e) {
      logErr('importData', e);
      toast('导入失败：' + (e.message || '未知错误'), 'error');
      return false;
    }
  }

  return {
    state,
    currentScreen,
    previousScreen,
    toasts,
    achievementQueue,
    showAchievementOverlay,
    activePlan,
    activePlans,
    archivedPlans,
    loadFromStorage,
    loadDemoData,
    persist,
    resetApp,
    goTo,
    goBack,
    switchPlan,
    addPlan,
    toggleDark,
    setFontSize,
    toast,
    logError: logErr,
    renamePlan,
    archivePlan,
    unarchivePlan,
    deletePlan,
    movePlanPriority,
    updatePlan,
    addTaskToMilestone,
    deleteTask,
    updateTaskTitle,
    exportData,
    importData,
    checkAndUnlockAchievements,
    dismissAchievement
  };
});
