<template>
  <main id="page-body" class="profile-shell">
    <!-- Header -->
    <header class="profile-header">
      <h1 class="profile-header-title">个人中心</h1>
      <button class="profile-close-btn" @click="closeProfile" aria-label="关闭">
        <i data-lucide="x"></i>
      </button>
    </header>

    <!-- User Info Card -->
    <section class="profile-user-card">
      <div class="profile-avatar">
        {{ userName.charAt(0) }}
      </div>
      <div class="profile-user-name">{{ userName }}</div>
      <div class="profile-tags" v-if="identityTags.length">
        <span class="profile-tag" v-for="tag in identityTags" :key="tag">{{ identityLabel(tag) }}</span>
      </div>
    </section>

    <!-- Stats Grid -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-value">{{ streak }}<span class="stat-unit">天</span></div>
        <div class="stat-label">连续打卡</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{{ totalCheckIns }}<span class="stat-unit">次</span></div>
        <div class="stat-label">完成步骤</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{{ activePlansCount }}<span class="stat-unit">个</span></div>
        <div class="stat-label">活跃计划</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">{{ joinedDays }}<span class="stat-unit">天</span></div>
        <div class="stat-label">加入天数</div>
      </div>
    </div>

    <!-- Achievements Preview -->
    <section class="profile-section">
      <div class="ach-section-head">
        <div class="ach-section-head-left">
          <span class="profile-section-title">成就</span>
          <span class="ach-mini-title" v-if="currentTitleInfo">
            <i :data-lucide="currentTitleInfo.icon"></i>
            <span>{{ currentTitleInfo.title }}</span>
          </span>
        </div>
        <button class="ach-view-all" @click="goToAchievements">
          <span>{{ unlockedCount }}/{{ totalCount }}</span>
          <i data-lucide="chevron-right"></i>
        </button>
      </div>

      <!-- 积分进度条 -->
      <div class="ach-score-line" v-if="nextTitleInfo">
        <span class="ach-score-line-num">{{ totalScore }}<i data-lucide="star"></i></span>
        <div class="ach-score-line-bar">
          <div class="ach-score-line-fill" :style="{ width: nextTitlePercent + '%' }"></div>
        </div>
        <span class="ach-score-line-text">距「{{ nextTitleInfo.title }}」{{ nextTitleInfo.minScore - totalScore }}分</span>
      </div>
      <div class="ach-score-line ach-score-line--max" v-else-if="totalScore > 0">
        <span class="ach-score-line-num">{{ totalScore }}<i data-lucide="star"></i></span>
        <span class="ach-score-line-text ach-score-line-max-text">已达最高称号</span>
      </div>

      <div class="achievement-row no-scrollbar" v-if="unlockedAchievements.length">
        <div
          v-for="badge in displayBadges"
          :key="badge.id"
          class="badge-item"
          :class="['rarity-' + badge.rarity, { 'is-locked': !badge.unlocked, 'is-selected': selectedAchievement && selectedAchievement.id === badge.id }]"
          :style="{ '--r-color': badge.rarityColor, '--r-glow': badge.rarityGlow }"
          @click="selectAchievement(badge)"
        >
          <div class="badge-circle" :class="['rarity-' + badge.rarity, { 'is-locked': !badge.unlocked }]">
            <i :data-lucide="badge.unlocked ? badge.icon : (badge.hidden ? 'help-circle' : badge.icon)"></i>
            <span v-if="badge.unlocked" class="badge-check">
              <i data-lucide="check"></i>
            </span>
          </div>
          <span class="badge-label">{{ badge.unlocked ? badge.name : (badge.hidden ? '???' : badge.name) }}</span>
          <span v-if="badge.unlocked" class="badge-score" :style="{ color: badge.rarityColor }">+{{ badge.score }}</span>
        </div>
        <button class="badge-item badge-more" @click="goToAchievements">
          <div class="badge-circle badge-more-circle">
            <i data-lucide="layout-grid"></i>
          </div>
          <span class="badge-label">查看全部</span>
        </button>
      </div>

      <!-- 空状态：尚未解锁任何成就 -->
      <div v-else class="ach-empty-row" @click="goToAchievements">
        <div class="ach-empty-icon">
          <i data-lucide="trophy"></i>
        </div>
        <div class="ach-empty-text">
          <p class="ach-empty-title">还没有解锁成就</p>
          <p class="ach-empty-desc">完成任务即可解锁第一个成就</p>
        </div>
        <i data-lucide="chevron-right" class="ach-empty-arrow"></i>
      </div>

      <!-- 成就详情 -->
      <div v-if="selectedAchievement" class="achievement-detail" :class="'rarity-' + selectedAchievement.rarity" :style="{ '--r-color': selectedAchievement.rarityColor, '--r-glow': selectedAchievement.rarityGlow }">
        <div class="achievement-detail-header">
          <div class="achievement-detail-icon" :class="{ 'is-locked': !selectedAchievement.unlocked }" :style="{ background: selectedAchievement.unlocked ? selectedAchievement.rarityColor : 'var(--color-neutral-200)' }">
            <i :data-lucide="selectedAchievement.unlocked ? selectedAchievement.icon : (selectedAchievement.hidden ? 'help-circle' : selectedAchievement.icon)"></i>
          </div>
          <div>
            <p class="achievement-detail-name">{{ selectedAchievement.unlocked ? selectedAchievement.name : (selectedAchievement.hidden ? '神秘成就' : selectedAchievement.name) }}</p>
            <p class="achievement-detail-status">
              <span class="achievement-detail-rarity" :style="{ background: selectedAchievement.rarityColor }">{{ selectedAchievement.rarityLabel }}</span>
              <span>{{ selectedAchievement.unlocked ? '已解锁' : '未解锁' }}</span>
              <span v-if="selectedAchievement.unlocked && selectedAchievement.unlockedAt" class="achievement-detail-time">{{ formatUnlockTime(selectedAchievement.unlockedAt) }}</span>
            </p>
          </div>
        </div>
        <p class="achievement-detail-desc">{{ selectedAchievement.hidden && !selectedAchievement.unlocked ? '这是一枚隐藏成就，达成条件后会自动解锁' : selectedAchievement.desc }}</p>
        <div v-if="!selectedAchievement.unlocked && selectedAchievement.progressText" class="achievement-detail-progress">
          <div class="achievement-detail-progress-bar">
            <div class="achievement-detail-progress-fill" :style="{ width: selectedAchievement.progressPercent + '%' }"></div>
          </div>
          <span class="achievement-detail-progress-text">{{ selectedAchievement.progressText }}</span>
        </div>
        <button v-if="selectedAchievement.unlocked" class="achievement-detail-share" @click="shareAchievement(selectedAchievement)">
          <i data-lucide="share-2"></i>
          <span>分享</span>
        </button>
        <button class="achievement-detail-wall" @click="goToAchievements">
          <span>查看成就墙</span>
          <i data-lucide="arrow-right"></i>
        </button>
      </div>
    </section>

    <!-- Settings List -->
    <section class="profile-section">
      <div class="profile-section-title">设置</div>
      <div class="settings-groups">
        <!-- 计划组 -->
        <div class="settings-group">
          <p class="settings-group-title">计划</p>
          <div class="settings-group-card">
            <!-- Plan Management -->
            <div class="settings-item" @click="openPlanMenu">
              <span class="settings-icon"><i data-lucide="list"></i></span>
              <span class="settings-label">计划管理</span>
              <span class="settings-value">{{ planCount }} 个</span>
              <span class="settings-chevron">
                <i :data-lucide="expandedPlanMenu ? 'chevron-up' : 'chevron-down'"></i>
              </span>
            </div>

            <!-- Plan Menu (expandable) -->
            <div v-if="expandedPlanMenu" class="plan-menu">
              <div v-if="allPlans.length === 0" class="plan-menu-empty">
                暂无计划
              </div>
              <div
                v-for="(plan, idx) in allPlans"
                :key="plan.id"
                class="plan-menu-item"
              >
                <div class="plan-menu-item-info">
                  <span class="plan-menu-item-name">{{ plan.name }}</span>
                  <span v-if="plan.archived" class="plan-menu-item-tag">已归档</span>
                </div>
                <div class="plan-menu-item-actions">
                  <button class="plan-menu-btn" @click="startRename(plan.id)" aria-label="重命名">
                    <i data-lucide="edit-2"></i>
                  </button>
                  <button
                    v-if="!plan.archived"
                    class="plan-menu-btn"
                    @click="doArchive(plan.id)"
                    aria-label="归档"
                  >
                    <i data-lucide="archive"></i>
                  </button>
                  <button
                    v-else
                    class="plan-menu-btn"
                    @click="doUnarchive(plan.id)"
                    aria-label="取消归档"
                  >
                    <i data-lucide="archive-restore"></i>
                  </button>
                  <button
                    class="plan-menu-btn"
                    :disabled="idx === 0"
                    @click="doMoveUp(plan.id)"
                    aria-label="上移"
                  >
                    <i data-lucide="chevron-up"></i>
                  </button>
                  <button
                    class="plan-menu-btn"
                    :disabled="idx === allPlans.length - 1"
                    @click="doMoveDown(plan.id)"
                    aria-label="下移"
                  >
                    <i data-lucide="chevron-down"></i>
                  </button>
                  <button
                    class="plan-menu-btn plan-menu-btn--danger"
                    @click="confirmDeletePlan(plan.id)"
                    aria-label="删除"
                  >
                    <i data-lucide="trash-2"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 智能助手组 -->
        <div class="settings-group">
          <p class="settings-group-title">智能助手</p>
          <div class="settings-group-card">
            <!-- Notifications -->
            <div class="settings-item" @click="goToNotifSettings">
              <span class="settings-icon"><i data-lucide="bell"></i></span>
              <span class="settings-label">通知提醒</span>
              <span class="settings-value">{{ notifEnabled ? '已启用' : '未启用' }}</span>
              <span class="settings-chevron"><i data-lucide="chevron-right"></i></span>
            </div>
          </div>
        </div>

        <!-- 外观组 -->
        <div class="settings-group">
          <p class="settings-group-title">外观</p>
          <div class="settings-group-card">
            <!-- Dark Mode -->
            <div class="settings-item" @click="appStore.toggleDark()">
              <span class="settings-icon">
                <i :data-lucide="appStore.state.ui.dark ? 'moon' : 'sun'"></i>
              </span>
              <span class="settings-label">深色模式</span>
              <button
                class="ai-toggle"
                :data-on="appStore.state.ui.dark"
                @click.stop="appStore.toggleDark()"
                aria-label="切换深色模式"
              ></button>
            </div>
          </div>
        </div>

        <!-- 显示设置组 -->
        <div class="settings-group">
          <p class="settings-group-title">显示设置</p>
          <div class="settings-group-card">
            <!-- Font Size -->
            <div class="settings-item settings-item--font-size">
              <span class="settings-icon"><i data-lucide="type"></i></span>
              <span class="settings-label">字号</span>
              <div class="font-size-segment">
                <button
                  class="font-size-btn"
                  :data-active="(appStore.state.ui.fontSize || 'standard') === 'small'"
                  @click.stop="appStore.setFontSize('small')"
                  aria-label="小号字体"
                >小</button>
                <button
                  class="font-size-btn"
                  :data-active="(appStore.state.ui.fontSize || 'standard') === 'standard'"
                  @click.stop="appStore.setFontSize('standard')"
                  aria-label="标准字体"
                >标准</button>
                <button
                  class="font-size-btn"
                  :data-active="(appStore.state.ui.fontSize || 'standard') === 'large'"
                  @click.stop="appStore.setFontSize('large')"
                  aria-label="大号字体"
                >大</button>
              </div>
            </div>
          </div>
        </div>

        <!-- 数据管理组 -->
        <div class="settings-group">
          <p class="settings-group-title">数据管理</p>
          <div class="settings-group-card">
            <!-- Export -->
            <div class="settings-item" @click="exportData">
              <span class="settings-icon"><i data-lucide="download-cloud"></i></span>
              <span class="settings-label">导出数据</span>
              <span class="settings-chevron"><i data-lucide="chevron-right"></i></span>
            </div>

            <!-- Import -->
            <div class="settings-item" @click="triggerImport">
              <span class="settings-icon"><i data-lucide="upload-cloud"></i></span>
              <span class="settings-label">导入数据</span>
              <span class="settings-chevron"><i data-lucide="chevron-right"></i></span>
            </div>
          </div>
        </div>

        <!-- 关于组 -->
        <div class="settings-group">
          <p class="settings-group-title">关于</p>
          <div class="settings-group-card">
            <!-- 使用统计 -->
            <div class="settings-item" @click="activeModal = 'stats'">
              <span class="settings-icon"><i data-lucide="bar-chart-2"></i></span>
              <span class="settings-label">使用统计</span>
              <span class="settings-chevron"><i data-lucide="chevron-right"></i></span>
            </div>

            <!-- Install App -->
            <div v-if="isInstallable" class="settings-item" @click="doInstall">
              <span class="settings-icon"><i data-lucide="download"></i></span>
              <span class="settings-label">添加到主屏幕</span>
              <span class="settings-chevron"><i data-lucide="chevron-right"></i></span>
            </div>

            <!-- About -->
            <div class="settings-item" @click="activeModal = 'about'">
              <span class="settings-icon"><i data-lucide="info"></i></span>
              <span class="settings-label">关于 LifePilot</span>
              <span class="settings-chevron"><i data-lucide="chevron-right"></i></span>
            </div>

            <!-- Reset -->
            <div class="settings-item settings-item--danger" @click="activeModal = 'reset'">
              <span class="settings-icon settings-icon--danger">
                <i data-lucide="rotate-ccw"></i>
              </span>
              <span class="settings-label settings-label--danger">重置应用</span>
              <span class="settings-chevron"><i data-lucide="chevron-right"></i></span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Hidden file input -->
    <input
      ref="fileInputRef"
      type="file"
      accept=".json"
      style="display:none"
      @change="handleFileSelect"
    />

    <!-- ===== Stats Modal ===== -->
    <div v-if="activeModal === 'stats'" class="celebration-overlay" @click.self="activeModal = null">
      <div class="celebration-card celebration-card--stats">
        <div class="modal-header">
          <h2 class="modal-title">使用统计</h2>
          <button class="modal-close-btn" @click="activeModal = null" aria-label="关闭">
            <i data-lucide="x"></i>
          </button>
        </div>

        <!-- Hero：核心指标 -->
        <div class="stats-hero">
          <div class="stats-hero-main">
            <span class="stats-hero-num">{{ statsData.completedTasks }}</span>
            <span class="stats-hero-label">已完成任务</span>
          </div>
          <div class="stats-hero-ring" :style="ringStyle">
            <svg viewBox="0 0 80 80" class="ring-svg">
              <circle cx="40" cy="40" r="34" class="ring-track" />
              <circle
                cx="40" cy="40" r="34"
                class="ring-progress"
                :stroke-dasharray="RING_CIRCUMFERENCE"
                :stroke-dashoffset="ringOffset"
              />
            </svg>
            <div class="ring-text">
              <span class="ring-percent">{{ statsData.completionRate }}%</span>
              <span class="ring-label">完成率</span>
            </div>
          </div>
        </div>

        <!-- 概览网格 -->
        <div class="stats-overview-grid">
          <div class="stats-overview-item">
            <i data-lucide="calendar-days" class="stats-overview-icon"></i>
            <span class="stats-overview-value">{{ statsData.joinedDays }}</span>
            <span class="stats-overview-label">加入天数</span>
          </div>
          <div class="stats-overview-item">
            <i data-lucide="flame" class="stats-overview-icon"></i>
            <span class="stats-overview-value">{{ statsData.currentStreak }}</span>
            <span class="stats-overview-label">连续打卡</span>
          </div>
          <div class="stats-overview-item">
            <i data-lucide="trophy" class="stats-overview-icon"></i>
            <span class="stats-overview-value">{{ statsData.longestStreak }}</span>
            <span class="stats-overview-label">最长记录</span>
          </div>
          <div class="stats-overview-item">
            <i data-lucide="target" class="stats-overview-icon"></i>
            <span class="stats-overview-value">{{ statsData.activePlansCount }}</span>
            <span class="stats-overview-label">活跃计划</span>
          </div>
        </div>

        <!-- 详细指标 -->
        <div class="stats-section">
          <div class="stats-section-title">
            <i data-lucide="bar-chart-2"></i>
            <span>详细数据</span>
          </div>
          <div class="stats-detail-list">
            <div class="stats-detail-row">
              <span class="stats-detail-label">总任务数</span>
              <span class="stats-detail-value">{{ statsData.totalTasks }}</span>
            </div>
            <div class="stats-detail-row">
              <span class="stats-detail-label">总打卡次数</span>
              <span class="stats-detail-value">{{ statsData.totalCheckIns }}</span>
            </div>
            <div class="stats-detail-row">
              <span class="stats-detail-label">反思记录</span>
              <span class="stats-detail-value">{{ statsData.totalReflections }}</span>
            </div>
            <div class="stats-detail-row">
              <span class="stats-detail-label">日均完成</span>
              <span class="stats-detail-value">{{ statsData.avgPerDay }}</span>
            </div>
            <div class="stats-detail-row">
              <span class="stats-detail-label">本周完成</span>
              <span class="stats-detail-value">{{ statsData.weekTotal }}</span>
            </div>
            <div v-if="statsData.bestDay" class="stats-detail-row stats-detail-row--highlight">
              <span class="stats-detail-label">
                <i data-lucide="star"></i>
                最佳表现日
              </span>
              <span class="stats-detail-value">{{ statsData.bestDay }} · {{ statsData.bestDayCount }} 项</span>
            </div>
          </div>
        </div>

        <!-- 7 天活动图 -->
        <div class="stats-section">
          <div class="stats-section-title">
            <i data-lucide="trending-up"></i>
            <span>近 7 天活动</span>
          </div>
          <div class="stats-bar-chart">
            <div
              v-for="(d, i) in statsData.weeklyData"
              :key="i"
              class="stats-bar-col"
              :class="{ 'is-today': d.isToday, 'is-empty': d.count === 0 }"
            >
              <span class="stats-bar-count" v-if="d.count > 0">{{ d.count }}</span>
              <div
                class="stats-bar"
                :style="{ height: Math.max(4, (d.count / Math.max(1, weeklyMax)) * 64) + 'px' }"
              ></div>
              <span class="stats-bar-label">{{ d.weekday }}</span>
            </div>
          </div>
        </div>

        <!-- 月度热力图 -->
        <div class="stats-section">
          <div class="stats-section-title">
            <i data-lucide="grid"></i>
            <span>近 30 天热力图</span>
          </div>
          <div class="stats-heatmap">
            <div
              v-for="(d, i) in statsData.heatmapData"
              :key="i"
              class="heatmap-cell"
              :class="heatmapLevelClass(d.count)"
              :title="d.date + ': ' + d.count + ' 项'"
            >
              <span class="heatmap-day">{{ d.day }}</span>
            </div>
          </div>
          <div class="heatmap-legend">
            <span>少</span>
            <div class="heatmap-legend-cells">
              <span class="heatmap-cell heatmap-cell--0"></span>
              <span class="heatmap-cell heatmap-cell--1"></span>
              <span class="heatmap-cell heatmap-cell--2"></span>
              <span class="heatmap-cell heatmap-cell--3"></span>
              <span class="heatmap-cell heatmap-cell--4"></span>
            </div>
            <span>多</span>
          </div>
        </div>

        <!-- 计划进度 -->
        <div v-if="statsData.planProgress.length > 0" class="stats-section">
          <div class="stats-section-title">
            <i data-lucide="list"></i>
            <span>计划进度</span>
          </div>
          <div class="stats-plan-list">
            <div
              v-for="p in statsData.planProgress"
              :key="p.id"
              class="stats-plan-card"
              :class="{ 'is-archived': p.archived }"
            >
              <div class="stats-plan-card-head">
                <i :data-lucide="p.icon" class="stats-plan-icon"></i>
                <span class="stats-plan-name">{{ p.name }}</span>
                <span v-if="p.archived" class="stats-plan-tag">归档</span>
                <span class="stats-plan-percent">{{ p.percent }}%</span>
              </div>
              <div class="stats-plan-bar">
                <div
                  class="stats-plan-bar-fill"
                  :style="{ width: p.percent + '%' }"
                ></div>
              </div>
              <div class="stats-plan-card-foot">
                <span>{{ p.doneCount }}/{{ p.totalCount }} 任务</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ===== About Modal ===== -->
    <div v-if="activeModal === 'about'" class="celebration-overlay" @click.self="activeModal = null">
      <div class="celebration-card">
        <div class="modal-header">
          <h2 class="modal-title">关于 LifePilot</h2>
          <button class="modal-close-btn" @click="activeModal = null" aria-label="关闭">
            <i data-lucide="x"></i>
          </button>
        </div>
        <div class="about-logo">
          <i data-lucide="compass"></i>
        </div>
        <p class="about-desc">
          LifePilot 是你的个人成长引航员。通过对话帮你把模糊的改变意愿，拆解成每天可以做到的微步骤，陪伴你从一小步走向更好的自己。
        </p>
        <div class="modal-actions modal-actions--column">
          <button class="modal-secondary-btn" @click="activeModal = 'stats'">
            <i data-lucide="bar-chart-2"></i>
            <span>使用统计</span>
          </button>
          <button class="modal-secondary-btn" @click="activeModal = 'diag'">
            <i data-lucide="stethoscope"></i>
            <span>诊断信息</span>
          </button>
        </div>
      </div>
    </div>

    <!-- ===== Diagnostics Modal ===== -->
    <div v-if="activeModal === 'diag'" class="celebration-overlay" @click.self="activeModal = null">
      <div class="celebration-card celebration-card--diag">
        <div class="modal-header">
          <h2 class="modal-title">诊断信息</h2>
          <button class="modal-close-btn" @click="activeModal = null" aria-label="关闭">
            <i data-lucide="x"></i>
          </button>
        </div>
        <div v-if="errorLog.length === 0" class="diag-empty">
          <i data-lucide="check-circle"></i>
          <span>暂无错误记录</span>
        </div>
        <div v-else class="diag-list">
          <div v-for="(err, i) in errorLog" :key="i" class="diag-item">
            <div class="diag-item-source">{{ err.source }}</div>
            <div class="diag-item-msg">{{ err.message }}</div>
            <div class="diag-item-time">{{ err.time }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- ===== Rename Modal ===== -->
    <div v-if="activeModal === 'rename'" class="celebration-overlay" @click.self="activeModal = null">
      <div class="celebration-card">
        <div class="modal-header">
          <h2 class="modal-title">重命名计划</h2>
          <button class="modal-close-btn" @click="activeModal = null" aria-label="关闭">
            <i data-lucide="x"></i>
          </button>
        </div>
        <div class="ai-form-group">
          <input
            v-model="renameText"
            class="ai-form-input"
            type="text"
            placeholder="计划名称"
          />
        </div>
        <div class="modal-actions">
          <button class="modal-cancel-btn" @click="activeModal = null">取消</button>
          <button class="modal-save-btn" @click="confirmRename">确认</button>
        </div>
      </div>
    </div>

    <!-- ===== Delete Confirm Modal ===== -->
    <div v-if="activeModal === 'delete'" class="celebration-overlay" @click.self="activeModal = null">
      <div class="celebration-card">
        <div class="modal-header">
          <h2 class="modal-title">删除计划</h2>
        </div>
        <p class="modal-confirm-text">确定要删除这个计划吗？此操作不可撤销。</p>
        <div class="modal-actions">
          <button class="modal-cancel-btn" @click="activeModal = null">取消</button>
          <button class="modal-danger-btn" @click="doDeletePlan">删除</button>
        </div>
      </div>
    </div>

    <!-- ===== Import Confirm Modal ===== -->
    <div v-if="activeModal === 'import'" class="celebration-overlay" @click.self="activeModal = null">
      <div class="celebration-card">
        <div class="modal-header">
          <h2 class="modal-title">导入数据</h2>
        </div>
        <p class="modal-confirm-text">导入将覆盖当前所有数据，确定继续吗？</p>
        <div class="modal-actions">
          <button class="modal-cancel-btn" @click="activeModal = null">取消</button>
          <button class="modal-save-btn" @click="confirmImport">导入</button>
        </div>
      </div>
    </div>

    <!-- ===== Reset Confirm Modal ===== -->
    <div v-if="activeModal === 'reset'" class="celebration-overlay" @click.self="activeModal = null">
      <div class="celebration-card">
        <div class="modal-header">
          <h2 class="modal-title">重置应用</h2>
        </div>
        <p class="modal-confirm-text">这将清除所有数据并恢复到初始状态，确定继续吗？</p>
        <div class="modal-actions">
          <button class="modal-cancel-btn" @click="activeModal = null">取消</button>
          <button class="modal-danger-btn" @click="confirmReset">重置</button>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAppStore } from '../stores/app'
