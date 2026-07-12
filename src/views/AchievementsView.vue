<template>
  <div class="ach-page">
    <!-- 毛玻璃 Header -->
    <header class="ach-header">
      <button class="ach-back-btn" @click="goBack" aria-label="返回">
        <i data-lucide="chevron-left"></i>
      </button>
      <h1 class="ach-header-title">成就墙</h1>
      <button class="ach-share-btn" v-if="unlockedCount > 0" @click="shareAll" aria-label="分享">
        <i data-lucide="share-2"></i>
      </button>
    </header>

    <main id="page-body" class="ach-body">
      <!-- Hero：称号 + 积分 + 进度 -->
      <section class="ach-hero" :style="{ '--title-color': currentTitleInfo.color }">
        <div class="ach-hero-glow"></div>
        <div class="ach-title-badge">
          <div class="ach-title-icon">
            <i :data-lucide="currentTitleInfo.icon"></i>
          </div>
          <div class="ach-title-info">
            <p class="ach-title-label">当前称号</p>
            <p class="ach-title-name">{{ currentTitleInfo.title }}</p>
          </div>
        </div>
        <div class="ach-score-row">
          <div class="ach-score-block">
            <span class="ach-score-num"><CountUp :value="totalScore" :duration="800" /></span>
            <span class="ach-score-label">成就积分</span>
          </div>
          <div class="ach-next-progress" v-if="nextTitleInfo">
            <div class="ach-next-bar">
              <div class="ach-next-fill" :style="{ width: nextTitlePercent + '%' }"></div>
            </div>
            <p class="ach-next-text">
              距「{{ nextTitleInfo.title }}」还差 {{ nextTitleInfo.minScore - totalScore }} 分
            </p>
          </div>
          <div class="ach-next-progress" v-else>
            <p class="ach-next-text ach-next-max">已达最高称号</p>
          </div>
        </div>
      </section>

      <!-- 稀有度统计 -->
      <section class="ach-rarity-stats">
        <div
          v-for="r in rarityStats"
          :key="r.key"
          class="rarity-stat"
          :class="'rarity-' + r.key"
          :style="{ '--r-color': r.color, '--r-glow': r.glow }"
        >
          <div class="rarity-stat-icon">
            <i :data-lucide="r.icon"></i>
          </div>
          <div class="rarity-stat-info">
            <span class="rarity-stat-count">{{ r.unlocked }}<span class="rarity-stat-total">/{{ r.total }}</span></span>
            <span class="rarity-stat-label">{{ r.label }}</span>
          </div>
        </div>
      </section>

      <!-- 总进度条 -->
      <section class="ach-overall">
        <div class="ach-overall-header">
          <span class="ach-overall-text">已解锁 {{ unlockedCount }}/{{ totalCount }}</span>
          <span class="ach-overall-percent">{{ overallPercent }}%</span>
        </div>
        <div class="ach-overall-bar">
          <div class="ach-overall-fill" :style="{ width: overallPercent + '%' }"></div>
        </div>
      </section>

      <!-- 分类筛选 tab -->
      <section class="ach-tabs no-scrollbar">
        <button
          v-for="cat in categories"
          :key="cat.key"
          class="ach-tab"
          :data-active="activeCategory === cat.key"
          @click="activeCategory = cat.key"
        >
          <i :data-lucide="cat.icon"></i>
          <span>{{ cat.label }}</span>
          <span v-if="cat.key !== 'all'" class="ach-tab-count">{{ countByCategory(cat.key) }}</span>
        </button>
      </section>

      <!-- 成就网格 -->
      <section class="ach-grid">
        <div
          v-for="(ach, idx) in filteredAchievements"
          :key="ach.id"
          class="ach-card"
          :class="[
            'rarity-' + ach.rarity,
            {
              'is-locked': !ach.unlocked,
              'is-hidden': ach.hidden && !ach.unlocked,
              'is-newly': isNewlyUnlocked(ach)
            }
          ]"
          :style="{
            '--r-color': rarityColorOf(ach.rarity),
            '--r-glow': rarityGlowOf(ach.rarity),
            '--stagger-idx': idx
          }"
          @click="selectAchievement(ach)"
        >
          <!-- 稀有度顶部条 -->
          <div class="ach-card-rarity-bar"></div>

          <div class="ach-card-badge">
            <div class="ach-card-ring" v-if="ach.unlocked"></div>
            <div class="ach-card-icon">
              <i :data-lucide="ach.unlocked ? ach.icon : (ach.hidden ? 'help-circle' : ach.icon)"></i>
            </div>
            <span v-if="ach.unlocked" class="ach-card-check">
              <i data-lucide="check"></i>
            </span>
          </div>

          <div class="ach-card-info">
            <p class="ach-card-name">{{ ach.unlocked ? ach.name : (ach.hidden ? '???' : ach.name) }}</p>
            <p class="ach-card-desc">{{ ach.hidden && !ach.unlocked ? '隐藏成就，待你发现' : ach.desc }}</p>
          </div>

          <!-- 进度 -->
          <div v-if="!ach.unlocked && ach.progressText" class="ach-card-progress">
            <div class="ach-card-progress-bar">
              <div class="ach-card-progress-fill" :style="{ width: progressPercentOf(ach) + '%' }"></div>
            </div>
            <span class="ach-card-progress-text">{{ ach.progressText }}</span>
          </div>

          <!-- 解锁时间 -->
          <div v-if="ach.unlocked && ach.unlockedAt" class="ach-card-unlocked">
            <i data-lucide="clock"></i>
            <span>{{ formatUnlockTime(ach.unlockedAt) }}</span>
          </div>

          <!-- 积分 -->
          <div v-if="ach.unlocked" class="ach-card-score" :style="{ color: rarityColorOf(ach.rarity) }">
            <i data-lucide="star"></i>
            <span>+{{ rarityScoreOf(ach.rarity) }}</span>
          </div>
        </div>
      </section>

      <!-- 底部说明 -->
      <div class="ach-footer-hint">
        <i data-lucide="sparkles"></i>
        <span>完成更多任务，解锁稀有成就</span>
      </div>
    </main>

    <!-- 成就详情弹层 -->
    <transition name="fade">
      <div v-if="selectedAchievement" class="celebration-overlay" @click.self="selectedAchievement = null">
        <div class="ach-detail-card" :class="'rarity-' + selectedAchievement.rarity" :style="{ '--r-color': rarityColorOf(selectedAchievement.rarity), '--r-glow': rarityGlowOf(selectedAchievement.rarity) }">
          <button class="ach-detail-close" @click="selectedAchievement = null" aria-label="关闭">
            <i data-lucide="x"></i>
          </button>
          <div class="ach-detail-rarity-tag" :style="{ background: rarityColorOf(selectedAchievement.rarity) }">
            {{ rarityLabelOf(selectedAchievement.rarity) }} · {{ categoryLabelOf(selectedAchievement.category) }}
          </div>
          <div class="ach-detail-badge">
            <div class="ach-detail-ring"></div>
            <div class="ach-detail-icon" :style="{ background: selectedAchievement.unlocked ? rarityColorOf(selectedAchievement.rarity) : 'var(--color-neutral-300)' }">
              <i :data-lucide="selectedAchievement.unlocked ? selectedAchievement.icon : (selectedAchievement.hidden ? 'help-circle' : selectedAchievement.icon)"></i>
            </div>
          </div>
          <h2 class="ach-detail-name">
            {{ selectedAchievement.unlocked ? selectedAchievement.name : (selectedAchievement.hidden ? '神秘成就' : selectedAchievement.name) }}
          </h2>
          <p class="ach-detail-desc">
            {{ selectedAchievement.hidden && !selectedAchievement.unlocked ? '这是一枚隐藏成就，达成条件后会自动解锁' : selectedAchievement.desc }}
          </p>

          <div v-if="selectedAchievement.unlocked" class="ach-detail-meta">
            <div class="ach-detail-meta-item">
              <i data-lucide="star"></i>
              <span>+{{ rarityScoreOf(selectedAchievement.rarity) }} 积分</span>
            </div>
            <div class="ach-detail-meta-item" v-if="selectedAchievement.unlockedAt">
              <i data-lucide="clock"></i>
              <span>{{ formatUnlockTime(selectedAchievement.unlockedAt) }}解锁</span>
            </div>
          </div>

          <div v-if="!selectedAchievement.unlocked && selectedAchievement.progressText" class="ach-detail-progress">
            <div class="ach-detail-progress-bar">
              <div class="ach-detail-progress-fill" :style="{ width: progressPercentOf(selectedAchievement) + '%' }"></div>
            </div>
            <span class="ach-detail-progress-text">{{ selectedAchievement.progressText }}</span>
          </div>

          <button v-if="selectedAchievement.unlocked" class="ach-detail-share" @click="shareOne(selectedAchievement)">
            <i data-lucide="share-2"></i>
            <span>分享这个成就</span>
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAppStore } from '../stores/app'
import { useHaptics } from '../composables/useHaptics'
import { achievements as allAchievements, RARITY, CATEGORIES, TITLES, getCurrentTitle, getNextTitle } from '../data/achievements'
import CountUp from '../components/CountUp.vue'

