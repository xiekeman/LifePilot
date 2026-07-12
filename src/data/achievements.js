// 成就定义与解锁检查
// 稀有度：common(普通) / rare(稀有) / epic(史诗) / legendary(传说)
// 分类：checkin(打卡) / persistence(坚持) / explore(探索) / growth(成长) / data(数据)
// chain：成就链 ID，同链成就逐级解锁
// hidden：隐藏成就（未解锁前显示为"???"）

export const RARITY = {
  common: { label: '普通', color: 'var(--color-neutral-500)', glow: 'rgba(107, 114, 128, 0.3)', score: 10 },
  rare: { label: '稀有', color: 'var(--color-primary)', glow: 'rgba(196, 101, 42, 0.4)', score: 25 },
  epic: { label: '史诗', color: '#7C5BD9', glow: 'rgba(124, 91, 217, 0.4)', score: 60 },
  legendary: { label: '传说', color: '#D4A24C', glow: 'rgba(212, 162, 76, 0.5)', score: 150 }
}

export const CATEGORIES = {
  all: { label: '全部', icon: 'grid' },
  checkin: { label: '打卡', icon: 'check-circle' },
  persistence: { label: '坚持', icon: 'flame' },
  explore: { label: '探索', icon: 'compass' },
  growth: { label: '成长', icon: 'trending-up' },
  data: { label: '数据', icon: 'bar-chart-2' }
}

