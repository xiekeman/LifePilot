// 6 套参数化计划模板 + 计划生成函数
import { todayStr } from '../utils/date.js';

// duration(天) → 周数映射
const DURATION_TO_WEEKS = { 30: 4, 60: 9, 90: 13 };
// intensity → 每里程碑任务数映射
const INTENSITY_TO_TASK_COUNT = { relaxed: 2, standard: 3, sprint: 4 };

// 将 totalWeeks 分配到 3 个阶段，返回每阶段的 { start, end } 周区间
function distributeWeeks(totalWeeks, phaseCount = 3) {
  const base = Math.floor(totalWeeks / phaseCount);
  const remainder = totalWeeks % phaseCount;
  const ranges = [];
  let start = 1;
  for (let i = 0; i < phaseCount; i++) {
    const weeks = base + (i < remainder ? 1 : 0);
    ranges.push({ start, end: start + weeks - 1 });
    start += weeks;
  }
  return ranges;
}

// 根据阶段周区间与里程碑位置生成 weekLabel
function buildWeekLabel(range, msIdx, totalMs) {
  if (totalMs <= 1) {
    return range.start === range.end ? `第${range.start}周` : `第${range.start}-${range.end}周`;
  }
  const span = range.end - range.start + 1;
  const msStart = range.start + Math.floor((msIdx * span) / totalMs);
  const msEnd = range.start + Math.floor(((msIdx + 1) * span) / totalMs) - 1;
  if (msStart >= msEnd) return `第${msStart}周`;
  return `第${msStart}-${msEnd}周`;
}

