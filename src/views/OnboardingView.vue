<template>
  <div class="onboarding-shell">
    <!-- Step Indicator -->
    <div class="onboarding-steps">
      <span
        v-for="n in 3"
        :key="n"
        class="onboarding-dot"
        :class="{ 'is-active': step >= n, 'is-current': step === n }"
      ></span>
    </div>

    <!-- Step 1: Welcome -->
    <div v-if="step === 1" class="onboarding-welcome">
      <div class="onboarding-logo">
        <i data-lucide="compass"></i>
      </div>
      <h1 class="onboarding-title">LifePilot</h1>
      <p class="onboarding-tagline">从一小步开始，遇见更好的自己</p>
      <p class="onboarding-desc">
        LifePilot 是你的个人成长引航员。通过对话，帮你把模糊的改变意愿，拆解成每天可以做到的微步骤。
      </p>
      <div class="onboarding-actions">
        <button class="onboarding-primary-btn" @click="step = 2">
          <span>开始使用</span>
          <i data-lucide="arrow-right"></i>
        </button>
        <button class="onboarding-secondary-btn" @click="loadDemoData">
          <i data-lucide="sparkles"></i>
          <span>先看看示例数据</span>
        </button>
      </div>
    </div>

    <!-- Step 2: Identity Selection -->
    <div v-else-if="step === 2" class="onboarding-identity">
      <h2 class="onboarding-section-title">你选择的身份</h2>
      <p class="onboarding-section-desc">选择 1-3 个最贴近你的身份，帮助我更好地理解你</p>

      <div class="identity-grid">
        <button
          v-for="identity in identities"
          :key="identity.key"
          class="identity-card"
          :class="{ 'identity-card--selected': isSelected(identity.key) }"
          :data-selected="isSelected(identity.key)"
          @click="toggleIdentity(identity.key)"
        >
          <div
            class="identity-card-icon"
            :style="{ background: identity.bg, color: identity.color }"
          >
            <i :data-lucide="identity.icon"></i>
          </div>
          <div class="identity-card-label">{{ identity.label }}</div>
          <div class="identity-card-desc">{{ identity.desc }}</div>
          <span v-if="isSelected(identity.key)" class="identity-card-check">
            <i data-lucide="check"></i>
          </span>
        </button>
      </div>

      <div class="onboarding-selected-count">
        已选 {{ selectedIdentities.length }} / 3
      </div>

      <div class="onboarding-actions">
        <button class="onboarding-back-btn" @click="step = 1">
          <i data-lucide="arrow-left"></i>
          <span>上一步</span>
        </button>
        <button
          class="onboarding-primary-btn"
          :disabled="selectedIdentities.length === 0"
          @click="step = 3"
        >
          <span>下一步</span>
          <i data-lucide="arrow-right"></i>
        </button>
      </div>
    </div>

    <!-- Step 3: Summary -->
    <div v-else class="onboarding-summary">
      <div class="onboarding-logo onboarding-logo--small">
        <i data-lucide="compass"></i>
      </div>
      <h2 class="onboarding-section-title">准备好了吗？</h2>
      <p class="onboarding-section-desc">你选择的身份：</p>

      <div class="onboarding-tags">
        <span
          v-for="key in selectedIdentities"
          :key="key"
          class="onboarding-tag"
          :style="{ background: getIdentity(key).bg, color: getIdentity(key).color }"
        >
          <i :data-lucide="getIdentity(key).icon"></i>
          <span>{{ getIdentity(key).label }}</span>
        </span>
      </div>

      <p class="onboarding-summary-desc">
        接下来，我会通过对话了解你的目标，并为你生成一个可执行的微步骤计划。让我们开始吧！
      </p>

      <div class="onboarding-actions">
        <button class="onboarding-back-btn" @click="step = 2">
          <i data-lucide="arrow-left"></i>
          <span>上一步</span>
        </button>
        <button class="onboarding-primary-btn" @click="completeOnboarding">
          <span>开始使用 LifePilot</span>
          <i data-lucide="arrow-right"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAppStore } from '../stores/app'
import { identities } from '../data/identities'

const appStore = useAppStore()

const step = ref(1)
const selectedIdentities = ref([])

function isSelected(key) {
  return selectedIdentities.value.includes(key)
}

function getIdentity(key) {
  return identities.find(i => i.key === key) || { label: key, icon: 'user', bg: '', color: '' }
}

function toggleIdentity(key) {
  const idx = selectedIdentities.value.indexOf(key)
  if (idx === -1) {
    if (selectedIdentities.value.length >= 3) {
      appStore.toast('最多选择 3 个身份', 'info')
      return
    }
    selectedIdentities.value.push(key)
  } else {
    selectedIdentities.value.splice(idx, 1)
  }
}

function completeOnboarding() {
  appStore.state.onboarded = true
  appStore.state.user = {
    name: '探索者',
    streak: 0,
    totalCheckIns: 0,
    lastCheckInDate: null,
    joinedAt: Date.now()
  }
  appStore.state.identityTags = [...selectedIdentities.value]
  appStore.persist()
  appStore.goTo('home')
}

