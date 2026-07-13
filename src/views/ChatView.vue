<template>
  <div class="chat-shell">
    <!-- Header -->
    <header class="chat-header">
      <button class="chat-back-btn" @click="goBack" aria-label="返回">
        <i data-lucide="arrow-left"></i>
      </button>
      <div class="chat-title">
        <span class="chat-title-avatar">
          <i data-lucide="compass"></i>
        </span>
        <span class="chat-title-text">LifePilot</span>
      </div>
      <div class="chat-header-actions">
        <button
          v-if="chatStore.chatMessages.length > 0 && !chatStore.aiStreaming"
          class="chat-header-btn chat-new-btn"
          @click="startNewChat"
          aria-label="新建会话"
        >
          <i data-lucide="plus"></i>
          <span>新会话</span>
        </button>
        <button
          v-if="hasPlans && !chatStore.aiStreaming"
          class="chat-header-btn chat-view-plan-btn"
          @click="goToPlan"
        >
          <span>查看计划</span>
        </button>
        <button
          v-if="chatStore.aiStreaming"
          class="chat-header-btn chat-stop-btn"
          @click="stopAIStream"
        >
          <i data-lucide="square"></i>
          <span>停止</span>
        </button>
      </div>
    </header>

    <!-- Dialog Progress -->
    <div v-if="chatStore.dialog.stage !== 'done'" class="dialog-progress">
      <div class="dialog-progress-stage">
        <span class="dialog-progress-label">{{ stageLabel }}</span>
        <span class="dialog-turn-count" v-if="chatStore.dialog.stage !== 'drafting'">{{ chatStore.dialog.turnCount }}/7 轮</span>
      </div>
      <div class="dialog-progress-bar">
        <div
          class="dialog-progress-fill"
          :style="{ width: stageProgress + '%' }"
        ></div>
      </div>
    </div>

    <!-- Chat Body -->
    <main id="page-body" class="chat-body" ref="chatBodyRef">
      <template v-for="(msg, idx) in chatStore.chatMessages" :key="idx">
        <!-- Time Separator -->
        <div v-if="msg.role === 'time'" class="chat-time-sep">
          <span>{{ msg.text }}</span>
        </div>

        <!-- User Message -->
        <div v-else-if="msg.role === 'user'" class="chat-row chat-row-user">
          <div class="chat-bubble-user">{{ msg.text }}</div>
        </div>

        <!-- AI Message -->
        <div v-else class="chat-row chat-row-ai">
          <div class="chat-avatar">
            <i data-lucide="compass"></i>
          </div>
          <div class="chat-ai-content">
            <!-- Text bubble -->
            <div v-if="msg.text" class="chat-bubble-ai">
              <span>{{ msg.text }}</span>
              <span
                v-if="msg.streaming"
                class="ai-streaming-indicator"
              >
                <span class="ai-streaming-dot"></span>
                <span class="ai-streaming-dot"></span>
                <span class="ai-streaming-dot"></span>
              </span>
            </div>

            <!-- Quick Suggestions (AI 提供的快速回答) -->
            <div
              v-if="!msg.streaming && msg.suggestions && msg.suggestions.length"
              class="chat-suggestions"
            >
              <button
                v-for="s in msg.suggestions"
                :key="s"
                class="chat-suggestion-btn"
                :disabled="chatStore.aiStreaming || chatStore.generatingPlan"
                @click="sendPrompt(s)"
              >
                {{ s }}
              </button>
            </div>

            <!-- Card: Prompts -->
            <div
              v-if="msg.card === 'prompts'"
              class="chat-prompts-card"
            >
              <div class="chat-prompts-accent"></div>
              <div class="chat-prompts-body">
                <div class="chat-prompts-header">
                  <span class="chat-prompts-avatar"><i data-lucide="compass"></i></span>
                  <span class="chat-prompts-label">LifePilot 分析</span>
                </div>
                <div class="chat-prompts">
                  <button
                    v-for="p in quickPrompts"
                    :key="p"
                    class="chat-prompt-btn"
                    :disabled="chatStore.aiStreaming || chatStore.generatingPlan"
                    @click="sendPrompt(p)"
                  >
                    {{ p }}
                  </button>
                </div>
              </div>
            </div>

            <!-- Card: Plan Ready (string or summary object) -->
            <div
              v-else-if="msg.card === 'plan-ready' || (msg.card && msg.card.type === 'summary')"
              class="chat-plan-ready"
            >
              <div
                v-if="msg.card && msg.card.html"
                class="chat-card-html"
                v-html="msg.card.html"
              ></div>
              <div v-else class="chat-card-html" v-html="draftingSummaryHtml"></div>
              <button
                class="chat-plan-btn"
                :disabled="chatStore.generatingPlan"
                @click="onGenerateClick"
              >
                <i :data-lucide="chatStore.generatingPlan ? 'loader' : 'sparkles'"></i>
                <span>{{ chatStore.generatingPlan ? '正在生成...' : '生成我的执行计划' }}</span>
              </button>
              <!-- 生成失败提示 + 重试按钮 -->
              <div v-if="planGenError" class="chat-plan-error">
                <div class="chat-plan-error-header">
                  <i data-lucide="alert-circle"></i>
                  <span>计划生成失败</span>
                </div>
                <p class="chat-plan-error-msg">AI 服务暂时不可用，请重试或检查网络连接。</p>
                <button
                  class="chat-plan-error-retry"
                  :disabled="chatStore.generatingPlan"
                  @click="onGenerateClick"
                >
                  <i data-lucide="rotate-ccw"></i>
                  <span>重试生成</span>
                </button>
              </div>
            </div>

            <!-- Card: Plan Done -->
            <div
              v-else-if="msg.card === 'plan-done'"
              class="chat-plan-done"
            >
              <div class="chat-plan-done-msg">
                <i data-lucide="party-popper"></i>
                <span>你的计划已生成！开始行动吧。</span>
              </div>
              <button class="chat-jump-btn" @click="goToPlan">
                <span class="chat-jump-label">
                  <i data-lucide="list"></i>
                  <span>查看完整计划</span>
                </span>
                <i data-lucide="chevron-right"></i>
              </button>
              <button class="chat-jump-btn" @click="goToTask">
                <span class="chat-jump-label">
                  <i data-lucide="check-square"></i>
                  <span>开始今日任务</span>
                </span>
                <i data-lucide="chevron-right"></i>
              </button>
            </div>
          </div>
        </div>
      </template>

      <!-- AI Error Card -->
      <div v-if="chatStore.aiError" class="chat-error-card">
        <div class="chat-error-header">
          <i data-lucide="alert-circle"></i>
          <span>AI 回复失败</span>
        </div>
        <div class="chat-error-msg">{{ chatStore.aiError }}</div>
        <button
          class="chat-error-retry"
          :disabled="chatStore.aiStreaming"
          @click="onRetryAI"
        >
          <i data-lucide="rotate-ccw"></i>
          <span>重试</span>
        </button>
      </div>
    </main>

    <!-- Input Bar -->
    <div class="chat-input-bar">
      <div class="chat-input-wrap">
        <input
          ref="inputRef"
          v-model="chatStore.chatInput"
          class="chat-input-field"
          :placeholder="voice.isListening.value ? (voiceInterimText || '正在聆听...') : inputPlaceholder"
          :disabled="chatStore.aiStreaming || chatStore.generatingPlan"
          @keydown.enter="handleSend"
        />
        <button
          v-if="chatStore.chatInput"
          class="chat-clear-btn"
          @click="clearInput"
          aria-label="清空"
        >
          <i data-lucide="x"></i>
        </button>
      </div>
      <!-- 语音输入按钮 -->
      <button
        class="chat-voice-btn"
        :data-listening="voice.isListening.value"
        @click="toggleVoice"
        :aria-label="voice.isListening.value ? '停止语音输入' : '语音输入'"
      >
        <i :data-lucide="voice.isListening.value ? 'mic-off' : 'mic'"></i>
      </button>
      <button
        class="chat-send-btn"
        :disabled="!canSend"
        @click="handleSend"
        aria-label="发送"
      >
        <i data-lucide="arrow-up"></i>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import { useAppStore } from '../stores/app'