// 6 套计划模板定义
export const planTemplates = {
  // === 职业转型 ===
  career: {
    name: '职业转型计划',
    subtitle: '从认知盘点到行动冲刺，稳步完成转型',
    icon: 'briefcase',
    accent: 'var(--color-primary)',
    iconBg: 'var(--color-primary-100)',
    iconColor: 'var(--color-primary)',
    chipBg: 'var(--color-primary-100)',
    chipColor: 'var(--color-primary-600)',
    phases: [
      {
        name: '认知盘点',
        milestones: [
          {
            title: '自我盘点',
            desc: '厘清现状与转型动机，建立清晰起点',
            subTasks: [
              { title: '梳理当前职业技能矩阵', hint: '列出你擅长与生疏的技能各 5 项' },
              { title: '写下转型动机清单', hint: '回答：为什么是现在？最想改变什么？' },
              { title: '访谈 1 位目标行业从业者', hint: '15 分钟即可，重点问日常与门槛' },
              { title: '列出 3 个候选转型方向', hint: '每个方向写一句话可行性评估' }
            ]
          },
          {
            title: '方向确认',
            desc: '在候选方向中选定主攻目标',
            subTasks: [
              { title: '对比 3 个方向的可行性', hint: '从兴趣、能力、市场三维度打分' },
              { title: '选定 1 个主攻方向', hint: '写下你的决定与理由' },
              { title: '制定转型成功标准', hint: '3 个月后达到什么状态算成功？' },
              { title: '与家人沟通转型计划', hint: '分享你的方向与时间表' }
            ]
          }
        ]
      },
      {
        name: '能力构建',
        milestones: [
          {
            title: '技能差距分析',
            desc: '识别目标岗位所需能力与自身差距',
            subTasks: [
              { title: '列出目标岗位核心技能', hint: '从招聘 JD 中提取高频要求' },
              { title: '评估自身差距', hint: '按已具备/部分具备/不具备分类' },
              { title: '选定 2 项优先补齐技能', hint: '选影响最大、最难速成的' },
              { title: '报名相关课程或社群', hint: '至少加入 1 个学习载体' }
            ]
          },
          {
            title: '学习与实践',
            desc: '在真实场景中打磨新能力',
            subTasks: [
              { title: '完成第一模块学习', hint: '按课程节奏推进，不跳跃' },
              { title: '产出 1 个实践作品', hint: '可展示的小项目或案例' },
              { title: '获取行业反馈', hint: '找 2 位前辈点评你的作品' },
              { title: '迭代优化作品', hint: '根据反馈做一轮改进' }
            ]
          }
        ]
      },
      {
        name: '行动冲刺',
        milestones: [
          {
            title: '求职准备',
            desc: '完成简历、作品集与人脉储备',
            subTasks: [
              { title: '优化简历', hint: '针对目标岗位重写经历描述' },
              { title: '准备作品集', hint: '整理 2-3 个代表作品' },
              { title: '模拟面试 3 次', hint: '找朋友或对镜练习' },
              { title: '拓展 10 位行业人脉', hint: '通过活动或社群主动连接' }
            ]
          },
          {
            title: '投递冲刺',
            desc: '持续投递并复盘迭代',
            subTasks: [
              { title: '本周投递 5 个岗位', hint: '保证数量而非完美' },
              { title: '跟进面试反馈', hint: '主动询问结果与建议' },
              { title: '复盘每次面试', hint: '记录答得不好的问题' },
              { title: '调整求职策略', hint: '根据反馈优化方向' }
            ]
          }
        ]
      }
    ]
  },

  // === 健康习惯 ===
  health: {
    name: '健康习惯计划',
    subtitle: '从启动期到习惯化，让运动成为日常',
    icon: 'dumbbell',
    accent: 'var(--state-success)',
    iconBg: 'rgba(90,143,92,0.1)',
    iconColor: 'var(--state-success)',
    chipBg: 'rgba(90,143,92,0.1)',
    chipColor: 'var(--state-success)',
    phases: [
      {
        name: '启动期',
        milestones: [
          {
            title: '建立基线',
            desc: '了解当前身体状态与目标差距',
            subTasks: [
              { title: '记录 3 天饮食与运动', hint: '不评判，只记录' },
              { title: '测量基础数据', hint: '体重、腰围、睡眠时长' },
              { title: '设定可量化目标', hint: '如每周运动 3 次、每次 30 分钟' },
              { title: '准备运动装备', hint: '降低开始的摩擦力' }
            ]
          },
          {
            title: '微习惯启动',
            desc: '从最小行动开始建立惯性',
            subTasks: [
              { title: '完成首次 10 分钟运动', hint: '散步、拉伸均可' },
              { title: '固定运动时间段', hint: '选一个不易被打扰的时段' },
              { title: '记录今日运动感受', hint: '一句话即可' },
              { title: '寻找运动伙伴', hint: '互相督促更易坚持' }
            ]
          }
        ]
      },
      {
        name: '巩固期',
        milestones: [
          {
            title: '提升强度',
            desc: '逐步增加运动量与多样性',
            subTasks: [
              { title: '本周运动 3 次', hint: '每次至少 20 分钟' },
              { title: '尝试 1 种新运动', hint: '避免单调带来的倦怠' },
              { title: '调整饮食结构', hint: '增加蛋白质与蔬菜' },
              { title: '记录本周数据变化', hint: '对比基线看趋势' }
            ]
          },
          {
            title: '克服瓶颈',
            desc: '应对倦怠与平台期',
            subTasks: [
              { title: '识别倦怠信号', hint: '是身体疲劳还是心理厌倦？' },
              { title: '调整训练计划', hint: '适当降强度或换形式' },
              { title: '复盘本月坚持情况', hint: '完成率与中断原因' },
              { title: '设置阶段性奖励', hint: '坚持 1 个月给自己一个小奖励' }
            ]
          }
        ]
      },
      {
        name: '习惯化',
        milestones: [
          {
            title: '内化为日常',
            desc: '让运动成为不需要意志力的本能',
            subTasks: [
              { title: '连续 7 天主动运动', hint: '不依赖提醒也能开始' },
              { title: '建立运动身份认同', hint: '「我是一个运动者」' },
              { title: '影响 1 位朋友开始运动', hint: '输出是最好的巩固' },
              { title: '制定下个季度目标', hint: '从习惯升级为进阶' }
            ]
          }
        ]
      }
    ]
  },

  // === 学习进阶 ===
  learning: {
    name: '学习进阶计划',
    subtitle: '从基础建立到项目输出，掌握一项新技能',
    icon: 'book-open',
    accent: 'var(--state-info)',
    iconBg: 'rgba(90,127,181,0.1)',
    iconColor: 'var(--state-info)',
    chipBg: 'rgba(90,127,181,0.1)',
    chipColor: 'var(--state-info)',
    phases: [
      {
        name: '基础建立',
        milestones: [
          {
            title: '领域认知',
            desc: '建立对该技能的整体地图',
            subTasks: [
              { title: '收集 3 份优质学习资料', hint: '书籍、课程、文档各一' },
              { title: '绘制技能知识图谱', hint: '列出核心概念与分支' },
              { title: '设定学习成功标准', hint: '能独立完成什么算学会？' },
              { title: '规划每日学习时段', hint: '至少 30 分钟专注时间' }
            ]
          },
          {
            title: '核心概念入门',
            desc: '掌握最关键的 20% 知识',
            subTasks: [
              { title: '完成第一份资料学习', hint: '边学边做笔记' },
              { title: '用自己的话复述核心概念', hint: '费曼学习法' },
              { title: '完成 3 个基础练习', hint: '动手而非只看' },
              { title: '记录不懂的问题清单', hint: '留待后续深挖' }
            ]
          }
        ]
      },
      {
        name: '深入实践',
        milestones: [
          {
            title: '项目化练习',
            desc: '在完整项目中应用所学',
            subTasks: [
              { title: '选定 1 个实践项目', hint: '难度略高于当前水平' },
              { title: '拆解项目为可执行步骤', hint: '每步可在 1-2 小时内完成' },
              { title: '完成项目第一个里程碑', hint: '看到阶段性产出' },
              { title: '查阅文档解决 3 个问题', hint: '培养独立排障能力' }
            ]
          },
          {
            title: '查漏补缺',
            desc: '针对薄弱环节强化',
            subTasks: [
              { title: '回顾不懂的问题清单', hint: '逐一攻克或求助' },
              { title: '学习 1 个进阶主题', hint: '超越基础的部分' },
              { title: '向他人讲解你的项目', hint: '输出检验理解深度' },
              { title: '迭代优化项目', hint: '根据反馈或反思改进' }
            ]
          }
        ]
      },
      {
        name: '项目输出',
        milestones: [
          {
            title: '完成作品',
            desc: '产出可展示的学习成果',
            subTasks: [
              { title: '完成项目最终版本', hint: '达到可用状态' },
              { title: '撰写项目说明文档', hint: '让别人能看懂' },
              { title: '发布到公开平台', hint: 'GitHub、博客或社区' },
              { title: '复盘整个学习过程', hint: '总结方法论与不足' }
            ]
          }
        ]
      }
    ]
  },

  // === 习惯养成 ===
  habit: {
    name: '习惯养成计划',
    subtitle: '通过提示、行动、奖励循环稳固新习惯',
    icon: 'target',
    accent: 'var(--color-primary-600)',
    iconBg: 'var(--color-primary-100)',
    iconColor: 'var(--color-primary-600)',
    chipBg: 'var(--color-primary-100)',
    chipColor: 'var(--color-primary-600)',
    phases: [
      {
        name: '提示设计',
        milestones: [
          {
            title: '习惯定义',
            desc: '明确要养成的具体行为',
            subTasks: [
              { title: '写下要养成的习惯', hint: '越具体越好，如「每天阅读 15 分钟」' },
              { title: '明确触发场景', hint: '什么时间、什么地点、在什么之后' },
              { title: '设定 21 天目标', hint: '习惯初步形成的基础周期' },
              { title: '准备记录工具', hint: '打卡表或习惯追踪 App' }
            ]
          },
          {
            title: '环境设计',
            desc: '让好习惯容易开始',
            subTasks: [
              { title: '设计提示物', hint: '便签、闹钟或视觉提醒' },
              { title: '降低启动摩擦', hint: '把所需物品放在触手可及处' },
              { title: '移除阻碍因素', hint: '识别并消除干扰' },
              { title: '绑定已有习惯', hint: '在刷牙后立即执行' }
            ]
          }
        ]
      },
      {
        name: '行动固化',
        milestones: [
          {
            title: '稳定执行',
            desc: '在大多数日子里完成习惯',
            subTasks: [
              { title: '连续打卡 7 天', hint: '不追求完美，只追求连续' },
              { title: '记录中断原因', hint: '客观分析而非自责' },
              { title: '调整习惯难度', hint: '太易则无聊，太难则放弃' },
              { title: '本周完成率达 80%', hint: '允许 1 天弹性' }
            ]
          },
          {
            title: '应对中断',
            desc: '建立不连续中断的机制',
            subTasks: [
              { title: '制定「绝不错过两次」原则', hint: '中断后第二天必须恢复' },
              { title: '设计备用方案', hint: '忙碌时的简化版习惯' },
              { title: '复盘本月习惯曲线', hint: '观察波动规律' },
              { title: '调整触发场景', hint: '若原提示无效则更换' }
            ]
          }
        ]
      },
      {
        name: '奖励循环',
        milestones: [
          {
            title: '正向强化',
            desc: '让习惯带来即时满足感',
            subTasks: [
              { title: '设计即时奖励', hint: '完成后给自己一个小确幸' },
              { title: '可视化累积进度', hint: '打卡日历或进度条' },
              { title: '庆祝阶段性里程碑', hint: '满 21 天给自己一个奖励' },
              { title: '内化身份认同', hint: '「我是一个读书的人」' }
            ]
          }
        ]
      }
    ]
  },

  // === 关系经营 ===
  relation: {
    name: '关系经营计划',
    subtitle: '从自我觉察到深度经营，建立高质量连接',
    icon: 'users',
    accent: 'var(--state-warning)',
    iconBg: 'rgba(196,154,42,0.1)',
    iconColor: 'var(--state-warning)',
    chipBg: 'rgba(196,154,42,0.1)',
    chipColor: 'var(--state-warning)',
    phases: [
      {
        name: '自我觉察',
        milestones: [
          {
            title: '关系地图',
            desc: '梳理当前重要关系网络',
            subTasks: [
              { title: '列出 5 段重要关系', hint: '家人、伴侣、朋友、同事' },
              { title: '评估每段关系现状', hint: '亲密度、满意度打分' },
              { title: '识别想改善的关系', hint: '选 1-2 段重点经营' },
              { title: '写下对每段关系的期待', hint: '你希望它变成什么样？' }
            ]
          },
          {
            title: '沟通模式觉察',
            desc: '了解自己在关系中的习惯',
            subTasks: [
              { title: '记录 3 次重要对话', hint: '观察自己的回应方式' },
              { title: '识别自己的沟通盲点', hint: '回避、指责、讨好？' },
              { title: '写下你想改变的点', hint: '具体到行为层面' },
              { title: '阅读 1 本关系类书籍', hint: '如《非暴力沟通》' }
            ]
          }
        ]
      },
      {
        name: '主动连接',
        milestones: [
          {
            title: '重启连接',
            desc: '主动联系久未互动的重要人',
            subTasks: [
              { title: '本周主动联系 1 位重要的人', hint: '一条消息或一个电话' },
              { title: '安排 1 次深度对话', hint: '面对面或长语音' },
              { title: '练习倾听不评判', hint: '只听和复述，不给建议' },
              { title: '表达一次真诚感谢', hint: '具体说出对方做了什么' }
            ]
          },
          {
            title: '质量提升',
            desc: '让每次互动更有深度',
            subTasks: [
              { title: '准备 3 个深度问题', hint: '超越寒暄的话题' },
              { title: '本周完成 1 次深度交流', hint: '至少 30 分钟专注对话' },
              { title: '记录对方的重要信息', hint: '喜好、近况、困扰' },
              { title: '复盘对话中的感受', hint: '哪里顺畅、哪里卡顿' }
            ]
          }
        ]
      },
      {
        name: '深度经营',
        milestones: [
          {
            title: '持续投入',
            desc: '建立长期可持续的关系节奏',
            subTasks: [
              { title: '建立定期联系节奏', hint: '每周/每月固定频率' },
              { title: '记住 3 个重要日期', hint: '生日、纪念日' },
              { title: '在对方需要时主动出现', hint: '提供具体而非空泛的支持' },
              { title: '复盘关系改善情况', hint: '对比起始状态' }
            ]
          }
        ]
      }
    ]
  },

  // === 情绪调适 ===
  emotion: {
    name: '情绪调适计划',
    subtitle: '从识别到稳定，建立内在情绪韧性',
    icon: 'heart',
    accent: 'var(--state-error)',
    iconBg: 'rgba(181,67,58,0.1)',
    iconColor: 'var(--state-error)',
    chipBg: 'rgba(181,67,58,0.1)',
    chipColor: 'var(--state-error)',
    phases: [
      {
        name: '情绪识别',
        milestones: [
          {
            title: '情绪日记',
            desc: '建立对自身情绪的觉察力',
            subTasks: [
              { title: '每日记录 3 次情绪', hint: '事件 + 情绪词 + 强度' },
              { title: '扩充情绪词汇库', hint: '区分焦虑、沮丧、失落的不同' },
              { title: '识别情绪触发点', hint: '什么场景容易引发波动？' },
              { title: '观察身体信号', hint: '情绪来临前身体有什么反应？' }
            ]
          },
          {
            title: '模式发现',
            desc: '看见重复出现的情绪规律',
            subTasks: [
              { title: '复盘一周情绪日记', hint: '找出高频情绪与触发场景' },
              { title: '标记 3 个情绪雷区', hint: '反复让你失控的情况' },
              { title: '识别应对模式', hint: '你通常如何反应？压抑、爆发？' },
              { title: '写下想改变的反应', hint: '希望下次如何应对' }
            ]
          }
        ]
      },
      {
        name: '应对工具',
        milestones: [
          {
            title: '建立工具箱',
            desc: '收集并练习有效的调节方法',
            subTasks: [
              { title: '学习 1 种呼吸法', hint: '如 4-7-8 呼吸或箱式呼吸' },
              { title: '练习正念冥想 10 分钟', hint: '每天一次，持续一周' },
              { title: '建立情绪暂停规则', hint: '强烈情绪时先离开 6 分钟' },
              { title: '准备自我安抚清单', hint: '列出 5 件能让你平静的事' }
            ]
          },
          {
            title: '实战应用',
            desc: '在真实情境中调用工具',
            subTasks: [
              { title: '本周应对 1 次情绪波动', hint: '尝试使用新工具' },
              { title: '记录工具使用效果', hint: '什么有效、什么无效' },
              { title: '调整你的工具组合', hint: '保留最适合你的 2-3 个' },
              { title: '复盘应对过程中的成长', hint: '哪怕只进步一点点' }
            ]
          }
        ]
      },
      {
        name: '内在稳定',
        milestones: [
          {
            title: '韧性建设',
            desc: '从被动应对到主动稳定',
            subTasks: [
              { title: '建立每日情绪保养仪式', hint: '如晨间冥想或睡前复盘' },
              { title: '识别并接纳情绪', hint: '不再评判自己的感受' },
              { title: '建立支持系统', hint: '知道在低谷时可以找谁' },
              { title: '复盘整个调适之旅', hint: '写下你最大的变化' }
            ]
          }
        ]
      }
    ]
  }
};