const appStore = useAppStore()
const haptics = useHaptics()

const activeCategory = ref('all')
const selectedAchievement = ref(null)

const categories = [
  { key: 'all', label: '全部', icon: 'grid' },
  { key: 'checkin', label: '打卡', icon: 'check-circle' },
  { key: 'persistence', label: '坚持', icon: 'flame' },
  { key: 'growth', label: '成长', icon: 'trending-up' },
  { key: 'explore', label: '探索', icon: 'compass' },
  { key: 'data', label: '数据', icon: 'bar-chart-2' }
]

// 当前用户成就列表（合并定义与 state 解锁状态）
const userAchievements = computed(() => {
  const stateList = appStore.state.achievements || []
  return allAchievements.map(def => {
    const s = stateList.find(a => a.id === def.id)
    if (s) {
      return {
        ...def,
        ...s,
        // 保留定义里的 rarity/category/chain/hidden 不被覆盖
        rarity: def.rarity,
        category: def.category,
        chain: def.chain,
        chainOrder: def.chainOrder,
        hidden: def.hidden,
        icon: def.icon,
        name: def.name,
        desc: def.desc
      }
    }
    return { ...def }
  })
})

const totalScore = computed(() => appStore.state.achievementScore || 0)

const currentTitleInfo = computed(() => {
  const t = getCurrentTitle(totalScore.value)
  return {
    ...t,
    color: titleColorOf(t.title)
  }
})