import { usePWA } from '../composables/usePWA'
import { useHaptics } from '../composables/useHaptics'
import {
  achievements as allAchievements,
  RARITY,
  CATEGORIES,
  getCurrentTitle,
  getNextTitle,
  checkAchievements
} from '../data/achievements'
import { todayStr } from '../utils/date'

const appStore = useAppStore()
const haptics = useHaptics()
const { isInstallable, isInstalled, installApp } = usePWA()

const activeModal = ref(null)
const expandedPlanMenu = ref(false)
const fileInputRef = ref(null)
const importText = ref('')
const renameTarget = ref(null)
const renameText = ref('')
const deleteTarget = ref(null)

// ===== Computed =====
const userName = computed(() => {
  const user = appStore.state.user
  return (user && user.name) || '探索者'
})

const currentStreak = computed(() => {
  const user = appStore.state.user
  return (user && user.streak) || 0
})

const joinedDays = computed(() => {
  const user = appStore.state.user
  if (!user || !user.joinedAt) return 0
  return Math.max(0, Math.floor((Date.now() - user.joinedAt) / (1000 * 60 * 60 * 24)))
})

const aiEnabled = computed(() => true)

const notifEnabled = computed(() => {
  const c = appStore.state.notifications || {}
  return !!c.enabled && c.permission === 'granted'
})

