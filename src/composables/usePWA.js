import { ref, computed, onMounted } from 'vue';

export function usePWA() {
  const deferredPrompt = ref(null);
  const isInstalled = ref(false);
  const isInstallable = computed(() => !!deferredPrompt.value && !isInstalled.value);

  function setupPWAInstall() {
    if (typeof window === 'undefined') return;

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt.value = e;
    });

    window.addEventListener('appinstalled', () => {
      deferredPrompt.value = null;
      isInstalled.value = true;
    });

    // 检测是否已安装（standalone 模式）
    if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) {
      isInstalled.value = true;
    }
    // iOS Safari 不支持 beforeinstallprompt，但可以通过 navigator.standalone 检测
    if (window.navigator && window.navigator.standalone === true) {
      isInstalled.value = true;
    }
  }

  async function installApp() {
    if (!deferredPrompt.value) return false;
    try {
      deferredPrompt.value.prompt();
      const { outcome } = await deferredPrompt.value.userChoice;
      deferredPrompt.value = null;
      return outcome === 'accepted';
    } catch (e) {
      deferredPrompt.value = null;
      return false;
    }
  }

  onMounted(() => setupPWAInstall());

  return { isInstallable, isInstalled, installApp };
}