const nextTitleInfo = computed(() => getNextTitle(totalScore.value))

const nextTitlePercent = computed(() => {
  if (!nextTitleInfo.value) return 100
  const cur = currentTitleInfo.value.minScore || 0
  const next = nextTitleInfo.value.minScore
  if (next <= cur) return 100
  return Math.min(100, Math.round(((totalScore.value - cur) / (next - cur)) * 100))
})

const totalCount = computed(() => userAchievements.value.length)
const unlockedCount = computed(() => userAchievements.value.filter(a => a.unlocked).length)
const overallPercent = computed(() => totalCount.value === 0 ? 0 : Math.round((unlockedCount.value / totalCount.value) * 100))

const rarityStats = computed(() => {
  const keys = ['common', 'rare', 'epic', 'legendary']
  const icons = { common: 'circle', rare: 'star', epic: 'gem', legendary: 'crown' }
  return keys.map(k => {
    const list = userAchievements.value.filter(a => a.rarity === k)
    return {
      key: k,
      label: RARITY[k].label,
      icon: icons[k],
      color: RARITY[k].color,
      glow: RARITY[k].glow,
      total: list.length,
      unlocked: list.filter(a => a.unlocked).length
    }
  })
})

const filteredAchievements = computed(() => {
  if (activeCategory.value === 'all') return userAchievements.value
  return userAchievements.value.filter(a => a.category === activeCategory.value)
})

function countByCategory(cat) {
  return userAchievements.value.filter(a => a.category === cat).length
}

function rarityColorOf(r) {
  return (RARITY[r] || RARITY.common).color
}
function rarityGlowOf(r) {
  return (RARITY[r] || RARITY.common).glow
}
function rarityScoreOf(r) {
  return (RARITY[r] || RARITY.common).score
}
function rarityLabelOf(r) {
  return (RARITY[r] || RARITY.common).label
}
function categoryLabelOf(c) {
  return (CATEGORIES[c] || { label: c }).label
}

