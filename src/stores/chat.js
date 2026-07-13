import { defineStore } from 'pinia';
import { reactive, ref, watch } from 'vue';
import { useAppStore } from './app';
import { useAIStore } from './ai';

const GOAL_KEYWORDS = {
  career: ['工作', '职业', '求职', '简历', '面试', '跳槽', '转行', '晋升', '职场', '薪资', '升职', '打工', '副业', '事业'],
  health: ['健康', '锻炼', '跑步', '健身', '减肥', '减脂', '早睡', '早起', '睡眠', '饮食', '运动', '暴饮暴食', '熬夜', '体能'],
  learning: ['学习', '编程', '英语', '读书', '写作', '技能', '课程', '语言', '算法', '考研', '知识', '看书', '背单词'],
  habit: ['习惯', '自律', '晨起', '冥想', '日记', '打卡', '专注', '时间管理', '拖延', '坚持'],
  relation: ['关系', '恋爱', '家人', '朋友', '沟通', '婚姻', '社交', '亲情', '爱情', '同事关系'],
  emotion: ['情绪', '焦虑', '压力', '抑郁', '心态', '放松', '心情', '内耗', '烦躁', '自卑', '自信']
};

const VAGUE_KEYWORDS = ['迷茫', '不知道', '不清楚', '没想好', '随便', '都可以', '不确定', '再说', '看看'];

function buildGoalLabels() {
  return {
    career: '职业发展',
    health: '健康活力',
    learning: '学习成长',
    habit: '习惯养成',
    relation: '人际关系',
    emotion: '情绪心态',
    general: '个人成长'
  };
}