import { useChatStore } from '../stores/chat'
import { useAIStore } from '../stores/ai'
import { useVoiceInput } from '../composables/useVoiceInput'

const appStore = useAppStore()
const chatStore = useChatStore()
const aiStore = useAIStore()

// 语音输入
const voice = useVoiceInput({
  onResult: (text) => {
    chatStore.chatInput = (chatStore.chatInput ? chatStore.chatInput + ' ' : '') + text
  },
  onInterim: (text) => {
    // 中间结果实时显示在输入框（覆盖）
    voiceInterimText.value = text
  }
})
const voiceInterimText = ref('')
function toggleVoice() {
  if (!voice.isSupported.value) {
    appStore.toast('当前浏览器不支持语音输入', 'error')
    return
  }
  voice.toggle()
}

const chatBodyRef = ref(null)
const inputRef = ref(null)

const quickPrompts = [
  '我想改善作息，养成早起习惯',
  '想在 30 天内提升英语口语',
  '想缓解工作压力和焦虑',
  '想开始健身减肥'
]

const stageLabel = computed(() => {
  const labels = {
    probing_goal: '了解方向',
    probing_context: '了解背景',
    probing_obstacle: '了解障碍',
    drafting: '准备生成',
    done: '已完成'
  }
  return labels[chatStore.dialog.stage] || '了解方向'
})