function titleColorOf(title) {
  const colors = {
    '初出茅庐': 'var(--color-text-secondary)',
    '小有所成': 'var(--state-success)',
    '渐入佳境': 'var(--color-primary)',
    '独当一面': '#7C5BD9',
    '登峰造极': '#D4A24C',
    '传奇引航员': '#D4A24C'
  }
  return colors[title] || 'var(--color-primary)'
}

function progressPercentOf(ach) {
  if (!ach.progressText) return 0
  const m = String(ach.progressText).match(/^(\d+)\s*\/\s*(\d+)$/)
  if (!m) return 0
  const cur = parseInt(m[1], 10)
  const total = parseInt(m[2], 10)
  return total > 0 ? Math.round((cur / total) * 100) : 0
}

function isNewlyUnlocked(ach) {
  if (!ach.unlocked || !ach.unlockedAt) return false
  // 24小时内解锁视为"新"
  return Date.now() - ach.unlockedAt < 24 * 60 * 60 * 1000
}

function formatUnlockTime(ts) {
  if (!ts) return ''
  const diff = Date.now() - ts
  const min = Math.floor(diff / 60000)
  const hour = Math.floor(diff / 3600000)
  const day = Math.floor(diff / 86400000)
  if (min < 1) return '刚刚'
  if (min < 60) return `${min}分钟前`
  if (hour < 24) return `${hour}小时前`
  if (day < 30) return `${day}天前`
  const d = new Date(ts)
  return `${d.getMonth() + 1}月${d.getDate()}日`
}

function selectAchievement(ach) {
  haptics.light()
  selectedAchievement.value = ach
}

function shareOne(ach) {
  haptics.select()
  const text = `我在 LifePilot 解锁了「${ach.name}」成就（${rarityLabelOf(ach.rarity)}），+${rarityScoreOf(ach.rarity)} 积分！`
  if (navigator.share) {
    navigator.share({ title: 'LifePilot 成就', text }).catch(() => {})
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      appStore.toast('成就已复制到剪贴板', 'success')
    }).catch(() => {
      appStore.toast('分享失败', 'error')
    })
  } else {
    appStore.toast('当前环境不支持分享', 'info')
  }
}

function shareAll() {
  haptics.select()
  const text = `我在 LifePilot 已解锁 ${unlockedCount.value}/${totalCount.value} 个成就，累计 ${totalScore.value} 积分，称号「${currentTitleInfo.value.title}」！`
  if (navigator.share) {
    navigator.share({ title: 'LifePilot 成就墙', text }).catch(() => {})
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      appStore.toast('成就已复制到剪贴板', 'success')
    }).catch(() => {
      appStore.toast('分享失败', 'error')
    })
  } else {
    appStore.toast('当前环境不支持分享', 'info')
  }
}

function goBack() {
  appStore.goBack()
}

onMounted(() => {
  haptics.light()
})
</script>

<style scoped>
.ach-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
  background: var(--color-bg);
}

/* Header */
.ach-header {
  position: sticky;
  top: 0;
  z-index: 10;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--space-lg);
  height: 56px;
  background: var(--color-bg-blur, rgba(250, 248, 245, 0.95));
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--color-border-subtle);
}

.ach-back-btn,
.ach-share-btn {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-secondary);
  transition: background 0.2s var(--ease-soft), transform 0.2s var(--ease-soft);
}

.ach-back-btn:hover,
.ach-share-btn:hover {
  background: var(--color-bg-tertiary);
}

.ach-back-btn:active,
.ach-share-btn:active {
  transform: scale(0.92);
}

.ach-back-btn i,
.ach-back-btn svg,
.ach-share-btn i,
.ach-share-btn svg {
  width: 20px;
  height: 20px;
}

.ach-header-title {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text-primary);
}