export const achievements = [
  // === 打卡类 ===
  { id: 'first_complete', name: '首次完成', desc: '完成第一个任务', icon: 'check-circle',
    rarity: 'common', category: 'checkin', chain: 'complete_chain', chainOrder: 1,
    unlocked: false, progress: null, hidden: false },

  // === 坚持类（成就链：3→7→30→100 天）===
  { id: 'streak_3', name: '初见成效', desc: '连续打卡 3 天', icon: 'sparkles',
    rarity: 'common', category: 'persistence', chain: 'streak_chain', chainOrder: 1,
    unlocked: false, progress: 'X/3', hidden: false },
  { id: 'streak_7', name: '一周不辍', desc: '连续打卡 7 天', icon: 'flame',
    rarity: 'rare', category: 'persistence', chain: 'streak_chain', chainOrder: 2,
    unlocked: false, progress: 'X/7', hidden: false },
  { id: 'streak_30', name: '月度坚守', desc: '连续打卡 30 天', icon: 'award',
    rarity: 'epic', category: 'persistence', chain: 'streak_chain', chainOrder: 3,
    unlocked: false, progress: 'X/30', hidden: false },
  { id: 'streak_100', name: '百日不拔', desc: '连续打卡 100 天', icon: 'crown',
    rarity: 'legendary', category: 'persistence', chain: 'streak_chain', chainOrder: 4,
    unlocked: false, progress: 'X/100', hidden: false },

  // === 成长类 ===
  { id: 'early_bird', name: '早起鸟', desc: '在早上 8 点前完成任务', icon: 'sunrise',
    rarity: 'rare', category: 'growth', chain: null, chainOrder: 0,
    unlocked: false, progress: 'X/1', hidden: false },
  { id: 'night_owl', name: '夜猫子', desc: '在晚上 22 点后完成任务', icon: 'moon',
    rarity: 'rare', category: 'growth', chain: null, chainOrder: 0,
    unlocked: false, progress: 'X/1', hidden: false },
  { id: 'reflector', name: '反思者', desc: '提交 3 次反思', icon: 'book-heart',
    rarity: 'rare', category: 'growth', chain: 'reflect_chain', chainOrder: 1,
    unlocked: false, progress: 'X/3', hidden: false },
  { id: 'master_reflector', name: '深思者', desc: '提交 10 次反思', icon: 'feather',
    rarity: 'epic', category: 'growth', chain: 'reflect_chain', chainOrder: 2,
    unlocked: false, progress: 'X/10', hidden: false },
  { id: 'milestone_first', name: '首座里程碑', desc: '完成第一个里程碑', icon: 'flag',
    rarity: 'common', category: 'growth', chain: 'milestone_chain', chainOrder: 1,
    unlocked: false, progress: 'X/1', hidden: false },
  { id: 'milestone_5', name: '五座里程碑', desc: '完成 5 个里程碑', icon: 'trophy',
    rarity: 'epic', category: 'growth', chain: 'milestone_chain', chainOrder: 2,
    unlocked: false, progress: 'X/5', hidden: false },
  { id: 'plan_complete', name: '计划通关', desc: '完成一整个计划', icon: 'party-popper',
    rarity: 'legendary', category: 'growth', chain: null, chainOrder: 0,
    unlocked: false, progress: 'X/1', hidden: false },

  // === 探索类 ===
  { id: 'multi_plan', name: '多线作战', desc: '同时进行 2 个计划', icon: 'layers',
    rarity: 'rare', category: 'explore', chain: null, chainOrder: 0,
    unlocked: false, progress: 'X/2', hidden: false },
  { id: 'direction_master', name: '方向大师', desc: '创建 3 个计划', icon: 'compass',
    rarity: 'rare', category: 'explore', chain: 'plan_count_chain', chainOrder: 1,
    unlocked: false, progress: 'X/3', hidden: false },
  { id: 'explorer', name: '探索家', desc: '使用过 3 种不同计划模板', icon: 'map',
    rarity: 'epic', category: 'explore', chain: null, chainOrder: 0,
    unlocked: false, progress: 'X/3', hidden: false },
  { id: 'dark_mode', name: '暗夜行者', desc: '启用深色模式', icon: 'moon-star',
    rarity: 'common', category: 'explore', chain: null, chainOrder: 0,
    unlocked: false, progress: null, hidden: false },
  { id: 'data_export', name: '数据管家', desc: '导出过一次数据', icon: 'download',
    rarity: 'common', category: 'explore', chain: null, chainOrder: 0,
    unlocked: false, progress: null, hidden: false },

  // === 数据类 ===
  { id: 'tasks_10', name: '十项达成', desc: '累计完成 10 个任务', icon: 'list-checks',
    rarity: 'common', category: 'data', chain: 'tasks_chain', chainOrder: 1,
    unlocked: false, progress: 'X/10', hidden: false },
  { id: 'tasks_50', name: '五十件精进', desc: '累计完成 50 个任务', icon: 'check-square',
    rarity: 'rare', category: 'data', chain: 'tasks_chain', chainOrder: 2,
    unlocked: false, progress: 'X/50', hidden: false },
  { id: 'tasks_100', name: '百次精进', desc: '累计完成 100 个任务', icon: 'medal',
    rarity: 'epic', category: 'data', chain: 'tasks_chain', chainOrder: 3,
    unlocked: false, progress: 'X/100', hidden: false },

  // === 隐藏成就（彩蛋）===
  { id: 'midnight', name: '午夜奋进', desc: '在凌晨 0-3 点完成任务', icon: 'ghost',
    rarity: 'epic', category: 'checkin', chain: null, chainOrder: 0,
    unlocked: false, progress: null, hidden: true },
  { id: 'streak_broken', name: '跌倒再起', desc: '中断打卡后重新开始', icon: 'refresh-cw',
    rarity: 'rare', category: 'persistence', chain: null, chainOrder: 0,
    unlocked: false, progress: null, hidden: true },
  { id: 'weekend_warrior', name: '周末战士', desc: '在周六日连续打卡', icon: 'calendar-heart',
    rarity: 'rare', category: 'persistence', chain: null, chainOrder: 0,
    unlocked: false, progress: 'X/2', hidden: true }
]

// 称号系统（基于累计积分）
export const TITLES = [
  { minScore: 0, title: '初出茅庐', icon: 'sprout' },
  { minScore: 50, title: '小有所成', icon: 'leaf' },
  { minScore: 150, title: '渐入佳境', icon: 'trending-up' },
  { minScore: 300, title: '独当一面', icon: 'shield' },
  { minScore: 500, title: '登峰造极', icon: 'mountain' },
  { minScore: 800, title: '传奇引航员', icon: 'crown' }
]

// 获取当前称号
export function getCurrentTitle(score) {
  let result = TITLES[0]
  for (const t of TITLES) {
    if (score >= t.minScore) result = t
  }
  return result
}

// 获取下一个称号（用于进度展示）
export function getNextTitle(score) {
  for (const t of TITLES) {
    if (score < t.minScore) return t
  }
  return null // 已达最高
}