// 进度基于已收集的信息维度，而非固定步数
const stageProgress = computed(() => {
  const d = chatStore.dialog
  if (d.stage === 'done') return 100
  if (d.stage === 'drafting') return 90
  // 基于轮次进度计算：每轮约 13%（7轮≈90%）
  const turnProgress = Math.min(d.turnCount / 7, 1) * 85
  return Math.max(10, turnProgress)
})

const hasPlans = computed(() =>
  (appStore.state.plans || []).some(p => !p.archived)
)

const inputPlaceholder = computed(() => {
  if (chatStore.aiStreaming) return 'AI 正在回复...'
  if (chatStore.aiTyping) return 'AI 正在输入...'
  if (chatStore.generatingPlan) return '正在生成计划...'
  const stage = chatStore.dialog.stage
  if (stage === 'probing_goal') return '说说你想改变什么...'
  if (stage === 'probing_context') return '分享一些你的现状...'
  if (stage === 'probing_obstacle') return '你觉得最大的障碍是...'
  if (stage === 'drafting') return '点击上方按钮生成计划，或继续聊聊'
  if (stage === 'done') return '计划已生成，继续聊聊？'
  return '输入消息...'
})

const canSend = computed(() => {
  return (
    !chatStore.aiStreaming &&
    !chatStore.generatingPlan &&
    (chatStore.chatInput || '').trim().length > 0
  )
})

const draftingSummaryHtml = computed(() => {
  try {
    const summary = chatStore.draftingSummary()
    return (summary && summary.html) || ''
  } catch (e) {
    return ''
  }
})

// ===== Navigation =====
function goBack() {
  appStore.goTo('home')
}

function startNewChat() {
  chatStore.startNewChat()
  // 重新初始化欢迎消息
  const now = Date.now()
  const dateLabel = new Date().toLocaleDateString('zh-CN', {
    month: 'long',
    day: 'numeric'
  })
  chatStore.chatMessages.push(
    { role: 'time', text: dateLabel, time: now },
    {
      role: 'ai',
      text: '你好！我是 LifePilot 引航员。改变从一小步开始——你想从哪个方向开始？',
      card: 'prompts',
      time: now + 1
    }
  )
  appStore.state.chatMessages = chatStore.chatMessages
  appStore.persist()
}

function goToPlan() {
  appStore.goTo('plan')
}

function goToTask() {
  appStore.goTo('task')
}

// ===== Input =====
function clearInput() {
  chatStore.chatInput = ''
}

async function handleSend() {
  if (!canSend.value) return
  const text = chatStore.chatInput
  await chatStore.sendUserMessage(text)
  ensurePlanReadyCard()
  scrollChatToBottom()
}

async function sendPrompt(p) {
  if (chatStore.aiStreaming || chatStore.generatingPlan) return
  if (typeof p !== 'string' || !p.trim()) return
  await chatStore.sendUserMessage(p)
  ensurePlanReadyCard()
  scrollChatToBottom()
}

function stopAIStream() {
  chatStore.stopStreaming()
}

