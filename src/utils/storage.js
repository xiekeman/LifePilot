// localStorage 持久化（slim 模式，只保存必要字段）

const STORAGE_KEY = 'lifepilot-state-v1';

// 需要持久化的字段白名单
const PERSIST_FIELDS = [
  'onboarded',
  'identityTags',
  'user',
  'plans',
  'activePlanId',
  'chatMessages',
  'reflections',
  'ui',
  'aiConfig',
  'notifications',
  'errorLog'
];

// 保存状态到 localStorage（slim 模式，只保存必要字段）
export function saveState(state) {
  try {
    const slim = {};
    for (const key of PERSIST_FIELDS) {
      if (state[key] !== undefined) {
        slim[key] = state[key];
      }
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(slim));
    return true;
  } catch (err) {
    console.error('[saveState] 持久化失败:', err);
    return false;
  }
}

// 从 localStorage 加载状态
export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (err) {
    console.error('[loadState] 解析失败:', err);
    return null;
  }
}

// 清除 localStorage
export function clearStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('[clearStorage] 清除失败:', err);
  }
}

export { STORAGE_KEY };