/* Body */
.ach-body {
  flex: 1 1 0%;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: var(--space-lg) var(--space-lg) var(--space-3xl);
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

/* === Hero === */
.ach-hero {
  position: relative;
  background: linear-gradient(135deg, var(--color-primary-50, var(--color-primary-100)) 0%, var(--color-bg-secondary) 100%);
  border-radius: var(--radius-xl);
  padding: var(--space-xl);
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
  border: 1px solid var(--color-border-subtle);
  box-shadow: var(--shadow-md);
  overflow: hidden;
  flex-shrink: 0;
}

.ach-hero-glow {
  position: absolute;
  top: -60px;
  right: -60px;
  width: 180px;
  height: 180px;
  background: radial-gradient(circle, var(--title-color, var(--color-primary)) 0%, transparent 70%);
  opacity: 0.18;
  border-radius: 50%;
  pointer-events: none;
}

.ach-title-badge {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  position: relative;
  z-index: 1;
}

.ach-title-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-lg);
  background: var(--title-color, var(--color-primary));
  color: var(--color-text-inverse);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 20px var(--title-color, rgba(196, 101, 42, 0.3));
}

.ach-title-icon i,
.ach-title-icon svg {
  width: 24px;
  height: 24px;
}

.ach-title-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ach-title-label {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  font-weight: 500;
}

.ach-title-name {
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--color-text-primary);
  font-family: var(--font-family-display);
  letter-spacing: -0.02em;
}

.ach-score-row {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
  position: relative;
  z-index: 1;
}

.ach-score-block {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex-shrink: 0;
}

.ach-score-num {
  font-size: var(--text-2xl);
  font-weight: 700;
  color: var(--color-primary);
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.ach-score-label {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
}

.ach-next-progress {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.ach-next-bar {
  height: 6px;
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.ach-next-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary-300), var(--color-primary));
  border-radius: var(--radius-full);
  transition: width 0.6s var(--ease-soft);
}

.ach-next-text {
  font-size: 11px;
  color: var(--color-text-tertiary);
  line-height: 1.3;
}

.ach-next-max {
  font-weight: 600;
  color: var(--color-primary);
}

/* === 稀有度统计 === */
.ach-rarity-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-sm);
  flex-shrink: 0;
}

.rarity-stat {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-md) var(--space-sm);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
  border-top: 3px solid var(--r-color, var(--color-border));
  transition: transform 0.2s var(--ease-soft);
}

.rarity-stat:active {
  transform: scale(0.97);
}

.rarity-stat-icon {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  color: var(--r-color, var(--color-text-tertiary));
  display: flex;
  align-items: center;
  justify-content: center;
}

.rarity-stat-icon i,
.rarity-stat-icon svg {
  width: 18px;
  height: 18px;
}

.rarity-stat-info {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.rarity-stat-count {
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--color-text-primary);
  font-variant-numeric: tabular-nums;
  line-height: 1.1;
}

.rarity-stat-total {
  color: var(--color-text-tertiary);
  font-weight: 500;
  font-size: 11px;
}

.rarity-stat-label {
  font-size: 10px;
  color: var(--color-text-tertiary);
  margin-top: 1px;
}

/* === 总进度 === */
.ach-overall {
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
  padding: var(--space-md);
  border: 1px solid var(--color-border-subtle);
  flex-shrink: 0;
}

.ach-overall-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-xs);
}

.ach-overall-text {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  font-weight: 500;
}

.ach-overall-percent {
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--color-primary);
  font-variant-numeric: tabular-nums;
}

.ach-overall-bar {
  height: 8px;
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.ach-overall-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary-300), var(--color-primary));
  border-radius: var(--radius-full);
  transition: width 0.6s var(--ease-soft);
}

/* === 分类筛选 === */
.ach-tabs {
  display: flex;
  gap: var(--space-xs);
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  padding-bottom: 4px;
  scrollbar-width: none;
  flex-shrink: 0;
}

.ach-tabs::-webkit-scrollbar {
  display: none;
}

.ach-tab {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px var(--space-md);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  font-weight: 500;
  transition: all 0.2s var(--ease-soft);
  cursor: pointer;
}

.ach-tab i,
.ach-tab svg {
  width: 14px;
  height: 14px;
}

.ach-tab-count {
  font-size: 10px;
  color: var(--color-text-tertiary);
  padding: 1px 6px;
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-full);
  font-weight: 600;
}

.ach-tab[data-active="true"] {
  background: var(--color-primary);
  color: var(--color-text-inverse);
  border-color: var(--color-primary);
}