// ===== Plan Generation =====
function ensurePlanReadyCard() {
  if (chatStore.dialog.stage !== 'drafting') return
  const hasPlanReady = (chatStore.chatMessages || []).some(
    m => m.card === 'plan-ready' || (m.card && m.card.type === 'summary')
  )
  if (hasPlanReady) return
  const summary = chatStore.draftingSummary()
  chatStore.chatMessages.push({
    role: 'ai',
    text: '我已经整理好了你的改变方向。点击下方按钮，让我为你生成一个可执行的计划。',
    card: summary,
    time: Date.now()
  })
  appStore.state.chatMessages = chatStore.chatMessages
  appStore.persist()
}

// ===== Plan Generation Action =====
function onGenerateClick() {
  confirmGeneratePlan()
}

// ===== AI Error Retry =====
async function onRetryAI() {
  await chatStore.retryLastAI()
  scrollChatToBottom()
}

const planGenError = ref(false)

async function confirmGeneratePlan() {
  if (chatStore.generatingPlan) return
  chatStore.generatingPlan = true
  planGenError.value = false
  try {
    const dialog = chatStore.dialog
    let plan = null

    try {
      plan = await aiStore.aiGeneratePlan(dialog)
    } catch (e) {
      appStore.logError('ai-generate-plan', e)
      planGenError.value = true
      plan = null
    }

    if (!plan) {
      // AI 失败时不生成计划，显示重试按钮
      return
    }

    appStore.addPlan(plan)

    chatStore.chatMessages.push({
      role: 'ai',
      text: '',
      card: 'plan-done',
      time: Date.now()
    })
    appStore.state.chatMessages = chatStore.chatMessages
    appStore.persist()

    chatStore.dialog.stage = 'done'
    appStore.toast('计划已生成！', 'success')
    await nextTick()
    scrollChatToBottom()
  } catch (e) {
    appStore.logError('confirmGeneratePlan', e)
    planGenError.value = true
  } finally {
    chatStore.generatingPlan = false
  }
}

// ===== Scroll =====
function scrollChatToBottom() {
  nextTick(() => {
    const el = chatBodyRef.value
    if (el) {
      el.scrollTop = el.scrollHeight
    }
  })
}

// ===== Watch for new messages & streaming text =====
watch(
  () => chatStore.chatMessages && chatStore.chatMessages.length,
  () => scrollChatToBottom()
)

watch(
  () => {
    const msgs = chatStore.chatMessages || []
    const last = msgs[msgs.length - 1]
    return last && last.text ? last.text.length : 0
  },
  () => scrollChatToBottom()
)

// 当 AI 出错时滚动到底部以展示错误卡片
watch(
  () => chatStore.aiError,
  () => scrollChatToBottom()
)

// ===== Init =====
onMounted(() => {
  if (!chatStore.chatMessages || chatStore.chatMessages.length === 0) {
    const now = Date.now()
    const dateLabel = new Date().toLocaleDateString('zh-CN', {
      month: 'long',
      day: 'numeric'
    })
    chatStore.chatMessages.push(
      { role: 'time', text: dateLabel, time: now },
      {
        role: 'ai',
        text: '你好！我是 LifePilot 引航员。改变从一小步开始——你想从哪个方向开始？',
        card: 'prompts',
        time: now + 1
      }
    )
    appStore.state.chatMessages = chatStore.chatMessages
    appStore.persist()
  }
  nextTick(() => scrollChatToBottom())
})
</script>

<style scoped>
/* === Header === */
.chat-back-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
  cursor: pointer;
  transition: background 0.2s var(--ease-soft);
}

.chat-back-btn:hover {
  background: var(--color-bg-tertiary);
}

.chat-back-btn svg,
.chat-back-btn i {
  width: 20px;
  height: 20px;
}

.chat-title {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  color: var(--color-text-primary);
}

.chat-title-avatar {
  width: 24px;
  height: 24px;
  border-radius: var(--radius-full);
  background: var(--color-primary);
  color: var(--color-text-inverse);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.chat-title-avatar svg,
.chat-title-avatar i {
  width: 16px;
  height: 16px;
}

.chat-title-text {
  font-size: var(--text-base);
  font-weight: 600;
  letter-spacing: -0.02em;
}

.chat-header-actions {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
}

.chat-header-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px var(--space-sm);
  border-radius: var(--radius-md);
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  cursor: pointer;
  transition: background 0.2s var(--ease-soft);
}

