import { ref, onMounted, onUnmounted } from 'vue';
import { useAppStore } from '../stores/app';

export function useNetworkStatus() {
  const isOnline = ref(typeof navigator !== 'undefined' ? navigator.onLine : true);
  const connectionType = ref('unknown');

  function updateOnlineStatus() {
    isOnline.value = navigator.onLine;
  }

  function updateConnectionType() {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (conn && conn.effectiveType) {
      connectionType.value = conn.effectiveType;
    }
  }

  function showToast(message, type = 'default') {
    const appStore = useAppStore();
    appStore.toast(message, type);
  }

  onMounted(() => {
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    if (navigator.connection) {
      navigator.connection.addEventListener('change', updateConnectionType);
      updateConnectionType();
    }
  });

  onUnmounted(() => {
    window.removeEventListener('online', updateOnlineStatus);
    window.removeEventListener('offline', updateOnlineStatus);
    if (navigator.connection) {
      navigator.connection.removeEventListener('change', updateConnectionType);
    }
  });

  return {
    isOnline,
    connectionType,
    showToast
  };
}
