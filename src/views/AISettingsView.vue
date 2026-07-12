<template>
  <div class="settings-page">
    <!-- Header -->
    <header class="settings-header">
      <button class="icon-btn" @click="goBack" aria-label="返回">
        <i data-lucide="chevron-left"></i>
      </button>
      <h1 class="header-title">AI 助手</h1>
      <span class="header-placeholder"></span>
    </header>

    <main id="page-body" class="settings-body">
      <!-- 安全提示 -->
      <div class="ai-security-tip">
        <i data-lucide="alert-triangle"></i>
        <span>API Key 存储在浏览器 localStorage，存在 XSS 风险，请知悉。</span>
      </div>

      <!-- Provider -->
      <div class="ai-form-group">
        <label class="ai-form-label">Provider</label>
        <div class="ai-provider-grid">
          <button
            v-for="p in providers"
            :key="p.key"
            class="ai-provider-btn"
            :data-active="aiDraft.provider === p.key"
            @click="selectProvider(p.key)"
          >
            <i :data-lucide="p.icon"></i>
            <span>{{ p.label }}</span>
          </button>
        </div>
      </div>

      <!-- API Key -->
      <div class="ai-form-group">
        <label class="ai-form-label">API Key</label>
        <div class="input-with-clear">
          <input
            v-model="aiDraft.apiKey"
            class="ai-form-input"
            :type="showApiKey ? 'text' : 'password'"
            placeholder="输入 API Key"
          />
          <button
            v-if="aiDraft.apiKey"
            class="input-clear-btn"
            @click="aiDraft.apiKey = ''"
            aria-label="清空"
          >
            <i data-lucide="x"></i>
          </button>
          <button
            class="input-toggle-btn"
            @click="showApiKey = !showApiKey"
            :aria-label="showApiKey ? '隐藏' : '显示'"
          >
            <i :data-lucide="showApiKey ? 'eye-off' : 'eye'"></i>
          </button>
        </div>
      </div>

      <!-- Base URL -->
      <div class="ai-form-group">
        <label class="ai-form-label">Base URL（可选）</label>
        <div class="input-with-clear">
          <input
            v-model="aiDraft.baseUrl"
            class="ai-form-input"
            type="text"
            placeholder="留空使用默认地址"
          />
          <button
            v-if="aiDraft.baseUrl"
            class="input-clear-btn"
            @click="aiDraft.baseUrl = ''"
            aria-label="清空"
          >
            <i data-lucide="x"></i>
          </button>
        </div>
      </div>

      <!-- Model -->
      <div class="ai-form-group">
        <label class="ai-form-label">Model（可选）</label>
        <div class="input-with-clear">
          <input
            v-model="aiDraft.model"
            class="ai-form-input"
            type="text"
            placeholder="留空使用默认模型"
          />
          <button
            v-if="aiDraft.model"
            class="input-clear-btn"
            @click="aiDraft.model = ''"
            aria-label="清空"
          >
            <i data-lucide="x"></i>
          </button>
        </div>
      </div>

      <!-- 启用开关 -->
      <div class="ai-form-row ai-form-row--card">
        <div class="ai-form-row-text">
          <span class="ai-form-label">启用 AI</span>
          <span class="ai-form-hint">启用后对话与计划生成将调用 AI</span>
        </div>
        <button
          class="ai-toggle"
          :data-on="aiDraft.enabled"
          @click="aiDraft.enabled = !aiDraft.enabled"
          aria-label="切换启用"
        ></button>
      </div>

      <!-- 测试连接 -->
      <button
        class="ai-test-btn"
        :disabled="aiTesting || !aiDraft.apiKey.trim()"
        @click="testAIConnection"
      >
        <i :data-lucide="aiTesting ? 'loader' : 'zap'"></i>
        <span>{{ aiTesting ? '测试中...' : '测试连接' }}</span>
      </button>

      <!-- 当前状态 -->
      <div class="settings-status-card">
        <i :data-lucide="aiEnabled ? 'check-circle-2' : 'circle'" class="status-icon" :class="{ 'status-icon--on': aiEnabled }"></i>
        <div class="status-text">
          <span class="status-title">当前状态</span>
          <span class="status-desc">{{ aiEnabled ? '已启用 · ' + providerLabel : '未启用' }}</span>
        </div>
      </div>
    </main>

    <!-- 底部固定保存按钮 -->
    <section class="settings-cta">
      <div class="settings-cta-inner">
        <button class="settings-save-btn" @click="save">
          <i data-lucide="check"></i>
          <span>保存设置</span>
        </button>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useAppStore } from '../stores/app'
import { useAIStore } from '../stores/ai'

const appStore = useAppStore()
const aiStore = useAIStore()

const aiTesting = ref(false)
const showApiKey = ref(false)

const aiDraft = reactive({
  provider: 'openai',
  apiKey: '',
  baseUrl: '',
  model: '',
  enabled: false
})

const providers = [
  { key: 'openai', label: 'OpenAI', icon: 'sparkles' },
  { key: 'qwen', label: '通义千问', icon: 'cloud' },
  { key: 'claude', label: 'Claude', icon: 'message-circle' },
  { key: 'deepseek', label: 'DeepSeek', icon: 'cpu' },
  { key: 'doubao', label: '豆包', icon: 'bot' },
  { key: 'kimi', label: 'Kimi', icon: 'moon' }
]

const aiEnabled = computed(() => {
  const c = appStore.state.aiConfig || {}
  return !!c.enabled && !!(c.apiKey || '').trim()
})

const providerLabel = computed(() => {
  const p = providers.find(p => p.key === aiDraft.provider)
  return p ? p.label : aiDraft.provider
})