.chat-header-btn:hover {
  background: var(--color-bg-tertiary);
}

.chat-header-btn svg,
.chat-header-btn i {
  width: 16px;
  height: 16px;
}

.chat-stop-btn {
  color: var(--state-error);
}

.chat-view-plan-btn {
  color: var(--color-primary);
  font-weight: 500;
}

.chat-new-btn {
  color: var(--color-primary);
  font-weight: 500;
  background: var(--color-bg-tertiary);
}

/* === Dialog Progress === */
.dialog-progress-stage {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: var(--text-xs);
}

.dialog-progress-step {
  color: var(--color-text-tertiary);
}

.dialog-progress-label {
  color: var(--color-primary);
  font-weight: 600;
}

.dialog-turn-count {
  color: var(--color-text-tertiary);
  font-size: var(--text-xs);
  margin-left: auto;
}

/* === Chat Body === */
.chat-body {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.chat-time-sep {
  display: flex;
  justify-content: center;
  margin: var(--space-sm) 0;
}

.chat-time-sep span {
  font-size: var(--text-xs);
  color: var(--color-text-tertiary);
  padding: 2px 8px;
}

.chat-row {
  display: flex;
  gap: var(--space-sm);
  align-items: flex-end;
}

.chat-row-user {
  justify-content: flex-end;
}

.chat-row-ai {
  justify-content: flex-start;
}

.chat-avatar {
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: var(--radius-full);
  background: var(--color-primary);
  color: var(--color-text-inverse);
  display: flex;
  align-items: center;
  justify-content: center;
}

.chat-avatar svg,
.chat-avatar i {
  width: 16px;
  height: 16px;
}

.chat-ai-content {
  flex: 1 1 0%;
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  min-width: 0;
}

.chat-bubble-ai {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  word-break: break-word;
  white-space: pre-wrap;
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border-subtle);
  box-shadow: none;
  border-bottom-left-radius: 2px;
}

.chat-bubble-user {
  border-bottom-right-radius: 2px;
}

/* === Card: Prompts === */
.chat-prompts-card {
  display: flex;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-secondary);
  border-radius: var(--radius-lg);
  overflow: hidden;
  max-width: 85%;
}

.chat-prompts-accent {
  width: 4px;
  flex-shrink: 0;
  background: var(--color-primary);
}

.chat-prompts-body {
  flex: 1;
  padding: var(--space-md);
}

.chat-prompts-header {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-sm);
}

.chat-prompts-avatar {
  width: 20px;
  height: 20px;
  border-radius: var(--radius-full);
  background: var(--color-primary);
  color: var(--color-text-inverse);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.chat-prompts-avatar svg,
.chat-prompts-avatar i {
  width: 12px;
  height: 12px;
}

.chat-prompts-label {
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-primary);
  letter-spacing: -0.01em;
}

.chat-prompts {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.chat-prompt-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

.chat-prompt-btn {
  border: 1px solid var(--color-primary-200);
  color: var(--color-primary);
  background: transparent;
  padding: 8px 12px;
  border-radius: 8px;
  white-space: nowrap;
}

.chat-prompt-btn:hover {
  background: var(--color-primary-50);
  transform: none;
}

/* === AI Quick Suggestions === */
.chat-suggestions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 6px;
  max-width: 85%;
}

.chat-suggestion-btn {
  padding: 6px 12px;
  border: 1px solid var(--color-primary-200);
  border-radius: var(--radius-full);
  background: var(--color-bg-secondary);
  color: var(--color-primary);
  font-size: var(--text-sm);
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.15s var(--ease-soft), transform 0.15s var(--ease-soft);
}

.chat-suggestion-btn:hover:not(:disabled) {
  background: var(--color-primary-50);
}

.chat-suggestion-btn:active:not(:disabled) {
  transform: scale(0.97);
}

.chat-suggestion-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* === Card: Plan Ready === */
.chat-plan-ready {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  max-width: 85%;
}

.chat-card-html {
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: var(--space-md);
  box-shadow: var(--shadow-sm);
}

.chat-card-html :deep(h4) {
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--color-text-primary);
  margin-bottom: var(--space-sm);
}

.chat-card-html :deep(.summary-row) {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4px 0;
  font-size: var(--text-xs);
}

