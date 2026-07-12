// 错误日志工具：记录错误到 state.errorLog（最多 50 条）

// 记录错误到 state.errorLog
export function logError(state, source, error) {
  if (!state.errorLog) state.errorLog = [];
  state.errorLog.unshift({
    source,
    message: error?.message || String(error),
    stack: error?.stack || '',
    time: new Date().toISOString()
  });
  if (state.errorLog.length > 50) state.errorLog.length = 50;
}