function loadDemoData() {
  appStore.loadDemoData()
  appStore.toast('示例数据已加载', 'success')
  appStore.goTo('home')
}
</script>

<style scoped>
.onboarding-steps {
  display: flex;
  justify-content: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-xl);
}

.onboarding-dot {
  width: 8px;
  height: 8px;
  border-radius: var(--radius-full);
  background: var(--color-border);
  transition: all 0.25s var(--ease-soft);
}

.onboarding-dot.is-active {
  background: var(--color-primary);
}

.onboarding-dot.is-current {
  width: 24px;
}

/* === Welcome === */
.onboarding-welcome {
  flex: 1 1 0%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: var(--space-md);
  padding: var(--space-xl) 0;
}

.onboarding-logo {
  width: 80px;
  height: 80px;
  border-radius: var(--radius-full);
  background: linear-gradient(135deg, var(--color-primary-400), var(--color-primary-600));
  color: var(--color-text-inverse);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--space-sm);
  box-shadow: var(--shadow-md);
  animation: onboarding-logo-pop 0.5s var(--ease-soft);
}

.onboarding-logo svg,
.onboarding-logo i {
  width: 40px;
  height: 40px;
}

.onboarding-logo--small {
  width: 56px;
  height: 56px;
  margin: 0 auto;
}

.onboarding-logo--small svg,
.onboarding-logo--small i {
  width: 28px;
  height: 28px;
}

.onboarding-title {
  font-family: var(--font-family-display);
  font-size: var(--text-2xl);
  font-weight: 700;
  color: var(--color-text-primary);
  letter-spacing: -0.02em;
}

.onboarding-tagline {
  font-size: var(--text-base);
  color: var(--color-primary);
  font-weight: 600;
  letter-spacing: -0.01em;
}

.onboarding-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.7;
  max-width: 280px;
}

/* === Section === */
.onboarding-section-title {
  font-family: var(--font-family-display);
  font-size: var(--text-xl);
  font-weight: 600;
  color: var(--color-text-primary);
  text-align: center;
  letter-spacing: -0.02em;
  margin-bottom: var(--space-xs);
}

.onboarding-section-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  text-align: center;
  margin-bottom: var(--space-xl);
}

/* === Identity === */
.onboarding-identity {
  flex: 1 1 0%;
  display: flex;
  flex-direction: column;
}

.onboarding-selected-count {
  text-align: center;
  font-size: var(--text-sm);
  color: var(--color-text-tertiary);
  margin-top: var(--space-lg);
}

/* === Summary === */
.onboarding-summary {
  flex: 1 1 0%;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: var(--space-md);
}

.onboarding-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  justify-content: center;
  margin: var(--space-md) 0;
}

.onboarding-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px var(--space-md);
  border-radius: var(--radius-full);
  font-size: var(--text-sm);
  font-weight: 600;
}

.onboarding-tag svg,
.onboarding-tag i {
  width: 16px;
  height: 16px;
}

.onboarding-summary-desc {
  font-size: var(--text-sm);
  color: var(--color-text-secondary);
  line-height: 1.7;
  max-width: 280px;
}

/* === Actions === */
.onboarding-actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  margin-top: var(--space-xl);
  padding-bottom: var(--space-lg);
}

.onboarding-primary-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  height: 48px;
  background: var(--color-primary);
  color: var(--color-text-inverse);
  border-radius: var(--radius-lg);
  font-size: var(--text-base);
  font-weight: 600;
  letter-spacing: -0.01em;
  cursor: pointer;
  transition: transform 0.2s var(--ease-soft),
    box-shadow 0.2s var(--ease-soft),
    opacity 0.2s var(--ease-soft);
}

.onboarding-primary-btn svg,
.onboarding-primary-btn i {
  width: 18px;
  height: 18px;
}

.onboarding-primary-btn:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.onboarding-primary-btn:active {
  transform: scale(0.98);
}

.onboarding-primary-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.onboarding-secondary-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  height: 44px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  color: var(--color-text-secondary);
  font-size: var(--text-sm);
  cursor: pointer;
  transition: background 0.2s var(--ease-soft);
}

.onboarding-secondary-btn svg,
.onboarding-secondary-btn i {
  width: 16px;
  height: 16px;
}

.onboarding-secondary-btn:hover {
  background: var(--color-bg-tertiary);
}

.onboarding-back-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  height: 44px;
  color: var(--color-text-tertiary);
  font-size: var(--text-sm);
  cursor: pointer;
  transition: color 0.2s var(--ease-soft);
}

.onboarding-back-btn svg,
.onboarding-back-btn i {
  width: 16px;
  height: 16px;
}

.onboarding-back-btn:hover {
  color: var(--color-text-secondary);
}

@keyframes onboarding-logo-pop {
  0% {
    opacity: 0;
    transform: scale(0.6);
  }
  60% {
    transform: scale(1.1);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
