/**
 * 语音输入 composable
 * 封装 Web Speech API 的语音识别功能
 */
import { ref, onUnmounted } from 'vue'

export function useVoiceInput(options = {}) {
  const { onResult, onInterim } = options

  const isListening = ref(false)
  const transcript = ref('')
  const error = ref('')

  const SpeechRecognition =
    typeof window !== 'undefined' &&
    (window.SpeechRecognition || window.webkitSpeechRecognition)

  const isSupported = !!SpeechRecognition

  let recognition = null

  if (isSupported) {
    recognition = new SpeechRecognition()
    recognition.lang = 'zh-CN'
    recognition.continuous = false
    recognition.interimResults = true

    recognition.onresult = (event) => {
      let interim = ''
      let final = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i]
        if (result.isFinal) {
          final += result[0].transcript
        } else {
          interim += result[0].transcript
        }
      }
      if (interim) {
        transcript.value = interim
        onInterim?.(interim)
      }
      if (final) {
        transcript.value = final
        onResult?.(final)
      }
    }

    recognition.onerror = (event) => {
      error.value = event.error || '语音识别错误'
      isListening.value = false
    }

    recognition.onend = () => {
      isListening.value = false
    }
  }

  function start() {
    if (!isSupported || isListening.value) return
    error.value = ''
    transcript.value = ''
    try {
      recognition.start()
      isListening.value = true
    } catch (e) {
      error.value = '无法启动语音识别'
    }
  }

  function stop() {
    if (!isSupported || !isListening.value) return
    recognition.stop()
    isListening.value = false
  }

  function toggle() {
    if (isListening.value) {
      stop()
    } else {
      start()
    }
  }

  onUnmounted(() => {
    stop()
  })

  return {
    isListening,
    transcript,
    error,
    isSupported,
    start,
    stop,
    toggle
  }
}