const allPlans = computed(() => appStore.state.plans || [])
const planCount = computed(() => allPlans.value.length)

const unlockedAchievements = computed(() => {
  return mergedAchievements.value.filter(a => a.unlocked)
})

const identityTags = computed(() => appStore.state.identityTags || [])

function identityLabel(key) {
  const map = { career: '职场人', learner: '学习者', health: '健康派', habit: '习惯控', relation: '社交家', emotion: '感性人' }
  return map[key] || key
}

const streak = computed(() => appStore.state.user?.streak || 0)
const totalCheckIns = computed(() => appStore.state.user?.totalCheckIns || 0)
const activePlansCount = computed(() => appStore.activePlans.length)

// 合并成就定义与 state 解锁状态
const mergedAchievements = computed(() => {
  const stateList = appStore.state.achievements || []
  return allAchievements.map(def => {
    const s = stateList.find(a => a.id === def.id) || {}
    const rInfo = RARITY[def.rarity] || RARITY.common
    const unlocked = !!s.unlocked
    // 解析进度
    let progressText = null
    let progressPercent = 0
    if (!unlocked && typeof s.progress === 'string') {
      const m = s.progress.match(/^(\d+)\s*\/\s*(\d+)$/)
      if (m) {
        const cur = parseInt(m[1], 10)
        const total = parseInt(m[2], 10)
        progressText = `${cur}/${total}`
        progressPercent = total > 0 ? Math.round((cur / total) * 100) : 0
      }
    }
    return {
      id: def.id,
      name: def.name,
      label: def.name,
      icon: def.icon,
      desc: def.desc,
      rarity: def.rarity,
      rarityColor: rInfo.color,
      rarityGlow: rInfo.glow,
      rarityLabel: rInfo.label,
      score: rInfo.score,
      category: def.category,
      hidden: def.hidden,
      chain: def.chain,
      chainOrder: def.chainOrder,
      unlocked,
      unlockedAt: s.unlockedAt || null,
      progressText,
      progressPercent
    }
  })
})