// 遍历所有计划的所有子任务
function forEachSubTask(state, fn) {
  const plans = state.plans || []
  let totalDone = 0
  for (const plan of plans) {
    for (const phase of (plan.phases || [])) {
      for (const ms of (phase.milestones || [])) {
        for (const task of (ms.subTasks || [])) {
          fn(task, ms, phase, plan)
          if (task.status === 'done') totalDone++
        }
      }
    }
  }
  return totalDone
}

// 统计已完成任务总数
function countCompletedTasks(state) {
  return forEachSubTask(state, () => {})
}

// 统计已完成里程碑数
function countCompletedMilestones(state) {
  let count = 0
  for (const plan of (state.plans || [])) {
    for (const phase of (plan.phases || [])) {
      for (const ms of (phase.milestones || [])) {
        if (ms.status === 'done') count++
      }
    }
  }
  return count
}

// 统计已使用的计划模板种类
function countUsedTemplates(state) {
  const templates = new Set()
  for (const plan of (state.plans || [])) {
    if (plan.templateKey) templates.add(plan.templateKey)
    else if (plan.category) templates.add(plan.category)
  }
  return templates.size
}

// 统计已完成计划数
function countCompletedPlans(state) {
  return (state.plans || []).filter(p => p.status === 'completed' || (p.archived === true && p.progressPercent >= 100)).length
}

// 判断某成就是否已达成
function isAchieved(id, state) {
  const totalTasks = countCompletedTasks(state)
  const totalMilestones = countCompletedMilestones(state)

  switch (id) {
    case 'first_complete':
      return totalTasks >= 1
    case 'streak_3':
      return !!(state.user && state.user.streak >= 3)
    case 'streak_7':
      return !!(state.user && state.user.streak >= 7)
    case 'streak_30':
      return !!(state.user && state.user.streak >= 30)
    case 'streak_100':
      return !!(state.user && state.user.streak >= 100)
    case 'early_bird': {
      let hit = false
      forEachSubTask(state, (task) => {
        if (task.status !== 'done' || !task.completedAt) return
        if (new Date(task.completedAt).getHours() < 8) hit = true
      })
      return hit
    }
    case 'night_owl': {
      let hit = false
      forEachSubTask(state, (task) => {
        if (task.status !== 'done' || !task.completedAt) return
        const h = new Date(task.completedAt).getHours()
        if (h >= 22) hit = true
      })
      return hit
    }
    case 'reflector':
      return Array.isArray(state.reflections) && state.reflections.length >= 3
    case 'master_reflector':
      return Array.isArray(state.reflections) && state.reflections.length >= 10
    case 'milestone_first':
      return totalMilestones >= 1
    case 'milestone_5':
      return totalMilestones >= 5
    case 'plan_complete':
      return countCompletedPlans(state) >= 1
    case 'multi_plan':
      return (state.plans || []).filter(p => !p.archived && p.status === 'active').length >= 2
    case 'direction_master':
      return (state.plans || []).length >= 3
    case 'explorer':
      return countUsedTemplates(state) >= 3
    case 'dark_mode':
      return !!(state.ui && state.ui.theme === 'dark')
    case 'data_export':
      return !!(state.ui && state.ui.hasExported)
    case 'tasks_10':
      return totalTasks >= 10
    case 'tasks_50':
      return totalTasks >= 50
    case 'tasks_100':
      return totalTasks >= 100
    case 'midnight': {
      let hit = false
      forEachSubTask(state, (task) => {
        if (task.status !== 'done' || !task.completedAt) return
        const h = new Date(task.completedAt).getHours()
        if (h >= 0 && h < 3) hit = true
      })
      return hit
    }
    case 'streak_broken':
      return !!(state.user && state.user.streakBrokenCount > 0 && state.user.streak > 0)
    case 'weekend_warrior': {
      // 检查最近是否周六日都打卡
      const checkins = state.user && state.user.checkinDates
      if (!checkins || !Array.isArray(checkins)) return false
      const sat = checkins.some(d => new Date(d).getDay() === 6)
      const sun = checkins.some(d => new Date(d).getDay() === 0)
      return sat && sun
    }
    default:
      return false
  }
}

