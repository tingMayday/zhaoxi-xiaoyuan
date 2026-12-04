import { onMounted, ref } from 'vue';

/** 页面首屏加载：loading / loadError / 可重试。quiet 时不闪全页 loading，避免滚回顶部。 */
export function usePageLoad(loader: () => Promise<void>) {
  const loading = ref(true);
  const loadError = ref('');

  async function load(options?: { quiet?: boolean }) {
    if (!options?.quiet) loading.value = true;
    loadError.value = '';
    try {
      await loader();
    } catch (err) {
      loadError.value = err instanceof Error ? err.message : '加载失败';
    } finally {
      loading.value = false;
    }
  }

  onMounted(() => {
    void load();
  });

  return {
    loading,
    loadError,
    load,
    retry: () => load(),
    softLoad: () => load({ quiet: true }),
  };
}