const totalCount = computed(() => mergedAchievements.value.length)
const unlockedCount = computed(() => mergedAchievements.value.filter(a => a.unlocked).length)
const totalScore = computed(() => appStore.state.achievementScore || 0)

const currentTitleInfo = computed(() => getCurrentTitle(totalScore.value))
const nextTitleInfo = computed(() => getNextTitle(totalScore.value))

const nextTitlePercent = computed(() => {
  if (!nextTitleInfo.value) return 100
  const cur = currentTitleInfo.value.minScore || 0
  const next = nextTitleInfo.value.minScore
  if (next <= cur) return 100
  return Math.min(100, Math.round(((totalScore.value - cur) / (next - cur)) * 100))
})

// Profile 展示的 badges：已解锁的 + 接近解锁的（最多 8 个），按解锁时间倒序
const displayBadges = computed(() => {
  const unlocked = mergedAchievements.value.filter(a => a.unlocked)
  // 按解锁时间倒序（最新在前）
  unlocked.sort((a, b) => (b.unlockedAt || 0) - (a.unlockedAt || 0))
  return unlocked.slice(0, 8)
})

const achievements = mergedAchievements

const selectedAchievement = ref(null)

function selectAchievement(a) {
  haptics.light()
  selectedAchievement.value = selectedAchievement.value?.id === a.id ? null : a
}