.ach-tab[data-active="true"] .ach-tab-count {
  background: rgba(255, 255, 255, 0.2);
  color: var(--color-text-inverse);
}

/* === 成就网格 === */
.ach-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-md);
  flex-shrink: 0;
}

.ach-card {
  position: relative;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  padding: var(--space-lg) var(--space-md) var(--space-md);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
  border: 1px solid var(--color-border-subtle);
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  overflow: hidden;
  transition: transform 0.2s var(--ease-soft), box-shadow 0.2s var(--ease-soft);
  animation: ach-card-enter 0.4s var(--ease-soft) backwards;
  animation-delay: calc(var(--stagger-idx, 0) * 50ms);
}

@keyframes ach-card-enter {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.ach-card:active {
  transform: scale(0.97);
}

.ach-card.is-locked {
  opacity: 0.7;
}

.ach-card.is-hidden {
  background: var(--color-bg-tertiary);
}

/* 稀有度边框光效 */
.ach-card.rarity-rare {
  border-color: var(--r-color);
  box-shadow: var(--shadow-sm), 0 0 0 1px var(--r-color);
}

.ach-card.rarity-epic {
  border-color: var(--r-color);
  box-shadow: var(--shadow-sm), 0 0 0 1px var(--r-color), 0 4px 16px var(--r-glow);
}

.ach-card.rarity-legendary {
  border-color: var(--r-color);
  box-shadow: var(--shadow-sm), 0 0 0 1.5px var(--r-color), 0 6px 20px var(--r-glow);
}

.ach-card.rarity-legendary.is-locked {
  box-shadow: var(--shadow-sm);
  border-color: var(--color-border-subtle);
}

.ach-card.is-newly {
  animation: ach-card-enter 0.4s var(--ease-soft) backwards, ach-card-glow 2s ease-in-out infinite;
}

@keyframes ach-card-glow {
  0%, 100% { box-shadow: var(--shadow-sm), 0 0 0 1px var(--r-color), 0 4px 16px var(--r-glow); }
  50% { box-shadow: var(--shadow-sm), 0 0 0 2px var(--r-color), 0 8px 28px var(--r-glow); }
}

/* 稀有度顶部条 */
.ach-card-rarity-bar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--r-color, var(--color-border));
}

.ach-card.is-locked .ach-card-rarity-bar {
  background: var(--color-border);
  opacity: 0.5;
}

/* 徽章 */
.ach-card-badge {
  position: relative;
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: var(--space-xs);
}

.ach-card-ring {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 2px solid var(--r-color, var(--color-primary));
  opacity: 0.3;
}

.ach-card-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--r-color, var(--color-primary));
  color: var(--color-text-inverse);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px var(--r-glow, rgba(196, 101, 42, 0.3));
}

.ach-card.is-locked .ach-card-icon {
  background: var(--color-neutral-200);
  color: var(--color-text-tertiary);
  box-shadow: none;
}

.ach-card-icon i,
.ach-card-icon svg {
  width: 22px;
  height: 22px;
}

.ach-card-check {
  position: absolute;
  bottom: -2px;
  right: -2px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--state-success);
  color: var(--color-text-inverse);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--color-bg-secondary);
}

.ach-card-check i,
.ach-card-check svg {
  width: 10px;
  height: 10px;
}

/* 信息 */
.ach-card-info {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-height: 38px;
}

.ach-card-name {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
  line-height: 1.2;
}

.ach-card.is-locked .ach-card-name {
  color: var(--color-text-tertiary);
}

