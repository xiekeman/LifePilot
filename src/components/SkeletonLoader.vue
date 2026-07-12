<template>
  <div class="skeleton-loader" :class="['skeleton-' + type]">
    <template v-if="type === 'home'">
      <!-- 首页骨架 -->
      <div class="skel-greeting">
        <div class="skel-circle skel-shimmer"></div>
        <div class="skel-lines">
          <div class="skel-line skel-shimmer" style="width: 60%"></div>
          <div class="skel-line skel-shimmer" style="width: 40%"></div>
        </div>
      </div>
      <div class="skel-stats">
        <div class="skel-stat skel-shimmer" v-for="i in 3" :key="i"></div>
      </div>
      <div class="skel-card skel-shimmer"></div>
      <div class="skel-card skel-shimmer"></div>
      <div class="skel-card skel-shimmer"></div>
    </template>

    <template v-else-if="type === 'task'">
      <!-- 任务页骨架 -->
      <div class="skel-hero skel-shimmer"></div>
      <div class="skel-card skel-shimmer"></div>
      <div class="skel-steps">
        <div class="skel-step skel-shimmer" v-for="i in 3" :key="i">
          <div class="skel-step-icon skel-shimmer"></div>
          <div class="skel-step-lines">
            <div class="skel-line skel-shimmer" style="width: 70%"></div>
            <div class="skel-line skel-shimmer" style="width: 50%"></div>
          </div>
        </div>
      </div>
    </template>

    <template v-else-if="type === 'plan'">
      <!-- 计划页骨架 -->
      <div class="skel-header skel-shimmer"></div>
      <div class="skel-switcher">
        <div class="skel-switcher-card skel-shimmer" v-for="i in 2" :key="i"></div>
      </div>
      <div class="skel-tabs">
        <div class="skel-tab skel-shimmer" v-for="i in 3" :key="i"></div>
      </div>
      <div class="skel-card skel-shimmer" v-for="i in 2" :key="i"></div>
    </template>

    <template v-else-if="type === 'chat'">
      <!-- 对话页骨架 -->
      <div class="skel-chat">
        <div class="skel-msg skel-msg-ai skel-shimmer"></div>
        <div class="skel-msg skel-msg-user skel-shimmer"></div>
        <div class="skel-msg skel-msg-ai skel-shimmer"></div>
      </div>
      <div class="skel-input skel-shimmer"></div>
    </template>

    <template v-else-if="type === 'profile'">
      <!-- 个人中心骨架 -->
      <div class="skel-profile-header skel-shimmer"></div>
      <div class="skel-stat-grid">
        <div class="skel-stat-grid-item skel-shimmer" v-for="i in 4" :key="i"></div>
      </div>
      <div class="skel-card skel-shimmer" v-for="i in 3" :key="i"></div>
    </template>

    <template v-else>
      <!-- 默认：简单行 -->
      <div class="skel-line skel-shimmer" v-for="i in lines" :key="i" :style="{ width: (60 + Math.random() * 35) + '%' }"></div>
    </template>
  </div>
</template>

<script setup>
defineProps({
  type: {
    type: String,
    default: 'default'
  },
  lines: {
    type: Number,
    default: 3
  }
})
</script>

<style scoped>
.skeleton-loader {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  padding: var(--space-lg);
}

/* === 闪烁动画 === */
.skel-shimmer {
  background: linear-gradient(
    90deg,
    var(--color-bg-secondary) 0%,
    var(--color-bg-tertiary) 50%,
    var(--color-bg-secondary) 100%
  );
  background-size: 200% 100%;
  animation: skel-shimmer 1.4s ease-in-out infinite;
  border-radius: var(--radius-md);
}

@keyframes skel-shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* === 通用元素 === */
.skel-line {
  height: 14px;
  border-radius: var(--radius-sm);
}

.skel-circle {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-full);
}

.skel-card {
  height: 80px;
  border-radius: var(--radius-lg);
}

/* === 首页 === */
.skel-greeting {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-xl) 0;
}

.skel-greeting .skel-lines {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-xs);
  width: 100%;
}

.skel-stats {
  display: flex;
  gap: var(--space-sm);
}

.skel-stat {
  flex: 1;
  height: 56px;
  border-radius: var(--radius-md);
}

/* === 任务页 === */
.skel-hero {
  height: 120px;
  border-radius: 0 0 var(--radius-xl) var(--radius-xl);
}

.skel-steps {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.skel-step {
  display: flex;
  gap: var(--space-md);
  align-items: center;
  padding: var(--space-md);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-md);
}

.skel-step-icon {
  width: 28px;
  height: 28px;
  border-radius: var(--radius-full);
  flex-shrink: 0;
}

.skel-step-lines {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

/* === 计划页 === */
.skel-header {
  height: 44px;
  border-radius: 0;
}

.skel-switcher {
  display: flex;
  gap: var(--space-md);
}

.skel-switcher-card {
  width: 200px;
  height: 64px;
  border-radius: var(--radius-md);
  flex-shrink: 0;
}

.skel-tabs {
  display: flex;
  gap: var(--space-sm);
}

.skel-tab {
  width: 72px;
  height: 32px;
  border-radius: var(--radius-full);
}

/* === 对话页 === */
.skel-chat {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  padding: var(--space-lg) 0;
}

.skel-msg {
  height: 56px;
  border-radius: var(--radius-lg);
}

.skel-msg-ai { width: 75%; }
.skel-msg-user { width: 60%; align-self: flex-end; }

.skel-input {
  height: 48px;
  border-radius: var(--radius-full);
  margin-top: var(--space-lg);
}

/* === 个人中心 === */
.skel-profile-header {
  height: 160px;
  border-radius: 0 0 var(--radius-xl) var(--radius-xl);
}

.skel-stat-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-sm);
}

.skel-stat-grid-item {
  height: 72px;
  border-radius: var(--radius-md);
}

@media (prefers-reduced-motion: reduce) {
  .skel-shimmer {
    animation: none;
    background: var(--color-bg-tertiary);
  }
}
</style>