export const useChatStore = defineStore('chat', () => {
  const appStore = useAppStore();

  const dialog = reactive({
    stage: 'probing_goal',
    goal: null,
    goalRaw: '',
    duration: null,
    intensity: null,
    context: '',
    obstacle: '',
    turnCount: 0
  });

  // chatMessages 与 appStore.state.chatMessages 保持同步
  const chatMessages = ref(Array.isArray(appStore.state.chatMessages) ? appStore.state.chatMessages : []);

  watch(
    () => appStore.state.chatMessages,
    (newVal) => {
      if (Array.isArray(newVal) && newVal !== chatMessages.value) {
        chatMessages.value = newVal;
      }
    },
    { flush: 'sync' }
  );

  const chatInput = ref('');
  const aiTyping = ref(false);
  const aiStreaming = ref(false);
  const generatingPlan = ref(false);
  const aiError = ref(null);
  const lastAIMessages = ref(null);

  let abortController = null;

  // ===== 关键词检测 =====
  function detectGoal(text) {
    if (!text) return null;
    for (const [goal, keywords] of Object.entries(GOAL_KEYWORDS)) {
      for (const kw of keywords) {
        if (text.includes(kw)) return goal;
      }
    }
    return null;
  }

  function detectDuration(text) {
    if (!text) return null;
    if (/30\s*天|4\s*周|一个月|1个月|一月/.test(text)) return 30;
    if (/60\s*天|8\s*周|两个月|2个月|二月/.test(text)) return 60;
    if (/90\s*天|12\s*周|三个月|3个月|三月/.test(text)) return 90;
    // 也尝试提取数字
    const m = text.match(/(\d+)\s*天/);
    if (m) {
      const n = parseInt(m[1], 10);
      if (n > 0) return n;
    }
    return null;
  }

  function detectIntensity(text) {
    if (!text) return null;
    if (/轻松|缓和|温和|慢慢|渐进|简单/.test(text)) return 'relaxed';
    if (/冲刺|高强度|严格|挑战|密集|魔鬼|强化/.test(text)) return 'sprint';
    if (/标准|普通|正常|适中/.test(text)) return 'standard';
    return null;
  }

  function isVague(text) {
    if (!text) return true;
    return VAGUE_KEYWORDS.some(kw => text.includes(kw));
  }

  // 检测用户主动要求生成计划
  const GENERATE_KEYWORDS = ['生成计划', '直接生成', '开始生成', '可以了', '够了', '就这样', '生成吧', '制定计划', '出计划', '帮我生成', '开始吧'];
  function wantsGenerate(text) {
    if (!text) return false;
    return GENERATE_KEYWORDS.some(kw => text.includes(kw));
  }

  // 解析 AI 回复中的 [READY] 和 [SUGGEST:...] 标记
  function parseAIMarkers(text) {
    let cleanText = text || '';
    let ready = false;
    let suggestions = null;

    // [READY]
    if (/\[READY\]/i.test(cleanText)) {
      ready = true;
      cleanText = cleanText.replace(/\[READY\]/gi, '');
    }

    // [SUGGEST:选项1|选项2|选项3]
    const suggestMatch = cleanText.match(/\[SUGGEST:([^\]]+)\]/i);
    if (suggestMatch) {
      suggestions = suggestMatch[1].split('|').map(s => s.trim()).filter(Boolean);
      cleanText = cleanText.replace(/\[SUGGEST:[^\]]+\]/gi, '');
    }

    cleanText = cleanText.trim();
    return { text: cleanText, ready, suggestions };
  }

  // ===== 状态机推进 =====
  function advanceState(text) {
    const stage = dialog.stage;

    // 用户主动要求生成计划：直接进入 drafting
    if (wantsGenerate(text)) {
      if (!dialog.duration) dialog.duration = 30;
      if (!dialog.intensity) dialog.intensity = 'standard';
      dialog.stage = 'drafting';
      return true;
    }

    // 轮次上限保护：第 7 轮强制进入 drafting
    if (dialog.turnCount >= 7 && stage !== 'drafting' && stage !== 'done') {
      if (!dialog.duration) dialog.duration = 30;
      if (!dialog.intensity) dialog.intensity = 'standard';
      if (!dialog.goal) dialog.goal = 'general';
      dialog.stage = 'drafting';
      return true;
    }

    if (stage === 'probing_goal') {
      const goal = detectGoal(text);
      if (goal) {
        dialog.goal = goal;
        dialog.goalRaw = text;
        const dur = detectDuration(text);
        if (dur) dialog.duration = dur;
        const inten = detectIntensity(text);
        if (inten) dialog.intensity = inten;
        dialog.stage = 'probing_context';
        return true;
      }
      if (!isVague(text)) {
        // 虽未命中关键词但有明确意图
        dialog.goal = 'general';
        dialog.goalRaw = text;
        const dur = detectDuration(text);
        if (dur) dialog.duration = dur;
        const inten = detectIntensity(text);
        if (inten) dialog.intensity = inten;
        dialog.stage = 'probing_context';
        return true;
      }
      return false;
    }

    if (stage === 'probing_context') {
      // 累积背景信息，不强制推进——让 AI 决定何时信息足够
      dialog.context = dialog.context ? dialog.context + '；' + text : text;
      if (!dialog.duration) {
        const dur = detectDuration(text);
        if (dur) dialog.duration = dur;
      }
      if (!dialog.intensity) {
        const inten = detectIntensity(text);
        if (inten) dialog.intensity = inten;
      }
      // 进入障碍探索阶段（首次提供背景后）
      if (dialog.stage === 'probing_context') {
        dialog.stage = 'probing_obstacle';
      }
      return true;
    }

    if (stage === 'probing_obstacle') {
      // 累积障碍信息，不自动推进到 drafting——由 AI [READY] 或用户主动触发
      dialog.obstacle = dialog.obstacle ? dialog.obstacle + '；' + text : text;
      if (!dialog.duration) dialog.duration = 30;
      if (!dialog.intensity) dialog.intensity = 'standard';
      // 保持 probing_obstacle，让 AI 继续对话或标记 READY
      return true;
    }

    return false;
  }

  // ===== 模板回复 =====
  function generateReply(text) {
    const stage = dialog.stage;
    const labels = buildGoalLabels();

    if (stage === 'probing_goal') {
      // 目标未识别
      if (isVague(text)) {
        return {
          role: 'ai',
          text: '没关系，改变从觉察开始。你最近最常想的事情是什么？工作、健康、学习、关系，还是情绪？'
        };
      }
      return {
        role: 'ai',
        text: '我感受到了你的想法。能具体说说你想在哪个方面有所改变吗？比如职业、健康、学习、习惯、人际关系或情绪心态？'
      };
    }

    if (stage === 'probing_context') {
      const goalLabel = labels[dialog.goal] || '你的目标';
      return {
        role: 'ai',
        text: `好的，${goalLabel}是个很棒的方向。能多告诉我一些你的现状吗？比如你的背景、目前的情况。`
      };
    }

    if (stage === 'probing_obstacle') {
      return {
        role: 'ai',
        text: '谢谢分享。在追求这个目标的过程中，你觉得最大的障碍或挑战是什么？'
      };
    }

    if (stage === 'drafting' || stage === 'done') {
      return { role: 'ai', card: draftingSummary() };
    }

    return { role: 'ai', text: '我理解了。' };
  }

  function draftingSummary() {
    const labels = buildGoalLabels();
    const goalLabel = labels[dialog.goal] || '个人成长';
    const durLabel = dialog.duration ? `${dialog.duration} 天` : '30 天';
    const intenLabel = { relaxed: '轻松', standard: '标准', sprint: '冲刺' }[dialog.intensity] || '标准';

    const phaseCount = dialog.duration === 90 ? 3 : dialog.duration === 60 ? 2 : 1;
    const phases = [];
    for (let i = 0; i < phaseCount; i++) phases.push(`第${i + 1}阶段`);

    const html = `<div class="draft-summary">
      <h4>你的改变计划</h4>
      <div class="summary-row"><span>方向</span><strong>${goalLabel}</strong></div>
      <div class="summary-row"><span>时长</span><strong>${durLabel}</strong></div>
      <div class="summary-row"><span>强度</span><strong>${intenLabel}</strong></div>
      <div class="summary-row"><span>阶段</span><strong>${phases.join(' → ')}</strong></div>
      ${dialog.context ? `<div class="summary-row"><span>背景</span><strong>${dialog.context}</strong></div>` : ''}
      ${dialog.obstacle ? `<div class="summary-row"><span>障碍</span><strong>${dialog.obstacle}</strong></div>` : ''}
    </div>`;

    return { type: 'summary', html };
  }

  // ===== 发送消息 =====
  async function sendUserMessage(text) {
    const trimmed = (text || '').trim();
    if (!trimmed) return;

    // 清除上一次的 AI 错误状态
    aiError.value = null;

    // 同步 chatMessages 与 appStore
    if (Array.isArray(appStore.state.chatMessages) && appStore.state.chatMessages !== chatMessages.value) {
      chatMessages.value = appStore.state.chatMessages;
    }

    chatMessages.value.push({ role: 'user', text: trimmed, time: Date.now() });
    chatInput.value = '';
    dialog.turnCount++;

    // 推进状态机
    advanceState(trimmed);

    // 尝试 AI 回复（必须使用 AI，不回退到模板）
    const aiStore = useAIStore();
    let aiReplyText = null;

    aiStreaming.value = true;
    const placeholder = { role: 'ai', text: '', time: Date.now(), streaming: true };
    chatMessages.value.push(placeholder);

    abortController = new AbortController();
    let messages = null;
    let needsFallbackSuggestions = false;
    try {
      const systemPrompt = aiStore.buildChatSystemPrompt(dialog);
      // 排除占位消息本身
      const historyForAI = chatMessages.value.slice(0, -1);
      messages = aiStore.compressChatHistory(systemPrompt, historyForAI);
      // 保存本次 AI 请求参数以便重试
      lastAIMessages.value = messages;

      aiReplyText = await aiStore.callAIStream(messages, (chunk) => {
        placeholder.text += chunk;
      }, abortController.signal);

      // 解析 AI 回复中的 [READY] 和 [SUGGEST:...] 标记
      const parsed = parseAIMarkers(aiReplyText || '');
      placeholder.text = parsed.text;
      placeholder.streaming = false;
      if (parsed.suggestions && parsed.suggestions.length) {
        placeholder.suggestions = parsed.suggestions;
      } else if (/[？?]/.test(parsed.text)) {
        // AI 忘记带 [SUGGEST] 但回复中有问号，需要兜底生成
        needsFallbackSuggestions = true;
      }

      // AI 标记信息足够，推进到 drafting
      if (parsed.ready && dialog.stage !== 'drafting' && dialog.stage !== 'done') {
        if (!dialog.duration) dialog.duration = 30;
        if (!dialog.intensity) dialog.intensity = 'standard';
        dialog.stage = 'drafting';
      }
    } catch (e) {
      // 移除占位消息
      const idx = chatMessages.value.indexOf(placeholder);
      if (idx !== -1) chatMessages.value.splice(idx, 1);
      aiReplyText = null;
      // 记录错误信息，显示错误卡片供用户重试
      aiError.value = (e && e.message) || 'AI 调用失败，请重试';
      appStore.logError('ai-stream', e);
    } finally {
      abortController = null;
      aiStreaming.value = false;
    }

    // 兜底：AI 忘记给建议时，异步生成快速回答选项
    if (needsFallbackSuggestions && placeholder.text) {
      const questionText = placeholder.text;
      aiStore.generateSuggestions(questionText).then(suggestions => {
        if (suggestions && suggestions.length) {
          const idx = chatMessages.value.indexOf(placeholder);
          if (idx !== -1) {
            chatMessages.value[idx].suggestions = suggestions;
            appStore.state.chatMessages = chatMessages.value;
            appStore.persist();
          }
        }
      }).catch(() => {});
    }

    // AI 失败时不回退到模板，保留错误状态供错误卡片显示，等待用户重试

    // 持久化
    appStore.state.chatMessages = chatMessages.value;
    appStore.persist();
  }

  // ===== 重试上一次 AI 请求 =====
  async function retryLastAI() {
    if (!lastAIMessages.value) return;
    const aiStore = useAIStore();
    // 清除错误状态
    aiError.value = null;
    aiStreaming.value = true;
    const placeholder = { role: 'ai', text: '', time: Date.now(), streaming: true };
    chatMessages.value.push(placeholder);

    abortController = new AbortController();
    let needsFallbackSuggestions = false;
    try {
      const aiReplyText = await aiStore.callAIStream(
        lastAIMessages.value,
        (chunk) => { placeholder.text += chunk; },
        abortController.signal
      );
      const parsed = parseAIMarkers(aiReplyText || '');
      placeholder.text = parsed.text;
      placeholder.streaming = false;
      if (parsed.suggestions && parsed.suggestions.length) {
        placeholder.suggestions = parsed.suggestions;
      } else if (/[？?]/.test(parsed.text)) {
        needsFallbackSuggestions = true;
      }
      if (parsed.ready && dialog.stage !== 'drafting' && dialog.stage !== 'done') {
        if (!dialog.duration) dialog.duration = 30;
        if (!dialog.intensity) dialog.intensity = 'standard';
        dialog.stage = 'drafting';
      }
    } catch (e) {
      const idx = chatMessages.value.indexOf(placeholder);
      if (idx !== -1) chatMessages.value.splice(idx, 1);
      aiError.value = (e && e.message) || 'AI 调用失败，请重试';
      appStore.logError('ai-stream-retry', e);
    } finally {
      abortController = null;
      aiStreaming.value = false;
    }

    // 兜底：AI 忘记给建议时，异步生成快速回答选项
    if (needsFallbackSuggestions && placeholder.text) {
      const questionText = placeholder.text;
      aiStore.generateSuggestions(questionText).then(suggestions => {
        if (suggestions && suggestions.length) {
          const idx = chatMessages.value.indexOf(placeholder);
          if (idx !== -1) {
            chatMessages.value[idx].suggestions = suggestions;
            appStore.state.chatMessages = chatMessages.value;
            appStore.persist();
          }
        }
      }).catch(() => {});
    }

    appStore.state.chatMessages = chatMessages.value;
    appStore.persist();
  }

  function clearAIError() {
    aiError.value = null;
  }

  function sendPrompt(prompt) {
    if (typeof prompt === 'string' && prompt.trim()) {
      sendUserMessage(prompt);
    }
  }

  function stopStreaming() {
    if (abortController) {
      abortController.abort();
      abortController = null;
    }
    aiStreaming.value = false;
  }

  function resetDialog() {
    dialog.stage = 'probing_goal';
    dialog.goal = null;
    dialog.goalRaw = '';
    dialog.duration = null;
    dialog.intensity = null;
    dialog.context = '';
    dialog.obstacle = '';
    dialog.turnCount = 0;
  }

  // 新建会话：清空消息、重置状态机、清除错误
  function startNewChat() {
    chatMessages.value = [];
    appStore.state.chatMessages = [];
    aiError.value = null;
    aiStreaming.value = false;
    generatingPlan.value = false;
    lastAIMessages.value = null;
    if (abortController) {
      abortController.abort();
      abortController = null;
    }
    resetDialog();
    appStore.persist();
  }

  return {
    dialog,
    chatMessages,
    chatInput,
    aiTyping,
    aiStreaming,
    generatingPlan,
    aiError,
    lastAIMessages,
    detectGoal,
    detectDuration,
    detectIntensity,
    isVague,
    wantsGenerate,
    parseAIMarkers,
    generateReply,
    draftingSummary,
    sendUserMessage,
    sendPrompt,
    stopStreaming,
    resetDialog,
    startNewChat,
    retryLastAI,
    clearAIError
  };
});