// 计算带进度成就的当前进度
function computeProgress(id, state) {
  const totalTasks = countCompletedTasks(state)
  const totalMilestones = countCompletedMilestones(state)
  const streak = (state.user && state.user.streak) || 0
  const reflections = (state.reflections && state.reflections.length) || 0
  const plansCount = (state.plans && state.plans.length) || 0

  switch (id) {
    case 'streak_3': return `${Math.min(streak, 3)}/3`
    case 'streak_7': return `${Math.min(streak, 7)}/7`
    case 'streak_30': return `${Math.min(streak, 30)}/30`
    case 'streak_100': return `${Math.min(streak, 100)}/100`
    case 'early_bird': {
      let hit = false
      forEachSubTask(state, (task) => {
        if (task.status === 'done' && task.completedAt && new Date(task.completedAt).getHours() < 8) hit = true
      })
      return `${hit ? 1 : 0}/1`
    }
    case 'night_owl': {
      let hit = false
      forEachSubTask(state, (task) => {
        if (task.status === 'done' && task.completedAt && new Date(task.completedAt).getHours() >= 22) hit = true
      })
      return `${hit ? 1 : 0}/1`
    }
    case 'reflector': return `${Math.min(reflections, 3)}/3`
    case 'master_reflector': return `${Math.min(reflections, 10)}/10`
    case 'milestone_first': return `${Math.min(totalMilestones, 1)}/1`
    case 'milestone_5': return `${Math.min(totalMilestones, 5)}/5`
    case 'plan_complete': return `${Math.min(countCompletedPlans(state), 1)}/1`
    case 'multi_plan': {
      const active = (state.plans || []).filter(p => !p.archived && p.status === 'active').length
      return `${Math.min(active, 2)}/2`
    }
    case 'direction_master': return `${Math.min(plansCount, 3)}/3`
    case 'explorer': return `${Math.min(countUsedTemplates(state), 3)}/3`
    case 'tasks_10': return `${Math.min(totalTasks, 10)}/10`
    case 'tasks_50': return `${Math.min(totalTasks, 50)}/50`
    case 'tasks_100': return `${Math.min(totalTasks, 100)}/100`
    case 'weekend_warrior': {
      const checkins = state.user && state.user.checkinDates
      if (!checkins) return '0/2'
      const days = new Set(checkins.map(d => new Date(d).getDay()))
      let count = 0
      if (days.has(6)) count++
      if (days.has(0)) count++
      return `${count}/2`
    }
    default: return null
  }
}

// 根据用户行为检查并解锁成就，返回新解锁的成就列表
export function checkAchievements(state) {
  if (!state) return []
  // 确保 state.achievements 存在并同步结构
  if (!Array.isArray(state.achievements)) {
    state.achievements = achievements.map(a => ({ ...a }))
  } else {
    // 补齐缺失的成就项
    for (const def of achievements) {
      if (!state.achievements.find(a => a.id === def.id)) {
        state.achievements.push({ ...def })
      }
    }
  }

  const newlyUnlocked = []
  for (const ach of state.achievements) {
    if (ach.unlocked) continue
    if (isAchieved(ach.id, state)) {
      ach.unlocked = true
      ach.progress = null
      ach.unlockedAt = Date.now()
      // 计算积分
      const rarityInfo = RARITY[ach.rarity] || RARITY.common
      ach.score = rarityInfo.score
      newlyUnlocked.push({ ...ach })
    } else if (ach.progress !== null) {
      ach.progress = computeProgress(ach.id, state)
    }
  }

  // 计算总积分
  state.achievementScore = state.achievements
    .filter(a => a.unlocked)
    .reduce((sum, a) => sum + (a.score || 0), 0)

  return newlyUnlocked
}

// 获取即将解锁的成就（进度最高的未解锁成就）
export function getUpcomingAchievements(state, limit = 2) {
  if (!state || !Array.isArray(state.achievements)) return []
  const list = state.achievements
    .filter(a => !a.unlocked && !a.hidden)
    .map(a => {
      let progressNum = 0
      if (typeof a.progress === 'string') {
        const m = a.progress.match(/^(\d+)\s*\/\s*(\d+)$/)
        if (m) {
          const cur = parseInt(m[1], 10)
          const total = parseInt(m[2], 10)
          progressNum = total > 0 ? cur / total : 0
        }
      }
      return { ...a, progressNum }
    })
    .sort((a, b) => b.progressNum - a.progressNum)
  return list.slice(0, limit)
}