onMounted(() => {
  const cfg = appStore.state.aiConfig || {}
  aiDraft.provider = cfg.provider || 'openai'
  aiDraft.apiKey = cfg.apiKey || ''
  aiDraft.baseUrl = cfg.baseUrl || ''
  aiDraft.model = cfg.model || ''
  aiDraft.enabled = !!cfg.enabled
})

function selectProvider(key) {
  aiDraft.provider = key
}

function goBack() {
  appStore.goBack()
}

function save() {
  appStore.state.aiConfig = {
    provider: aiDraft.provider,
    apiKey: aiDraft.apiKey.trim(),
    baseUrl: aiDraft.baseUrl.trim(),
    model: aiDraft.model.trim(),
    enabled: aiDraft.enabled
  }
  appStore.persist()
  appStore.toast('AI 设置已保存', 'success')
  appStore.goBack()
}

async function testAIConnection() {
  if (aiTesting.value) return
  if (!aiDraft.apiKey.trim()) {
    appStore.toast('请先输入 API Key', 'info')
    return
  }
  aiTesting.value = true
  const original = JSON.parse(JSON.stringify(appStore.state.aiConfig || {}))
  try {
    appStore.state.aiConfig = {
      provider: aiDraft.provider,
      apiKey: aiDraft.apiKey.trim(),
      baseUrl: aiDraft.baseUrl.trim(),
      model: aiDraft.model.trim(),
      enabled: true
    }
    const controller = new AbortController()
    const messages = [
      { role: 'system', content: 'Reply with "OK" only.' },
      { role: 'user', content: 'Hello' }
    ]
    const result = await aiStore.callAIStream(messages, () => {}, controller.signal)
    if (result) {
      appStore.toast('连接成功！', 'success')
    } else {
      appStore.toast('连接成功但返回为空', 'info')
    }
  } catch (e) {
    appStore.toast('连接失败：' + (e.message || ''), 'error')
    appStore.logError('testAIConnection', e)
  } finally {
    appStore.state.aiConfig = original
    aiTesting.value = false
  }
}
</script>

<style scoped>
.settings-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
}

/* === Header === */
.settings-header {
  position: sticky;
  top: 0;
  z-index: 10;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 var(--space-lg);
  height: 44px;
  background: var(--color-bg-blur);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--color-border-subtle);
}

.header-title {
  font-size: var(--text-base);
  font-weight: 600;
  letter-spacing: -0.02em;
  color: var(--color-text-primary);
}

.header-placeholder {
  width: 32px;
}

.icon-btn {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: var(--color-bg-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-primary);
  cursor: pointer;
  transition: background 0.2s var(--ease-soft),
    transform 0.2s var(--ease-soft);
}

.icon-btn:hover {
  background: var(--color-bg-tertiary);
}

.icon-btn:active {
  transform: scale(0.92);
}

.icon-btn i,
.icon-btn svg {
  width: 16px;
  height: 16px;
}

/* === Body === */
.settings-body {
  flex: 1 1 0%;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: var(--space-lg) var(--space-lg) calc(130px + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

/* === 输入框带清空/显隐按钮 === */
.input-with-clear {
  position: relative;
  display: flex;
  align-items: center;
}

.input-with-clear .ai-form-input {
  width: 100%;
  padding-right: 72px;
}

.input-with-clear:has(.input-toggle-btn:only-child) .ai-form-input {
  padding-right: 40px;
}

.input-clear-btn,
.input-toggle-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  width: 24px;
  height: 24px;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-tertiary);
  cursor: pointer;
  transition: background 0.2s var(--ease-soft),
    color 0.2s var(--ease-soft);
}

.input-clear-btn {
  right: 36px;
}

.input-clear-btn:hover,
.input-toggle-btn:hover {
  background: var(--color-bg-tertiary);
  color: var(--color-text-secondary);
}

.input-clear-btn:active,
.input-toggle-btn:active {
  transform: translateY(-50%) scale(0.92);
}

.input-clear-btn i,
.input-clear-btn svg,
.input-toggle-btn i,
.input-toggle-btn svg {
  width: 14px;
  height: 14px;
}

/* === 卡片式开关行 === */
.ai-form-row--card {
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
  padding: var(--space-md) var(--space-lg);
}

.ai-form-row-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ai-form-hint {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  line-height: 1.4;
}

/* === 状态卡 === */
.settings-status-card {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-md);
}

.status-icon {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  color: var(--color-text-tertiary);
}

.status-icon--on {
  color: var(--state-success);
}

.status-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.status-title {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
}

.status-desc {
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-primary);
}

/* === 底部固定 CTA === */
.settings-cta {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 20;
  background: linear-gradient(180deg, transparent 0%, var(--color-bg-blur) 30%, var(--color-bg) 60%);
  padding: var(--space-xl) var(--space-lg) calc(var(--space-lg) + env(safe-area-inset-bottom, 0px));
  pointer-events: none;
}

.settings-cta-inner {
  max-width: 480px;
  margin: 0 auto;
  pointer-events: auto;
}

.settings-save-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  width: 100%;
  height: 48px;
  background: var(--color-primary);
  color: var(--color-text-inverse);
  border-radius: var(--radius-lg);
  font-size: var(--text-base);
  font-weight: 600;
  letter-spacing: -0.01em;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(196, 101, 42, 0.24);
  transition: transform 0.2s var(--ease-soft),
    box-shadow 0.2s var(--ease-soft);
}

.settings-save-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(196, 101, 42, 0.32);
}

.settings-save-btn:active {
  transform: scale(0.98);
  box-shadow: 0 2px 6px rgba(196, 101, 42, 0.2);
}

.settings-save-btn i,
.settings-save-btn svg {
  width: 18px;
  height: 18px;
}
</style>