// 模板列表（数组形式，便于遍历展示）
export const planTemplateList = Object.keys(planTemplates).map(key => ({
  key,
  ...planTemplates[key]
}));

// 根据模板与参数生成完整计划对象
// goal: 模板方向 key（career/health/learning/habit/relation/emotion）
// duration: 30 / 60 / 90（天）
// intensity: relaxed / standard / sprint
// ctx: 可选上下文 { id, name, goalText, userName }
export function buildPlanFromTemplate(goal, duration, intensity, ctx = {}) {
  const template = planTemplates[goal] || planTemplates.career;
  const totalWeeks = DURATION_TO_WEEKS[duration] || 9;
  const totalDays = duration || 30;
  const startDate = todayStr();
  const planId = ctx.id || `plan-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  // 计算总里程碑数，将总天数分配到各里程碑
  const allMilestones = [];
  template.phases.forEach((phase, phaseIdx) => {
    (phase.milestones || []).forEach((ms, msIdx) => {
      allMilestones.push({ phaseIdx, msIdx, phase, ms });
    });
  });
  const totalMilestones = allMilestones.length;
  const daysPerMilestone = Math.ceil(totalDays / totalMilestones);

  // 分配每周区间到各阶段
  const weekRanges = distributeWeeks(totalWeeks, template.phases.length);

  let globalDayCounter = 0; // 全局天数计数器

  const phases = template.phases.map((phase, phaseIdx) => {
    const range = weekRanges[phaseIdx];
    const milestones = phase.milestones.map((ms, msIdx) => {
      const isFirstMilestone = phaseIdx === 0 && msIdx === 0;
      const weekLabel = buildWeekLabel(range, msIdx, phase.milestones.length);

      // 每个里程碑生成 daysPerMilestone 个任务，每天1个
      const pool = ms.subTasks || [];
      const subTasks = [];
      const dayCount = Math.min(daysPerMilestone, totalDays - globalDayCounter);

      for (let i = 0; i < dayCount; i++) {
        const dayNum = globalDayCounter + i + 1; // 第N天
        const t = pool[i % pool.length] || { title: `第${dayNum}天任务`, hint: '' };
        const isFirstTask = isFirstMilestone && i === 0;
        subTasks.push({
          id: `${planId}-p${phaseIdx}-m${msIdx}-s${i}`,
          title: t.title,
          hint: t.hint || '',
          dayLabel: `第${dayNum}天`,
          dayOffset: dayNum, // 绑定到实际日历天（第N天）
          status: isFirstTask ? 'active' : 'locked',
          completedAt: null
        });
      }
      globalDayCounter += dayCount;

      return {
        weekLabel,
        title: ms.title,
        desc: ms.desc || '',
        status: isFirstMilestone ? 'active' : 'locked',
        subTasks
      };
    });

    return { name: phase.name, milestones };
  });

  return {
    id: planId,
    name: ctx.name || template.name,
    subtitle: template.subtitle,
    icon: template.icon,
    accent: template.accent,
    iconBg: template.iconBg,
    iconColor: template.iconColor,
    chipBg: template.chipBg,
    chipColor: template.chipColor,
    totalWeeks,
    currentWeek: 1,
    progressPercent: 0,
    startDate,
    phases,
    status: 'active',
    archived: false,
    meta: {
      goal,
      goalText: ctx.goalText || '',
      duration,
      intensity,
      startDate, // 关键：日期系统依赖此字段计算 todayOffset
      createdAt: Date.now(),
      lastAdvancedDate: startDate
    }
  };
}