function goToAchievements() {
  haptics.select()
  appStore.goTo('achievements')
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

function shareAchievement(ach) {
  haptics.select()
  const text = `我在 LifePilot 解锁了「${ach.name}」成就（${ach.rarityLabel}），+${ach.score} 积分！`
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

const errorLog = computed(() => appStore.state.errorLog || [])

const statsData = computed(() => {
  const plans = appStore.state.plans || []
  let totalTasks = 0
  let completedTasks = 0
  const dailyCountMap = {} // dateStr -> count

  for (const plan of plans) {
    for (const phase of plan.phases || []) {
      for (const ms of phase.milestones || []) {
        for (const t of ms.subTasks || []) {
          totalTasks++
          if (t.status === 'done') {
            completedTasks++
            if (t.completedAt) {
              const ds = todayStr(new Date(t.completedAt))
              dailyCountMap[ds] = (dailyCountMap[ds] || 0) + 1
            }
          }
        }
      }
    }
  }

  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
  const currentStreak = (appStore.state.user && appStore.state.user.streak) || 0
  const totalCheckIns = (appStore.state.user && appStore.state.user.totalCheckIns) || 0
  const totalReflections = (appStore.state.reflections || []).length
  const activePlansCount = plans.filter(p => !p.archived).length
  const archivedPlansCount = plans.filter(p => p.archived).length

  // 7 天活动
  const weeklyData = []
  let weekTotal = 0
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const dateStr = todayStr(d)
    const count = dailyCountMap[dateStr] || 0
    weekTotal += count
    const weekday = ['日', '一', '二', '三', '四', '五', '六'][d.getDay()]
    weeklyData.push({ date: dateStr, count, weekday, isToday: i === 0 })
  }

  // 最长 streak（粗略：从 dailyCountMap 连续天数）
  let longestStreak = 0
  if (Object.keys(dailyCountMap).length > 0) {
    const sortedDates = Object.keys(dailyCountMap).sort()
    let run = 1
    for (let i = 1; i < sortedDates.length; i++) {
      const prev = new Date(sortedDates[i - 1])
      const curr = new Date(sortedDates[i])
      const diff = (curr - prev) / (1000 * 60 * 60 * 24)
      if (Math.round(diff) === 1) {
        run++
      } else {
        if (run > longestStreak) longestStreak = run
        run = 1
      }
    }
    if (run > longestStreak) longestStreak = run
  }
  if (currentStreak > longestStreak) longestStreak = currentStreak

  // 最佳表现日
  let bestDay = null
  let bestDayCount = 0
  for (const [d, c] of Object.entries(dailyCountMap)) {
    if (c > bestDayCount) {
      bestDayCount = c
      bestDay = d
    }
  }

  // 平均每日（基于加入天数）
  const avgPerDay = joinedDays.value > 0
    ? (completedTasks / joinedDays.value).toFixed(1)
    : '0.0'

  const planProgress = plans.map(p => {
    // 计算各计划的真实完成率
    let pTotal = 0, pDone = 0
    for (const phase of p.phases || []) {
      for (const ms of phase.milestones || []) {
        for (const t of ms.subTasks || []) {
          pTotal++
          if (t.status === 'done') pDone++
        }
      }
    }
    return {
      id: p.id,
      name: p.name,
      icon: p.icon || 'compass',
      percent: pTotal > 0 ? Math.round((pDone / pTotal) * 100) : (p.progressPercent || 0),
      archived: p.archived,
      doneCount: pDone,
      totalCount: pTotal
    }
  })

  // 30 天热力图数据
  const heatmapData = []
  for (let i = 29; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const dateStr = todayStr(d)
    const count = dailyCountMap[dateStr] || 0
    heatmapData.push({ date: dateStr, count, day: d.getDate() })
  }

  return {
    joinedDays: joinedDays.value,
    totalPlans: plans.length,
    activePlansCount,
    archivedPlansCount,
    completionRate,
    currentStreak,
    longestStreak,
    totalTasks,
    completedTasks,
    totalCheckIns,
    totalReflections,
    weeklyData,
    weekTotal,
    avgPerDay,
    bestDay,
    bestDayCount,
    planProgress,
    heatmapData,
    heatmapMax: Math.max(1, ...Object.values(dailyCountMap || { 0: 0 }))
  }
})

const weeklyMax = computed(() => {
  const data = statsData.value.weeklyData || []
  return data.reduce((max, d) => Math.max(max, d.count), 0)
})

// SVG 圆形进度环
const RING_RADIUS = 34
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS // ~213.6
const ringOffset = computed(() => {
  const pct = Math.max(0, Math.min(100, statsData.value.completionRate || 0))
  return RING_CIRCUMFERENCE * (1 - pct / 100)
})
const ringStyle = computed(() => ({
  '--ring-color': statsData.value.completionRate >= 80
    ? 'var(--state-success)'
    : statsData.value.completionRate >= 40
      ? 'var(--color-primary)'
      : 'var(--color-primary-300)'
}))

function heatmapLevelClass(count) {
  if (count === 0) return 'heatmap-cell--0'
  if (count === 1) return 'heatmap-cell--1'
  if (count <= 3) return 'heatmap-cell--2'
  if (count <= 5) return 'heatmap-cell--3'
  return 'heatmap-cell--4'
}

// ===== Navigation =====
function closeProfile() {
  appStore.goTo('home')
}

// ===== 通知子页面跳转 =====
function goToAISettings() {
  appStore.goTo('ai-settings')
}

function goToNotifSettings() {
  appStore.goTo('notif-settings')
}

// ===== Data Export/Import =====
function exportData() {
  appStore.exportData()
}

function triggerImport() {
  if (fileInputRef.value) {
    fileInputRef.value.click()
  }
}

function handleFileSelect(e) {
  const file = e.target.files && e.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (ev) => {
    importText.value = String(ev.target.result || '')
    activeModal.value = 'import'
  }
  reader.onerror = () => {
    appStore.toast('读取文件失败', 'error')
  }
  reader.readAsText(file)
  e.target.value = ''
}

function confirmImport() {
  if (!importText.value) return
  const success = appStore.importData(importText.value)
  if (success) {
    activeModal.value = null
    importText.value = ''
  }
}

// ===== Plan Management =====
function openPlanMenu() {
  expandedPlanMenu.value = !expandedPlanMenu.value
}

function startRename(planId) {
  const plan = appStore.state.plans.find(p => p.id === planId)
  if (!plan) return
  renameTarget.value = planId
  renameText.value = plan.name
  activeModal.value = 'rename'
}

function confirmRename() {
  if (!renameTarget.value || !renameText.value.trim()) return
  appStore.renamePlan(renameTarget.value, renameText.value.trim())
  appStore.toast('已重命名', 'success')
  activeModal.value = null
  renameTarget.value = null
  renameText.value = ''
}

function doArchive(planId) {
  appStore.archivePlan(planId)
  appStore.toast('已归档', 'success')
}

function doUnarchive(planId) {
  appStore.unarchivePlan(planId)
  appStore.toast('已取消归档', 'success')
}

function doMoveUp(planId) {
  appStore.movePlanPriority(planId, 'up')
}

function doMoveDown(planId) {
  appStore.movePlanPriority(planId, 'down')
}

function confirmDeletePlan(planId) {
  deleteTarget.value = planId
  activeModal.value = 'delete'
}

function doDeletePlan() {
  if (!deleteTarget.value) return
  appStore.deletePlan(deleteTarget.value)
  appStore.toast('已删除', 'success')
  activeModal.value = null
  deleteTarget.value = null
}

// ===== Reset =====
function confirmReset() {
  appStore.resetApp()
  appStore.toast('应用已重置', 'success')
  activeModal.value = null
  appStore.goTo('onboarding')
}

// ===== PWA Install =====
async function doInstall() {
  const result = await installApp()
  if (result) {
    appStore.toast('已添加到主屏幕', 'success')
  } else {
    appStore.toast('安装被取消', 'info')
  }
}

// ===== Init =====
onMounted(() => {
  const newlyUnlocked = checkAchievements(appStore.state)
  if (newlyUnlocked.length > 0) {
    appStore.persist()
  }
})
</script>

<style scoped>
/* === Shell === */
.profile-shell {
  padding: 0 0 var(--space-xl);
}

/* === Header === */
.profile-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-lg) var(--space-lg) var(--space-md);
}

.profile-header-title {
  font-size: var(--text-base);
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--color-text-primary);
}

.profile-close-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: background 0.2s var(--ease-soft);
}

.profile-close-btn:hover {
  background: var(--color-bg-tertiary);
}

.profile-close-btn svg,
.profile-close-btn i {
  width: 20px;
  height: 20px;
}

/* === User Card === */
.profile-user-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-xs);
  padding: var(--space-xl) var(--space-lg) var(--space-lg);
  background: linear-gradient(180deg, var(--color-bg-secondary) 0%, var(--color-bg-tertiary) 100%);
  border: 1px solid var(--color-border-subtle);
  border-radius: 0 0 var(--radius-lg) var(--radius-lg);
}

.profile-avatar {
  flex-shrink: 0;
  width: 64px;
  height: 64px;
  border-radius: var(--radius-full);
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-300));
  color: var(--color-text-inverse);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-xl);
  font-weight: 600;
}

.profile-user-name {
  font-size: var(--text-xl);
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--color-text-primary);
  margin-top: var(--space-xs);
}

.profile-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
  justify-content: center;
  margin-top: var(--space-sm);
}

.profile-tag {
  padding: 2px 10px;
  border-radius: var(--radius-full);
  background: var(--color-primary-100);
  color: var(--color-primary-700);
  font-size: var(--text-xs);
  font-weight: 500;
}

/* === Stats Grid === */
.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-sm);
  padding: var(--space-md) var(--space-lg);
}