.chat-card-html :deep(.summary-row span) {
  color: var(--color-text-tertiary);
}

.chat-card-html :deep(.summary-row strong) {
  color: var(--color-text-primary);
  font-weight: 600;
}

/* === Plan Generation Error (inside plan-ready card) === */
.chat-plan-error {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  padding: var(--space-sm) var(--space-md);
  background: var(--color-danger-bg);
  border: 1px solid var(--color-danger-border);
  border-radius: var(--radius-md);
}

.chat-plan-error-header {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--state-error);
}

.chat-plan-error-header i,
.chat-plan-error-header svg {
  width: 16px;
  height: 16px;
}

.chat-plan-error-msg {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  line-height: 1.5;
}

.chat-plan-error-retry {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px var(--space-md);
  background: var(--state-error);
  color: var(--color-text-inverse);
  border-radius: var(--radius-md);
  font-size: var(--text-xs);
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s var(--ease-soft);
}

.chat-plan-error-retry:active {
  transform: scale(0.97);
}

.chat-plan-error-retry:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.chat-plan-error-retry i,
.chat-plan-error-retry svg {
  width: 14px;
  height: 14px;
}

/* === Card: Plan Done === */
.chat-plan-done {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  max-width: 85%;
}

.chat-plan-done-msg {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  padding: var(--space-md);
  background: var(--color-primary-subtle);
  border-radius: var(--radius-lg);
  font-size: var(--text-sm);
  color: var(--color-primary);
  font-weight: 600;
}

.chat-plan-done-msg svg,
.chat-plan-done-msg i {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.chat-jump-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.chat-jump-label {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
}

.chat-jump-label svg,
.chat-jump-label i {
  width: 16px;
  height: 16px;
}

.chat-jump-btn svg,
.chat-jump-btn i {
  width: 16px;
  height: 16px;
}

/* === Input Bar === */
.chat-input-bar {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.chat-input-wrap {
  position: relative;
  flex: 1 1 0%;
}

.chat-input-field {
  background: var(--color-bg-tertiary);
  border: 1px solid var(--color-border-subtle);
  border-radius: 8px;
}

.chat-input-field:disabled {
  background: var(--color-bg-tertiary);
  cursor: not-allowed;
}

.chat-send-btn {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  background: var(--color-primary);
  color: var(--color-text-inverse);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.15s var(--ease-soft);
}

.chat-send-btn svg,
.chat-send-btn i {
  width: 18px;
  height: 18px;
}

.chat-send-btn:disabled {
  background: var(--color-neutral-300);
  cursor: not-allowed;
}

/* === 语音输入按钮 === */
.chat-voice-btn {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-full);
  background: var(--color-bg-tertiary);
  color: var(--color-text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s var(--ease-soft);
}

.chat-voice-btn svg,
.chat-voice-btn i {
  width: 18px;
  height: 18px;
}

.chat-voice-btn:hover {
  background: var(--color-border-subtle);
  color: var(--color-text-primary);
}

.chat-voice-btn[data-listening="true"] {
  background: var(--color-danger);
  color: #fff;
  animation: voice-pulse 1.4s ease-in-out infinite;
}

@keyframes voice-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(240, 112, 106, 0.4); }
  50% { box-shadow: 0 0 0 8px rgba(240, 112, 106, 0); }
}

/* === AI Error Card === */
.chat-error-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  padding: var(--space-md);
  margin: var(--space-sm) 0;
  background: var(--color-danger-bg);
  border: 1px solid var(--color-danger-border);
  border-radius: var(--radius-md);
}

.chat-error-header {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--state-error);
}

.chat-error-header i,
.chat-error-header svg {
  width: 16px;
  height: 16px;
}

.chat-error-msg {
  font-size: var(--text-xs);
  color: var(--color-text-secondary);
  line-height: 1.5;
}

.chat-error-retry {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px var(--space-md);
  background: var(--state-error);
  color: var(--color-text-inverse);
  border-radius: var(--radius-md);
  font-size: var(--text-xs);
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s var(--ease-soft);
}

.chat-error-retry:active {
  transform: scale(0.97);
}

.chat-error-retry:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.chat-error-retry i,
.chat-error-retry svg {
  width: 14px;
  height: 14px;
}
</style>