.ach-card-desc {
  font-size: 11px;
  color: var(--color-text-tertiary);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 进度 */
.ach-card-progress {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: var(--space-xs);
}

.ach-card-progress-bar {
  height: 4px;
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.ach-card-progress-fill {
  height: 100%;
  background: var(--color-primary);
  border-radius: var(--radius-full);
  transition: width 0.4s var(--ease-soft);
}

.ach-card-progress-text {
  font-size: 10px;
  color: var(--color-text-tertiary);
  text-align: center;
  font-variant-numeric: tabular-nums;
}

/* 解锁时间 */
.ach-card-unlocked {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 10px;
  color: var(--color-text-tertiary);
  margin-top: 2px;
}

.ach-card-unlocked i,
.ach-card-unlocked svg {
  width: 11px;
  height: 11px;
}

/* 积分 */
.ach-card-score {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-full);
  margin-top: 2px;
}

.ach-card-score i,
.ach-card-score svg {
  width: 11px;
  height: 11px;
}

/* 底部提示 */
.ach-footer-hint {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  padding: var(--space-lg) 0;
  color: var(--color-text-tertiary);
  font-size: var(--text-xs);
  flex-shrink: 0;
}

.ach-footer-hint i,
.ach-footer-hint svg {
  width: 14px;
  height: 14px;
  color: var(--color-primary-300);
}

/* === 详情弹层 === */
.ach-detail-card {
  position: relative;
  width: 100%;
  max-width: 340px;
  background: var(--color-bg-secondary);
  border-radius: var(--radius-xl);
  padding: var(--space-xl);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-md);
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.3), 0 0 0 2px var(--r-color, var(--color-primary));
  text-align: center;
}

.ach-detail-card.rarity-epic {
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.3), 0 0 0 2px var(--r-color), 0 0 32px var(--r-glow);
}

.ach-detail-card.rarity-legendary {
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.3), 0 0 0 2.5px var(--r-color), 0 0 40px var(--r-glow);
}

.ach-detail-close {
  position: absolute;
  top: var(--space-md);
  right: var(--space-md);
  width: 32px;
  height: 32px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-tertiary);
  background: var(--color-bg-tertiary);
  transition: transform 0.2s var(--ease-soft);
}

.ach-detail-close:active {
  transform: scale(0.92);
}

.ach-detail-close i,
.ach-detail-close svg {
  width: 18px;
  height: 18px;
}

.ach-detail-rarity-tag {
  display: inline-block;
  padding: 4px var(--space-md);
  border-radius: var(--radius-full);
  font-size: 11px;
  font-weight: 600;
  color: var(--color-text-inverse);
  letter-spacing: 0.02em;
}

.ach-detail-badge {
  position: relative;
  width: 88px;
  height: 88px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ach-detail-ring {
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  border: 2px solid var(--r-color, var(--color-primary));
  opacity: 0.4;
}

.ach-detail-icon {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-inverse);
  box-shadow: 0 8px 24px var(--r-glow, rgba(196, 101, 42, 0.3));
}

.ach-detail-icon i,
.ach-detail-icon svg {
  width: 34px;
  height: 34px;
}

.ach-detail-name {
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--color-text-primary);
  font-family: var(--font-family-display);
  letter-spacing: -0.02em;
}

.ach-detail-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.5;
  max-width: 260px;
}

.ach-detail-meta {
  display: flex;
  gap: var(--space-md);
  flex-wrap: wrap;
  justify-content: center;
}

.ach-detail-meta-item {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  padding: 4px var(--space-sm);
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-full);
}

.ach-detail-meta-item i,
.ach-detail-meta-item svg {
  width: 12px;
  height: 12px;
}

.ach-detail-progress {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ach-detail-progress-bar {
  height: 6px;
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.ach-detail-progress-fill {
  height: 100%;
  background: var(--color-primary);
  border-radius: var(--radius-full);
}

.ach-detail-progress-text {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  text-align: center;
  font-variant-numeric: tabular-nums;
}

.ach-detail-share {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  width: 100%;
  height: 44px;
  background: var(--color-primary);
  color: var(--color-text-inverse);
  border-radius: var(--radius-lg);
  font-size: var(--text-sm);
  font-weight: 600;
  margin-top: var(--space-xs);
  transition: transform 0.2s var(--ease-soft);
}

.ach-detail-share:active {
  transform: scale(0.98);
}

.ach-detail-share i,
.ach-detail-share svg {
  width: 16px;
  height: 16px;
}

/* 淡入 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s var(--ease-soft);
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 无滚动条 */
.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.no-scrollbar {
  scrollbar-width: none;
}

/* 暗色模式适配 */
:global([data-theme="dark"]) .ach-hero {
  background: linear-gradient(135deg, var(--color-bg-tertiary) 0%, var(--color-bg-secondary) 100%);
}

:global([data-theme="dark"]) .ach-hero-glow {
  opacity: 0.25;
}
</style>