.stat-card {
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-top: 2px solid var(--color-primary-200);
  border-radius: var(--radius-md);
  padding: var(--space-md) var(--space-lg);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.stat-value {
  font-size: var(--text-2xl);
  font-weight: 700;
  color: var(--color-primary);
  font-variant-numeric: tabular-nums;
  line-height: 1;
}

.stat-unit {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  font-weight: 400;
  margin-left: 2px;
}

.stat-label {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  margin-top: var(--space-xs);
}

/* === Section === */
.profile-section {
  margin: 0 0 var(--space-lg);
}

.profile-section-title {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-secondary);
  padding: var(--space-lg) var(--space-lg) var(--space-sm);
  margin: 0;
}

/* === Achievements === */
.ach-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-lg) var(--space-lg) var(--space-sm);
}

.ach-section-head-left {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.ach-mini-title {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px var(--space-sm);
  background: var(--color-primary-subtle);
  color: var(--color-primary);
  border-radius: var(--radius-full);
  font-size: 11px;
  font-weight: 600;
}

.ach-mini-title i,
.ach-mini-title svg {
  width: 12px;
  height: 12px;
}

.ach-view-all {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px var(--space-sm);
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-text-secondary);
  font-variant-numeric: tabular-nums;
  transition: background 0.2s var(--ease-soft);
}

.ach-view-all:hover {
  background: var(--color-border);
}

.ach-view-all i,
.ach-view-all svg {
  width: 14px;
  height: 14px;
}

/* 积分进度条 */
.ach-score-line {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin: 0 var(--space-lg) var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border-subtle);
}

.ach-score-line-num {
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--color-primary);
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}

.ach-score-line-num i,
.ach-score-line-num svg {
  width: 12px;
  height: 12px;
  color: var(--color-primary-300);
}

.ach-score-line-bar {
  flex: 1;
  height: 5px;
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.ach-score-line-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary-300), var(--color-primary));
  border-radius: var(--radius-full);
  transition: width 0.6s var(--ease-soft);
}

.ach-score-line-text {
  font-size: 11px;
  color: var(--color-text-tertiary);
  flex-shrink: 0;
  white-space: nowrap;
}

.ach-score-line--max {
  background: var(--color-primary-subtle);
}

.ach-score-line-max-text {
  color: var(--color-primary);
  font-weight: 600;
}

/* Badge Row */
.achievement-row {
  display: flex;
  gap: var(--space-lg);
  overflow-x: auto;
  padding: var(--space-sm) var(--space-lg) var(--space-md);
  scroll-snap-type: x mandatory;
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.achievement-row::-webkit-scrollbar {
  display: none;
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}

.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.badge-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-xs);
  flex-shrink: 0;
  scroll-snap-align: start;
  cursor: pointer;
  transition: transform 0.2s var(--ease-soft);
}

.badge-item:active {
  transform: scale(0.95);
}

.badge-item.is-selected .badge-circle {
  box-shadow: 0 0 0 3px var(--r-color, var(--color-primary));
}

/* 稀有度边框光效 */
.badge-item.rarity-rare .badge-circle {
  border-color: var(--r-color);
  box-shadow: 0 2px 8px var(--r-glow);
}

.badge-item.rarity-epic .badge-circle {
  border-color: var(--r-color);
  box-shadow: 0 2px 12px var(--r-glow);
}

.badge-item.rarity-legendary .badge-circle {
  border-color: var(--r-color);
  box-shadow: 0 4px 16px var(--r-glow);
}

.badge-circle {
  position: relative;
  width: 56px;
  height: 56px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: var(--r-color, var(--color-primary));
  color: var(--color-text-inverse);
  border: 2px solid var(--r-color, var(--color-primary));
  transition: box-shadow 0.2s var(--ease-soft);
}

.badge-circle.is-locked {
  background: var(--color-neutral-100);
  border-color: var(--color-border-subtle);
  color: var(--color-text-tertiary);
  opacity: 0.5;
  box-shadow: none;
}

.badge-circle svg,
.badge-circle i {
  width: 24px;
  height: 24px;
}

.badge-check {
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

.badge-check i,
.badge-check svg {
  width: 10px;
  height: 10px;
}

.badge-label {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  white-space: nowrap;
  max-width: 60px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.badge-item.is-locked .badge-label {
  color: var(--color-text-tertiary);
  opacity: 0.5;
}

.badge-score {
  font-size: 10px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

/* 查看全部 badge */
.badge-more .badge-more-circle {
  background: var(--color-bg-tertiary);
  border: 2px dashed var(--color-border);
  color: var(--color-text-tertiary);
  box-shadow: none;
}

.badge-more .badge-label {
  color: var(--color-text-tertiary);
}

/* 空状态 */
.ach-empty-row {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  margin: 0 var(--space-lg) var(--space-sm);
  padding: var(--space-lg);
  background: var(--color-bg-secondary);
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: background 0.2s var(--ease-soft);
}

.ach-empty-row:hover {
  background: var(--color-bg-tertiary);
}

.ach-empty-row:active {
  transform: scale(0.99);
}

.ach-empty-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  background: var(--color-primary-subtle);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ach-empty-icon i,
.ach-empty-icon svg {
  width: 20px;
  height: 20px;
}

.ach-empty-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ach-empty-title {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
}

.ach-empty-desc {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
}

.ach-empty-arrow {
  width: 16px;
  height: 16px;
  color: var(--color-text-tertiary);
}

/* === Settings List === */
.profile-settings-list {
  margin: 0 var(--space-lg);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border-subtle);
  overflow: hidden;
}

.settings-item {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
  height: 48px;
  padding: 0 var(--space-lg);
  border-bottom: 1px solid var(--color-border-subtle);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background 0.12s ease;
}

.settings-item:last-child {
  border-bottom: none;
}

.settings-item:active {
  background: var(--color-bg-tertiary);
}

.settings-icon {
  width: 20px;
  height: 20px;
  color: var(--color-text-secondary);
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.settings-icon svg,
.settings-icon i {
  width: 20px;
  height: 20px;
}

.settings-label {
  flex: 1 1 0%;
  min-width: 0;
  font-size: var(--text-base);
  color: var(--color-text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.settings-value {
  font-size: var(--text-sm);
  color: var(--color-text-tertiary);
  flex-shrink: 0;
}

.settings-chevron {
  width: 16px;
  height: 16px;
  color: var(--color-text-tertiary);
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.settings-chevron svg,
.settings-chevron i {
  width: 16px;
  height: 16px;
}

.settings-item--danger .settings-label--danger,
.settings-item--danger .settings-icon--danger {
  color: var(--state-error);
}

/* === Plan Menu === */
.plan-menu {
  background: var(--color-bg-tertiary);
  border-bottom: 1px solid var(--color-border-subtle);
  padding: var(--space-sm) var(--space-lg);
}

.plan-menu-empty {
  padding: var(--space-md);
  text-align: center;
  font-size: var(--text-sm);
  color: var(--color-text-tertiary);
}

.plan-menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-sm) 0;
  border-bottom: 1px solid var(--color-border-subtle);
}

.plan-menu-item:last-child {
  border-bottom: none;
}

.plan-menu-item-info {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  min-width: 0;
  flex: 1 1 0%;
}

.plan-menu-item-name {
  font-size: var(--text-sm);
  color: var(--color-text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.plan-menu-item-tag {
  flex-shrink: 0;
  font-size: 10px;
  padding: 2px 6px;
  background: var(--color-neutral-300);
  color: var(--color-text-inverse);
  border-radius: var(--radius-full);
}

.plan-menu-item-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.plan-menu-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: var(--radius-sm);
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: background 0.2s var(--ease-soft), color 0.2s var(--ease-soft);
}

.plan-menu-btn:hover {
  background: var(--color-bg-secondary);
  color: var(--color-text-primary);
}

.plan-menu-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.plan-menu-btn--danger:hover {
  background: var(--state-error);
  color: var(--color-text-inverse);
}

.plan-menu-btn svg,
.plan-menu-btn i {
  width: 16px;
  height: 16px;
}

/* === Modal === */
.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-md);
}

.modal-title {
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--color-text-primary);
}

.modal-close-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: var(--radius-sm);
  color: var(--color-text-tertiary);
  cursor: pointer;
  transition: background 0.2s var(--ease-soft);
}

.modal-close-btn:hover {
  background: var(--color-bg-tertiary);
  color: var(--color-text-primary);
}

.modal-close-btn svg,
.modal-close-btn i {
  width: 18px;
  height: 18px;
}

.modal-actions {
  display: flex;
  width: 100%;
  gap: var(--space-sm);
  margin-top: var(--space-md);
}

.modal-actions--column {
  flex-direction: column;
}

.modal-cancel-btn {
  flex: 1 1 0%;
  height: 44px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s var(--ease-soft),
    border-color 0.2s var(--ease-soft);
}

.modal-cancel-btn:hover {
  background: var(--color-bg-tertiary);
  border-color: var(--color-border);
}

.modal-cancel-btn:active {
  transform: scale(0.98);
}

.modal-save-btn {
  flex: 1 1 0%;
  height: 44px;
  border-radius: var(--radius-md);
  background: var(--color-primary);
  color: var(--color-text-inverse);
  font-size: var(--text-sm);
  font-weight: 600;
  letter-spacing: -0.01em;
  cursor: pointer;
  transition: transform 0.2s var(--ease-soft),
    box-shadow 0.2s var(--ease-soft),
    background 0.2s var(--ease-soft);
}

.modal-save-btn--sm {
  flex: none;
  padding: 0 var(--space-lg);
  height: 32px;
  font-size: var(--text-xs);
}

.modal-save-btn:hover {
  transform: translateY(-1px);
  background: var(--color-primary-hover, var(--color-primary-400));
  box-shadow: var(--shadow-md);
}

.modal-save-btn:active {
  transform: scale(0.98);
  box-shadow: none;
}

.modal-save-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.modal-danger-btn {
  flex: 1 1 0%;
  height: 44px;
  border-radius: var(--radius-md);
  background: var(--state-error);
  color: var(--color-text-inverse);
  font-size: var(--text-sm);
  font-weight: 600;
  letter-spacing: -0.01em;
  cursor: pointer;
  transition: transform 0.2s var(--ease-soft),
    box-shadow 0.2s var(--ease-soft),
    background 0.2s var(--ease-soft);
}

.modal-danger-btn:hover {
  transform: translateY(-1px);
  background: var(--color-danger);
  box-shadow: var(--shadow-md);
}

.modal-danger-btn:active {
  transform: scale(0.98);
  box-shadow: none;
}

.modal-secondary-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  width: 100%;
  height: 44px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s var(--ease-soft),
    border-color 0.2s var(--ease-soft);
}

