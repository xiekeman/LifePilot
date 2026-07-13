import { defineStore } from 'pinia';
import { computed } from 'vue';
import { useAppStore } from './app';
import { todayStr, daysBetween } from '../utils/date';

export const useAIStore = defineStore('ai', () => {
  const appStore = useAppStore();

  // 内置 DeepSeek 配置（写死，无需用户配置）
  const BUILTIN_CONFIG = {
    provider: 'deepseek',
    apiKey: 'sk-f77e55868d6a46c4a0efd6199103a5a5',
    baseUrl: 'https://api.deepseek.com/v1',
    model: 'deepseek-chat',
    enabled: true
  };

  // AI 永远启用（使用内置 DeepSeek）
  const isAIEnabled = computed(() => true);

  function getAIConfig() {
    return { ...BUILTIN_CONFIG };
  }

  const GOAL_LABELS = {
    career: '职业发展',
    health: '健康活力',
    learning: '学习成长',
    habit: '习惯养成',
    relation: '人际关系',
    emotion: '情绪心态',
    general: '个人成长'
  };

  const INTENSITY_LABELS = {
    relaxed: '轻松',
    standard: '标准',
    sprint: '冲刺'
  };

  function buildChatSystemPrompt(dialog) {
    const stageLabels = {
      probing_goal: '探索目标',
      probing_context: '了解背景',
      probing_obstacle: '识别障碍',
      drafting: '整理方案',
      done: '已完成'
    };
    const turn = dialog.turnCount || 0;
    const remaining = Math.max(0, 7 - turn);
    return `你是「人生引航员」，一个温暖、专业的个人成长教练。通过自然对话帮助用户明确改变目标，最终生成可执行的微步骤计划。

当前对话状态：
- 阶段：${stageLabels[dialog.stage] || dialog.stage}
- 已对话轮数：${turn} / 7
- 剩余轮数：${remaining}
- 目标方向：${GOAL_LABELS[dialog.goal] || '尚未明确'}
- 期望时长：${dialog.duration ? dialog.duration + ' 天' : '尚未明确'}
- 强度偏好：${INTENSITY_LABELS[dialog.intensity] || '尚未明确'}
- 用户背景：${dialog.context || '尚未提供'}
- 主要障碍：${dialog.obstacle || '尚未提供'}

对话原则：
- 带着生成计划的目标去聊天，每轮对话都要往收集关键信息推进
- 像朋友聊天，不要机械地问问题，根据用户回答自然过渡
- 每次只问一个问题，简短温暖，不超过 100 字，不用 markdown
- 关键信息收集优先级：①具体目标 ②当前现状 ③主要障碍 ④可用时间
- 不需要面面俱到，抓住核心信息即可生成计划，计划可以后续微调
- 轮次预算：最多 7 轮对话。当前第 ${turn} 轮，还剩 ${remaining} 轮。
- ${remaining <= 2 && remaining > 0 ? `【紧急】仅剩 ${remaining} 轮，请尽快收尾，下一轮准备标记 [READY]` : ''}
- ${remaining === 0 ? '【强制】本轮必须标记 [READY] 结束对话并生成计划' : ''}

每次回复末尾必须带标记（程序会解析，用户看不到）：
1. [SUGGEST:选项1|选项2|选项3] — 【每次必须带，无例外】给出 2-4 个快速回答选项，让用户一键选择。选项要简短（2-8字），口语化，贴近用户真实可能的回答。即使你觉得用户该自由发挥，也要给选项（可加一个"其他"选项）。
2. [READY] — 当你认为信息足够生成计划时加上此标记。可单独出现，也可与 SUGGEST 同时出现（如让用户选"生成计划"或"再聊聊"）。

【重要】[SUGGEST] 标记是强制性的。如果你回复中问了问题，就必须带 [SUGGEST]。没有例外。

示例：
"听起来你想改善睡眠。现在大概几点入睡呢？[SUGGEST:11点前|12点左右|经常熬夜]"
"之前有试过早睡吗？当时为什么没坚持下来？[SUGGEST:刷手机停不下|思绪太多|没试过]"
"很好，我已经了解你的情况，可以开始制定计划了。[READY][SUGGEST:生成计划|再聊聊]"`;
  }

  function compressChatHistory(systemPrompt, chatMessages) {
    const all = Array.isArray(chatMessages) ? chatMessages : [];
    const filtered = all.filter(m => m && (m.text || m.card));
    // 最近 6 轮 = 最多 12 条消息
    const recent = filtered.slice(-12);
    const messages = [
      { role: 'system', content: systemPrompt }
    ];
    for (const m of recent) {
      const content = typeof m.text === 'string' ? m.text : '';
      if (!content) continue;
      messages.push({
        role: m.role === 'ai' ? 'assistant' : 'user',
        content
      });
    }
    return messages;
  }

  async function callAIStream(messages, onChunk, signal) {
    const cfg = getAIConfig();
    if (!cfg.apiKey) throw new Error('未配置 API Key');

    // 创建 timeout controller（60 秒超时）
    const timeoutController = new AbortController();
    const timeoutId = setTimeout(() => timeoutController.abort(), 60000);

    // 如果外部传入了 signal，监听外部 abort
    if (signal) {
      signal.addEventListener('abort', () => timeoutController.abort());
    }

    try {
      if (cfg.provider === 'claude') {
        return await callClaudeStream(cfg, messages, onChunk, timeoutController.signal);
      }
      return await callOpenAICompatibleStream(cfg, messages, onChunk, timeoutController.signal);
    } catch (e) {
      // 将 AbortError 转换为更友好的错误信息
      if (e && (e.name === 'AbortError' || e.code === 20)) {
        throw new Error('AI 请求超时，请检查网络或稍后重试');
      }
      throw e;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  async function callOpenAICompatibleStream(cfg, messages, onChunk, signal) {
    const url = `${cfg.baseUrl.replace(/\/$/, '')}/chat/completions`;
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${cfg.apiKey}`
      },
      body: JSON.stringify({
        model: cfg.model,
        messages,
        stream: true,
        temperature: 0.7
      }),
      signal
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`AI 请求失败 (${res.status}): ${errText.slice(0, 200)}`);
    }

    if (!res.body) throw new Error('AI 响应无 body');

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let fullText = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || !trimmed.startsWith('data:')) continue;
        const data = trimmed.slice(5).trim();
        if (data === '[DONE]') continue;
        try {
          const json = JSON.parse(data);
          const content = json.choices && json.choices[0] && json.choices[0].delta && json.choices[0].delta.content;
          if (content) {
            fullText += content;
            if (onChunk) onChunk(content);
          }
        } catch (e) {
          // 忽略单行解析错误
        }
      }
    }

    return fullText;
  }

  async function callClaudeStream(cfg, messages, onChunk, signal) {
    const url = `${cfg.baseUrl.replace(/\/$/, '')}/messages`;
    const systemMsg = messages.find(m => m.role === 'system');
    const chatMsgs = messages.filter(m => m.role !== 'system');

    const body = {
      model: cfg.model,
      max_tokens: 4096,
      messages: chatMsgs,
      stream: true
    };
    if (systemMsg) body.system = systemMsg.content;

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': cfg.apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify(body),
      signal
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`Claude 请求失败 (${res.status}): ${errText.slice(0, 200)}`);
    }

    if (!res.body) throw new Error('Claude 响应无 body');

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let fullText = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || !trimmed.startsWith('data:')) continue;
        const data = trimmed.slice(5).trim();
        try {
          const json = JSON.parse(data);
          if (json.type === 'content_block_delta' && json.delta && json.delta.text) {
            fullText += json.delta.text;
            if (onChunk) onChunk(json.delta.text);
          }
        } catch (e) {
          // 忽略
        }
      }
    }

    return fullText;
  }

  function extractJSON(text) {
    if (!text) return null;
    // 优先匹配 ```json ... ``` 代码块
    const fenceMatch = text.match(/```(?:json)?\s*\n?([\s\S]*?)\n?```/);
    if (fenceMatch) {
      try {
        return JSON.parse(fenceMatch[1]);
      } catch (e) {
        // 继续尝试
      }
    }
    // 尝试直接解析
    try {
      return JSON.parse(text);
    } catch (e) {
      // 继续尝试
    }
    // 尝试从文本中提取 JSON 对象
    const objMatch = text.match(/\{[\s\S]*\}/);
    if (objMatch) {
      try {
        return JSON.parse(objMatch[0]);
      } catch (e) {
        // 放弃
      }
    }
    return null;
  }

  async function aiGeneratePlan(dialog) {
    const cfg = getAIConfig();
    if (!cfg.apiKey) throw new Error('未配置 API Key');

    const systemPrompt = `你是专业的个人成长教练。根据用户信息生成结构化的改变计划，具体到每一天。

只返回 JSON（不要其他文字），格式如下：
{
  "name": "计划名称",
  "subtitle": "副标题",
  "icon": "图标名(book-open/briefcase/heart/target/award/compass)",
  "phases": [
    {
      "name": "阶段名称",
      "milestones": [
        {
          "title": "里程碑标题",
          "desc": "里程碑描述",
          "subTasks": [
            {"title": "子任务标题", "hint": "提示", "dayOffset": 1},
            {"title": "子任务标题", "hint": "提示", "dayOffset": 1},
            {"title": "子任务标题", "hint": "提示", "dayOffset": 2}
          ]
        }
      ]
    }
  ]
}

要求：
- 时长 ${dialog.duration} 天，强度 ${dialog.intensity || '标准'}
- 生成合适数量的阶段（30天=3阶段，60天=3阶段，90天=3阶段），每阶段包含多个里程碑
- 每个里程碑覆盖约3-5天
- 【重要】每天生成 3-4 个子任务，共享同一个 dayOffset（如第1天有3个子任务，dayOffset 都是 1）
- dayOffset 是整数，从 1 递增到 ${dialog.duration}，必须连续不跳号
- 同一天的多个子任务应该涵盖不同方面（如早晨/白天/晚上，或身体/心理/行动）
- 子任务要具体、可执行、简短（如"晨间拉伸5分钟"、"记录今天3个感恩瞬间"）
- dayOffset=1 的子任务应该是今天就能完成的简单任务
- 不同天的任务尽量不同，体现循序渐进`;

    const userPrompt = `目标方向：${GOAL_LABELS[dialog.goal] || dialog.goal || '个人成长'}
时长：${dialog.duration || 30} 天
强度：${INTENSITY_LABELS[dialog.intensity] || '标准'}
背景：${dialog.context || '无'}
障碍：${dialog.obstacle || '无'}

请生成计划。`;

    let responseText;

    // 创建 timeout controller（90 秒超时，计划生成需要更长时间）
    const timeoutController = new AbortController();
    const timeoutId = setTimeout(() => timeoutController.abort(), 90000);

    try {
      if (cfg.provider === 'claude') {
        const res = await fetch(`${cfg.baseUrl.replace(/\/$/, '')}/messages`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': cfg.apiKey,
            'anthropic-version': '2023-06-01',
            'anthropic-dangerous-direct-browser-access': 'true'
          },
          body: JSON.stringify({
            model: cfg.model,
            max_tokens: 4096,
            system: systemPrompt,
            messages: [{ role: 'user', content: userPrompt }]
          }),
          signal: timeoutController.signal
        });
        if (!res.ok) throw new Error(`Claude API 错误: ${res.status}`);
        const data = await res.json();
        responseText = (data.content && data.content[0] && data.content[0].text) || '';
      } else {
        const res = await fetch(`${cfg.baseUrl.replace(/\/$/, '')}/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${cfg.apiKey}`
          },
          body: JSON.stringify({
            model: cfg.model,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: userPrompt }
            ],
            stream: false,
            temperature: 0.7
          }),
          signal: timeoutController.signal
        });
        if (!res.ok) throw new Error(`AI API 错误: ${res.status}`);
        const data = await res.json();
        responseText = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';
      }
    } catch (e) {
      if (e && (e.name === 'AbortError' || e.code === 20)) {
        throw new Error('AI 计划生成超时，请检查网络或稍后重试');
      }
      throw e;
    } finally {
      clearTimeout(timeoutId);
    }

    const planJson = extractJSON(responseText);
    if (!planJson) throw new Error('无法从 AI 响应中提取计划 JSON');

    return buildPlanFromAIJson(planJson, dialog.goal, dialog.duration, dialog.intensity, dialog.context);
  }

  function buildPlanFromAIJson(aiPlan, goal, duration, intensity) {
    const id = 'plan-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
    const now = Date.now();
    const today = todayStr();
    const totalDays = duration || 30;

    // 校验 AI 返回的数据结构
    if (!aiPlan || !Array.isArray(aiPlan.phases) || aiPlan.phases.length === 0) {
      throw new Error('AI 返回的计划数据无效：缺少 phases 数组');
    }

    const plan = {
      id,
      name: aiPlan.name || 'AI 定制计划',
      subtitle: aiPlan.subtitle || 'AI 生成',
      icon: aiPlan.icon || 'sparkles',
      currentWeek: 1,
      totalWeeks: Math.max(1, Math.ceil(totalDays / 7)),
      progressPercent: 0,
      accent: 'var(--color-primary)',
      iconBg: 'var(--color-primary-100)',
      iconColor: 'var(--color-primary)',
      chipBg: 'var(--color-primary-100)',
      chipColor: 'var(--color-primary-600)',
      todayTaskTitle: '',
      archived: false,
      meta: {
        goal: goal || 'general',
        duration: totalDays,
        intensity: intensity || 'standard',
        startDate: today,
        createdAt: now,
        aiGenerated: true
      },
      phases: []
    };

    // 解析 phases，校验每层结构，自动补全 dayOffset
    let autoDayOffset = 0; // 自动递增的 dayOffset（当 AI 未返回时使用）
    let prevDayOffset = 0;

    plan.phases = aiPlan.phases.map((phase, pi) => {
      if (!Array.isArray(phase.milestones)) {
        return { name: phase.name || `阶段 ${pi + 1}`, milestones: [] };
      }
      const milestones = phase.milestones.map((ms, mi) => {
        const milestone = {
          title: ms.title || `里程碑 ${mi + 1}`,
          desc: ms.desc || '',
          status: 'locked', // 后面根据 dayOffset 判断
          subTasks: []
        };

        if (!Array.isArray(ms.subTasks)) {
          return milestone;
        }

        milestone.subTasks = ms.subTasks.map((t, ti) => {
          // 确定 dayOffset：优先用 AI 返回的，否则自动递增
          let dayOffset;
          if (typeof t.dayOffset === 'number' && t.dayOffset > 0) {
            dayOffset = t.dayOffset;
          } else if (typeof t.dayOffset === 'string') {
            const parsed = parseInt(t.dayOffset, 10);
            dayOffset = isNaN(parsed) || parsed < 1 ? null : parsed;
          } else {
            dayOffset = null;
          }

          if (dayOffset === null) {
            // AI 没返回 dayOffset，自动递增（同组任务共享）
            // 简单策略：每个任务递增1
            autoDayOffset++;
            dayOffset = autoDayOffset;
          }

          prevDayOffset = dayOffset;

          return {
            id: `${id}-s${pi}-${mi}-${ti}-${Math.random().toString(36).slice(2, 6)}`,
            title: t.title || `任务 ${ti + 1}`,
            status: 'locked', // 初始全 locked，由日期系统解锁
            hint: t.hint || '',
            dayOffset,
            completedAt: null
          };
        });

        return milestone;
      });
      return { name: phase.name || `阶段 ${pi + 1}`, milestones };
    });

    // 第1天的任务设为 active（今天是计划第1天）
    unlockTasksByDayOffset(plan, 1);

    // 设置 todayTaskTitle
    const firstActive = findFirstActiveTask(plan);
    if (firstActive) {
      plan.todayTaskTitle = firstActive.title;
    }

    return plan;
  }

  // 根据 dayOffset 解锁任务：dayOffset <= targetDayOffset 的非 done 任务设为 active
  function unlockTasksByDayOffset(plan, targetDayOffset) {
    if (!plan || !plan.phases) return;
    let foundActiveMilestone = false;

    for (const phase of plan.phases) {
      if (!phase.milestones) continue;
      for (const ms of phase.milestones) {
        if (!ms.subTasks || ms.subTasks.length === 0) continue;

        let hasActive = false;
        let allDone = true;

        for (const t of ms.subTasks) {
          if (t.dayOffset <= targetDayOffset && t.status !== 'done') {
            t.status = 'active';
            hasActive = true;
            allDone = false;
          } else if (t.dayOffset > targetDayOffset && t.status !== 'done') {
            t.status = 'locked';
            allDone = false;
          } else if (t.status !== 'done') {
            allDone = false;
          }
        }

        // 里程碑状态：有 active 任务 → active，全完成 → done，否则 locked
        if (hasActive) {
          ms.status = 'active';
          foundActiveMilestone = true;
        } else if (allDone) {
          ms.status = 'done';
        } else {
          ms.status = 'locked';
        }
      }
    }

    // 如果没有 active 里程碑（计划全部完成），标记归档
    if (!foundActiveMilestone) {
      const hasAnyTask = plan.phases.some(p => p.milestones?.some(ms => ms.subTasks?.length > 0));
      const allDone = plan.phases.every(p => p.milestones?.every(ms => ms.subTasks?.every(t => t.status === 'done')));
      if (hasAnyTask && allDone) {
        plan.archived = true;
        plan.completedAt = Date.now();
      }
    }
  }

  function findFirstActiveTask(plan) {
    for (const phase of plan.phases || []) {
      for (const ms of phase.milestones || []) {
        if (ms.status === 'active') {
          for (const t of ms.subTasks || []) {
            if (t.status === 'active') return t;
          }
        }
      }
    }
    return null;
  }

  // AI 调整现有计划（保留 id、已完成任务状态，替换 phases 内容）
  async function aiAdjustPlan(plan, instruction) {
    const cfg = getAIConfig();
    if (!cfg.apiKey) throw new Error('未配置 API Key');

    // 提取原计划结构供 AI 参考
    const oldPhases = (plan.phases || []).map(ph => ({
      name: ph.name,
      milestones: (ph.milestones || []).map(ms => ({
        title: ms.title,
        desc: ms.desc,
        subTasks: (ms.subTasks || []).map(t => ({
          title: t.title,
          hint: t.hint,
          dayOffset: t.dayOffset,
          status: t.status
        }))
      }))
    }));

    const goalLabel = GOAL_LABELS[plan.meta?.goal] || '个人成长';
    const duration = plan.meta?.duration || 30;
    const intensity = INTENSITY_LABELS[plan.meta?.intensity] || '标准';

    const systemPrompt = `你是专业的个人成长教练。用户要调整现有计划。根据调整指令，重新生成计划内容。

只返回 JSON（不要其他文字），格式如下：
{
  "name": "计划名称",
  "subtitle": "副标题",
  "phases": [
    {
      "name": "阶段名称",
      "milestones": [
        {
          "title": "里程碑标题",
          "desc": "里程碑描述",
          "subTasks": [
            {"title": "子任务标题", "hint": "提示", "dayOffset": 1}
          ]
        }
      ]
    }
  ]
}

要求：
- 原计划时长 ${duration} 天，强度 ${intensity}
- 每天生成 3-4 个子任务，共享同一个 dayOffset
- dayOffset 是整数，从 1 递增到 ${duration}，必须连续不跳号
- 根据用户调整指令修改内容，未提及的部分保持合理`;

    const userPrompt = `原计划信息：
- 名称：${plan.name}
- 方向：${goalLabel}
- 时长：${duration} 天
- 强度：${intensity}

原计划结构：
${JSON.stringify(oldPhases, null, 2)}

用户调整指令：${instruction || '请优化这个计划'}

请根据调整指令重新生成计划。`;

    const timeoutController = new AbortController();
    const timeoutId = setTimeout(() => timeoutController.abort(), 90000);

    let responseText;
    try {
      const res = await fetch(`${cfg.baseUrl.replace(/\/$/, '')}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${cfg.apiKey}`
        },
        body: JSON.stringify({
          model: cfg.model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          stream: false,
          temperature: 0.7
        }),
        signal: timeoutController.signal
      });
      if (!res.ok) throw new Error(`AI API 错误: ${res.status}`);
      const data = await res.json();
      responseText = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';
    } catch (e) {
      if (e && (e.name === 'AbortError' || e.code === 20)) {
        throw new Error('AI 计划调整超时，请检查网络或稍后重试');
      }
      throw e;
    } finally {
      clearTimeout(timeoutId);
    }

    const planJson = extractJSON(responseText);
    if (!planJson) throw new Error('无法从 AI 响应中提取计划 JSON');

    // 用新内容替换原计划的 phases，保留 id 和已完成任务状态
    return rebuildPlanFromAdjustment(plan, planJson);
  }

  // 用 AI 返回的新内容重建计划，保留原 id 和已完成任务状态
  function rebuildPlanFromAdjustment(oldPlan, aiPlan) {
    const newPlan = { ...oldPlan };
    newPlan.name = aiPlan.name || oldPlan.name;
    newPlan.subtitle = aiPlan.subtitle || oldPlan.subtitle;
    if (aiPlan.icon) newPlan.icon = aiPlan.icon;

    // 构建旧任务标题到已完成状态的映射
    const oldDoneTasks = new Map();
    for (const ph of oldPlan.phases || []) {
      for (const ms of ph.milestones || []) {
        for (const t of ms.subTasks || []) {
          if (t.title && t.status === 'done') {
            oldDoneTasks.set(t.title, t);
          }
        }
      }
    }

    const planId = oldPlan.id;
    let autoDayOffset = 0;

    if (Array.isArray(aiPlan.phases)) {
      newPlan.phases = aiPlan.phases.map((phase, pi) => {
        if (!Array.isArray(phase.milestones)) {
          return { name: phase.name || `阶段 ${pi + 1}`, milestones: [] };
        }
        const milestones = phase.milestones.map((ms, mi) => {
          const milestone = {
            title: ms.title || `里程碑 ${mi + 1}`,
            desc: ms.desc || '',
            status: 'locked',
            subTasks: []
          };

          if (!Array.isArray(ms.subTasks)) return milestone;

          milestone.subTasks = ms.subTasks.map((t, ti) => {
            let dayOffset;
            if (typeof t.dayOffset === 'number' && t.dayOffset > 0) {
              dayOffset = t.dayOffset;
            } else {
              autoDayOffset++;
              dayOffset = autoDayOffset;
            }

            const oldMatch = oldDoneTasks.get(t.title);
            const status = oldMatch ? 'done' : 'locked';

            return {
              id: `${planId}-s${pi}-${mi}-${ti}-${Math.random().toString(36).slice(2, 6)}`,
              title: t.title || `任务 ${ti + 1}`,
              status,
              hint: t.hint || '',
              dayOffset,
              completedAt: oldMatch ? oldMatch.completedAt : null
            };
          });

          return milestone;
        });
        return { name: phase.name || `阶段 ${pi + 1}`, milestones };
      });
    }

    // 基于当前日期重新解锁
    const startDate = oldPlan.meta?.startDate;
    if (startDate) {
      const todayOffset = Math.max(1, daysBetween(startDate, todayStr()) + 1);
      unlockTasksByDayOffset(newPlan, todayOffset);
    } else {
      unlockTasksByDayOffset(newPlan, 1);
    }

    const firstActive = findFirstActiveTask(newPlan);
    newPlan.todayTaskTitle = firstActive ? firstActive.title : '';

    return newPlan;
  }

  // 兜底：为 AI 回复生成快速回答选项（当 AI 忘记带 [SUGGEST] 时）
  async function generateSuggestions(questionText) {
    const cfg = getAIConfig();
    if (!cfg.apiKey || !questionText) return null;

    const timeoutController = new AbortController();
    const timeoutId = setTimeout(() => timeoutController.abort(), 20000);

    try {
      const systemPrompt = '你是一个选项生成器。根据教练的问题，生成2-4个简短的快速回答选项，让用户一键选择。选项要简短（2-8字），口语化，贴近用户真实可能的回答。只返回格式：[SUGGEST:选项1|选项2|选项3]，不要其他文字。';
      const userPrompt = `教练的问题：${questionText}\n\n生成快速回答选项。`;

      const res = await fetch(`${cfg.baseUrl.replace(/\/$/, '')}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${cfg.apiKey}`
        },
        body: JSON.stringify({
          model: cfg.model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          stream: false,
          temperature: 0.8,
          max_tokens: 80
        }),
        signal: timeoutController.signal
      });

      if (!res.ok) return null;
      const data = await res.json();
      const text = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';

      const match = text.match(/\[SUGGEST:([^\]]+)\]/i);
      if (match) {
        return match[1].split('|').map(s => s.trim()).filter(Boolean).slice(0, 4);
      }
      return null;
    } catch (e) {
      return null;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  // AI 生成周报
  async function aiGenerateWeeklyReport(state) {
    const cfg = getAIConfig();
    if (!cfg.apiKey) throw new Error('未配置 API Key');

    const plans = (state.plans || []).filter(p => !p.archived);
    const reflections = state.reflections || [];
    const user = state.user || {};

    // 本周反思
    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const weekReflections = reflections.filter(r => (r.createdAt || 0) >= weekAgo);

    // 本周完成任务统计
    let weekDoneCount = 0;
    let weekTotalCount = 0;
    const planStats = [];
    for (const plan of plans) {
      let done = 0;
      let total = 0;
      for (const ph of plan.phases || []) {
        for (const ms of ph.milestones || []) {
          for (const t of ms.subTasks || []) {
            total++;
            if (t.status === 'done') {
              done++;
              if ((t.completedAt || 0) >= weekAgo) weekDoneCount++;
            }
          }
        }
      }
      weekTotalCount += total;
      planStats.push({
        name: plan.name,
        progress: plan.progressPercent || 0,
        done,
        total
      });
    }

    const systemPrompt = `你是「人生引航员」，一个温暖、专业的个人成长教练。根据用户本周的数据，生成一份周报。

只返回 JSON（不要其他文字），格式如下：
{
  "summary": "本周总体总结（1-2句话，温暖鼓励）",
  "stats": {
    "highlight": "本周亮点（1句话）",
    "suggestion": "改进建议（1句话）"
  },
  "encouragement": "下周鼓励语（1-2句话，具体不空洞）",
  "nextFocus": "下周建议关注的方向（1句话）"
}

要求：
- 语气温暖、真诚、具体，不要空洞的鸡汤
- 基于实际数据给出有针对性的反馈
- 如果完成率低，温柔地鼓励而非批评
- 如果完成率高，真诚赞美并建议适当挑战
- 不超过 200 字`;

    const userPrompt = `用户信息：
- 连续打卡：${user.streak || 0} 天
- 总打卡次数：${user.totalCheckIns || 0}

本周数据：
- 本周完成任务：${weekDoneCount} 个
- 总任务数：${weekTotalCount} 个
- 本周反思数：${weekReflections.length} 条

各计划进度：
${planStats.map(p => `- ${p.name}: ${p.done}/${p.total} (${p.progress}%)`).join('\n')}

本周反思内容：
${weekReflections.map(r => `- [${r.mood || '未记录'}] ${r.text || '无文字'}`).join('\n') || '本周无反思记录'}

请生成本周周报。`;

    const timeoutController = new AbortController();
    const timeoutId = setTimeout(() => timeoutController.abort(), 30000);

    try {
      const res = await fetch(`${cfg.baseUrl.replace(/\/$/, '')}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${cfg.apiKey}`
        },
        body: JSON.stringify({
          model: cfg.model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          stream: false,
          temperature: 0.8
        }),
        signal: timeoutController.signal
      });

      if (!res.ok) throw new Error(`AI API 错误: ${res.status}`);
      const data = await res.json();
      const text = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';

      const report = extractJSON(text);
      if (!report) throw new Error('无法解析周报数据');
      return {
        ...report,
        generatedAt: Date.now(),
        weekDoneCount,
        weekTotalCount,
        weekReflectionCount: weekReflections.length,
        streak: user.streak || 0
      };
    } catch (e) {
      if (e && (e.name === 'AbortError' || e.code === 20)) {
        throw new Error('AI 周报生成超时，请稍后重试');
      }
      throw e;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  // AI 建议调整任务难度
  async function aiSuggestDifficultyAdjustment(plan, recentStats) {
    const cfg = getAIConfig();
    if (!cfg.apiKey) return null;

    const systemPrompt = `你是个人成长教练。根据用户最近的完成情况，判断是否需要调整任务难度，并给出建议。

只返回 JSON（不要其他文字），格式如下：
{
  "action": "increase | decrease | keep",
  "reason": "判断理由（1句话）",
  "suggestion": "具体建议（1句话，如"明天尝试延长拉伸时间到10分钟"或"将任务简化为3分钟"）"
}

判断原则：
- 连续3天以上全部完成 → increase，建议适当加难度
- 连续3天以上完成率低于50% → decrease，建议降低难度
- 其他情况 → keep`;

    const userPrompt = `计划名称：${plan.name}
计划方向：${GOAL_LABELS[plan.meta?.goal] || '个人成长'}
强度：${INTENSITY_LABELS[plan.meta?.intensity] || '标准'}

最近完成情况：
${recentStats.map(s => `- 第${s.dayOffset}天: ${s.doneCount}/${s.totalCount} 完成`).join('\n')}

请判断是否需要调整难度。`;

    const timeoutController = new AbortController();
    const timeoutId = setTimeout(() => timeoutController.abort(), 20000);

    try {
      const res = await fetch(`${cfg.baseUrl.replace(/\/$/, '')}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${cfg.apiKey}`
        },
        body: JSON.stringify({
          model: cfg.model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          stream: false,
          temperature: 0.6,
          max_tokens: 200
        }),
        signal: timeoutController.signal
      });

      if (!res.ok) return null;
      const data = await res.json();
      const text = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';
      return extractJSON(text);
    } catch (e) {
      return null;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  return {
    isAIEnabled,
    getAIConfig,
    buildChatSystemPrompt,
    compressChatHistory,
    callAIStream,
    callOpenAICompatibleStream,
    callClaudeStream,
    extractJSON,
    aiGeneratePlan,
    buildPlanFromAIJson,
    aiAdjustPlan,
    generateSuggestions,
    aiGenerateWeeklyReport,
    aiSuggestDifficultyAdjustment
  };
});
