// 日期工具函数

// 返回 YYYY-MM-DD 格式的今日日期
export function todayStr(date = new Date()) {
  const d = new Date(date);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

// 返回昨日日期字符串
export function yesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return todayStr(d);
}

// 计算两个日期相差天数（支持 Date 对象或日期字符串）
export function daysBetween(date1, date2) {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  d1.setHours(0, 0, 0, 0);
  d2.setHours(0, 0, 0, 0);
  const ms = d2.getTime() - d1.getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

// 格式化日期为 X月X日
export function formatDateCN(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return '';
  return `${d.getMonth() + 1}月${d.getDate()}日`;
}

// 获取本周一到周日，返回 { start, end }（YYYY-MM-DD）
export function getWeekRange(date = new Date()) {
  const d = new Date(date);
  const day = d.getDay();
  // 周一为一周起点：周日(0)需回退6天，周一(1)回退0天
  const diffToMonday = (day + 6) % 7;
  const monday = new Date(d);
  monday.setDate(d.getDate() - diffToMonday);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  return { start: todayStr(monday), end: todayStr(sunday) };
}