.modal-secondary-btn:hover {
  background: var(--color-bg-tertiary);
  border-color: var(--color-primary-200);
}

.modal-secondary-btn:active {
  transform: scale(0.98);
}

.modal-secondary-btn svg,
.modal-secondary-btn i {
  width: 16px;
  height: 16px;
}

.modal-confirm-text {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.6;
}

/* === AI Security Tip === */
.ai-security-tip {
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  background: var(--color-warning-bg);
  border-radius: var(--radius-md);
  font-size: var(--text-xs);
  color: var(--state-warning);
  line-height: 1.5;
}

.ai-security-tip svg,
.ai-security-tip i {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  margin-top: 1px;
}

/* === AI Form Row === */
.ai-form-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-xs) 0;
}

/* === Notif Permission === */
.notif-permission-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
}

.notif-permission-status {
  font-size: var(--text-sm);
  padding: 4px var(--space-md);
  border-radius: var(--radius-full);
  background: var(--color-bg-tertiary);
  color: var(--color-text-secondary);
}

.notif-permission--granted {
  background: var(--color-success-bg);
  color: var(--state-success);
}

.notif-permission--denied {
  background: var(--color-danger-bg);
  color: var(--state-error);
}

/* === About === */
.about-logo {
  width: 64px;
  height: 64px;
  margin: 0 auto var(--space-md);
  border-radius: var(--radius-full);
  background: var(--color-primary-subtle);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
}

.about-logo svg,
.about-logo i {
  width: 32px;
  height: 32px;
}

.about-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.7;
  text-align: center;
  margin-bottom: var(--space-md);
}

/* === Stats Modal === */
.celebration-card--stats {
  max-width: 360px;
  max-height: 85vh;
  overflow-y: auto;
}

/* === Hero 区 === */
.stats-hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-lg);
  padding: var(--space-lg);
  background: linear-gradient(135deg, var(--color-bg-tertiary) 0%, var(--color-bg-secondary) 100%);
  border-radius: var(--radius-lg);
  margin-bottom: var(--space-md);
}

.stats-hero-main {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.stats-hero-num {
  font-size: var(--text-3xl);
  font-weight: 700;
  color: var(--color-primary);
  line-height: 1;
  letter-spacing: -0.03em;
  font-feature-settings: 'tnum';
}

.stats-hero-label {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  font-weight: 500;
}

.stats-hero-ring {
  position: relative;
  width: 80px;
  height: 80px;
  flex-shrink: 0;
}

.ring-svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.ring-track {
  fill: none;
  stroke: var(--color-border);
  stroke-width: 6;
}

.ring-progress {
  fill: none;
  stroke: var(--ring-color, var(--color-primary));
  stroke-width: 6;
  stroke-linecap: round;
  transition: stroke-dashoffset 0.6s var(--ease-soft);
}

.ring-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
}

.ring-percent {
  font-size: var(--text-base);
  font-weight: 700;
  color: var(--color-primary);
  line-height: 1;
  font-feature-settings: 'tnum';
}

.ring-label {
  font-size: 9px;
  color: var(--color-text-tertiary);
  margin-top: 2px;
}

/* === 概览网格 === */
.stats-overview-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-sm);
  margin-bottom: var(--space-md);
}

.stats-overview-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: var(--space-md) var(--space-sm);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
  position: relative;
}

.stats-overview-icon {
  width: 16px;
  height: 16px;
  color: var(--color-text-tertiary);
}

.stats-overview-value {
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--color-text-primary);
  line-height: 1;
  font-feature-settings: 'tnum';
}

.stats-overview-label {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
}

/* === 详细数据 === */
.stats-section {
  margin-bottom: var(--space-md);
}

.stats-section-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-text-secondary);
  margin-bottom: var(--space-sm);
  letter-spacing: -0.01em;
}

.stats-section-title i,
.stats-section-title svg {
  width: 14px;
  height: 14px;
  color: var(--color-primary);
}

.stats-detail-list {
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.stats-detail-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-sm) var(--space-md);
  border-bottom: 1px solid var(--color-border-subtle);
  font-size: var(--text-sm);
}

.stats-detail-row:last-child {
  border-bottom: none;
}

.stats-detail-label {
  color: var(--color-text-secondary);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.stats-detail-label i,
.stats-detail-label svg {
  width: 12px;
  height: 12px;
  color: var(--color-primary);
}

.stats-detail-value {
  font-weight: 600;
  color: var(--color-text-primary);
  font-feature-settings: 'tnum';
}

.stats-detail-row--highlight {
  background: var(--color-primary-subtle);
}

.stats-detail-row--highlight .stats-detail-value {
  color: var(--color-primary);
}

/* === 7 天活动图 === */
.stats-bar-chart {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-xs);
  height: 100px;
  padding: var(--space-sm) var(--space-sm) 0;
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
}

.stats-bar-col {
  flex: 1 1 0%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  height: 100%;
  justify-content: flex-end;
  position: relative;
}

.stats-bar-count {
  font-size: 10px;
  font-weight: 600;
  color: var(--color-primary);
  line-height: 1;
}

.stats-bar {
  width: 100%;
  max-width: 22px;
  background: linear-gradient(180deg, var(--color-primary-300) 0%, var(--color-primary) 100%);
  border-radius: var(--radius-sm) var(--radius-sm) 0 0;
  transition: height 0.4s var(--ease-soft);
}

.stats-bar-col.is-today .stats-bar {
  background: linear-gradient(180deg, var(--color-primary) 0%, var(--color-primary) 100%);
  box-shadow: 0 0 0 2px rgba(196, 101, 42, 0.18);
}

.stats-bar-col.is-empty .stats-bar {
  background: var(--color-border);
}

.stats-bar-label {
  font-size: 10px;
  color: var(--color-text-tertiary);
  font-weight: 500;
}

.stats-bar-col.is-today .stats-bar-label {
  color: var(--color-primary);
  font-weight: 600;
}

/* === 计划进度卡片 === */
.stats-plan-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.stats-plan-card {
  padding: var(--space-md);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
  transition: border-color 0.2s var(--ease-soft);
}

.stats-plan-card.is-archived {
  opacity: 0.65;
}

.stats-plan-card-head {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-sm);
}

.stats-plan-icon {
  width: 16px;
  height: 16px;
  color: var(--color-primary);
  flex-shrink: 0;
}

.stats-plan-name {
  flex: 1 1 0%;
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.stats-plan-tag {
  display: inline-block;
  font-size: 9px;
  padding: 1px 6px;
  background: var(--color-neutral-300);
  color: var(--color-text-inverse);
  border-radius: var(--radius-full);
  font-weight: 500;
  flex-shrink: 0;
}

.stats-plan-percent {
  flex-shrink: 0;
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--color-primary);
  font-feature-settings: 'tnum';
}

.stats-plan-bar {
  height: 6px;
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
  margin-bottom: 4px;
}

.stats-plan-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary-300) 0%, var(--color-primary) 100%);
  border-radius: var(--radius-full);
  transition: width 0.4s var(--ease-soft);
}

.stats-plan-card-foot {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  font-feature-settings: 'tnum';
}

/* === 月度热力图 === */
.stats-heatmap {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: 3px;
  padding: var(--space-md);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
}

.heatmap-cell {
  aspect-ratio: 1;
  border-radius: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 9px;
  color: var(--color-text-tertiary);
  font-weight: 500;
  transition: transform 0.15s var(--ease-soft);
}

.heatmap-cell:hover {
  transform: scale(1.2);
  z-index: 1;
}

.heatmap-cell--0 {
  background: var(--color-bg-tertiary);
}
.heatmap-cell--1 {
  background: rgba(196, 101, 42, 0.35);
  color: var(--color-text-secondary);
}
.heatmap-cell--2 {
  background: rgba(196, 101, 42, 0.55);
  color: var(--color-text-inverse);
}
.heatmap-cell--3 {
  background: rgba(236, 138, 74, 0.8);
  color: var(--color-text-inverse);
}
.heatmap-cell--4 {
  background: var(--color-primary);
  color: var(--color-text-inverse);
}

/* 深色模式下热力图提亮以保证可见性 */
[data-theme="dark"] .heatmap-cell--1 {
  background: rgba(243, 176, 122, 0.35);
}
[data-theme="dark"] .heatmap-cell--2 {
  background: rgba(243, 176, 122, 0.55);
}
[data-theme="dark"] .heatmap-cell--3 {
  background: rgba(243, 176, 122, 0.8);
}

.heatmap-legend {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  margin-top: var(--space-sm);
  font-size: 10px;
  color: var(--color-text-tertiary);
}

.heatmap-legend-cells {
  display: flex;
  gap: 3px;
}

.heatmap-legend-cells .heatmap-cell {
  width: 12px;
  height: 12px;
  aspect-ratio: auto;
  font-size: 0;
}

/* === Diagnostics === */
.celebration-card--diag {
  max-width: 340px;
  max-height: 70vh;
  overflow-y: auto;
}

.diag-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-xl);
  color: var(--state-success);
}

.diag-empty svg,
.diag-empty i {
  width: 32px;
  height: 32px;
}

.diag-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  max-height: 50vh;
  overflow-y: auto;
}

.diag-item {
  padding: var(--space-sm) var(--space-md);
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-md);
  border-left: 3px solid var(--state-error);
}

.diag-item-source {
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--state-error);
}

.diag-item-msg {
  font-size: var(--text-xs);
  color: var(--color-text-primary);
  margin-top: 2px;
  word-break: break-word;
}

.diag-item-time {
  font-size: 10px;
  color: var(--color-text-tertiary);
  margin-top: 4px;
}

/* === 设置分组 === */
.settings-groups {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
  padding: 0 var(--space-lg);
}

.settings-group-title {
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: var(--space-sm);
  padding-left: var(--space-sm);
}

.settings-group-card {
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}

.settings-group-card .settings-item {
  border-bottom: 1px solid var(--color-border-subtle);
}

.settings-group-card .settings-item:last-child {
  border-bottom: none;
}

.settings-group-card > :last-child {
  border-bottom: none;
}

.settings-item--danger .settings-label {
  color: var(--state-error);
}

.settings-item--danger .settings-icon {
  color: var(--state-error);
}

/* === Font Size Segment === */
.settings-item--font-size {
  gap: var(--space-md);
}

.font-size-segment {
  display: flex;
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-md);
  padding: 2px;
  flex-shrink: 0;
}

.font-size-btn {
  padding: 5px 12px;
  border-radius: var(--radius-sm);
  font-size: var(--text-xs);
  font-weight: 500;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: background 0.2s var(--ease-soft),
    color 0.2s var(--ease-soft),
    box-shadow 0.2s var(--ease-soft);
  -webkit-tap-highlight-color: transparent;
}

.font-size-btn:active {
  transform: scale(0.96);
}

.font-size-btn[data-active="true"] {
  background: var(--color-bg-secondary);
  color: var(--color-primary);
  font-weight: 600;
  box-shadow: var(--shadow-sm);
}

/* === 成就详情 === */
.achievement-detail {
  margin: var(--space-md) var(--space-lg) 0;
  padding: var(--space-md);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-left: 3px solid var(--r-color, var(--color-primary));
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  box-shadow: 0 2px 12px var(--r-glow, transparent);
}

.achievement-detail-header {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.achievement-detail-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  color: var(--color-text-inverse);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.achievement-detail-icon.is-locked {
  background: var(--color-bg-tertiary) !important;
  color: var(--color-text-tertiary);
}

.achievement-detail-icon i,
.achievement-detail-icon svg {
  width: 20px;
  height: 20px;
}

.achievement-detail-name {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-text-primary);
}

.achievement-detail-status {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  flex-wrap: wrap;
}

.achievement-detail-rarity {
  display: inline-block;
  padding: 1px 6px;
  border-radius: var(--radius-full);
  font-size: 10px;
  font-weight: 600;
  color: var(--color-text-inverse);
}

.achievement-detail-time {
  color: var(--color-text-tertiary);
  font-size: 11px;
}

.achievement-detail-desc {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  line-height: 1.5;
}

.achievement-detail-progress {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.achievement-detail-progress-bar {
  flex: 1;
  height: 6px;
  background: var(--color-bg-tertiary);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.achievement-detail-progress-fill {
  height: 100%;
  background: var(--r-color, var(--color-primary));
  border-radius: var(--radius-full);
  transition: width 0.4s var(--ease-soft);
}

.achievement-detail-progress-text {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}

.achievement-detail-share,
.achievement-detail-wall {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  border-radius: var(--radius-md);
  font-size: var(--text-xs);
  font-weight: 600;
  transition: transform 0.2s var(--ease-soft);
}

.achievement-detail-share {
  background: var(--color-bg-tertiary);
  color: var(--color-text-secondary);
}

.achievement-detail-wall {
  background: var(--color-primary);
  color: var(--color-text-inverse);
}

.achievement-detail-share:active,
.achievement-detail-wall:active {
  transform: scale(0.98);
}

.achievement-detail-share i,
.achievement-detail-share svg,
.achievement-detail-wall i,
.achievement-detail-wall svg {
  width: 14px;
  height: 14px;
}
</style>
