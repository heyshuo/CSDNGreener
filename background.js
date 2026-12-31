importScripts("shared/config.js");

("use strict");

chrome.action.onClicked.addListener(() => chrome.runtime.openOptionsPage());

chrome.runtime.onInstalled.addListener(async () => {
  try {
    const result = await storageGet(STORAGE_KEY);
    const stored = result[STORAGE_KEY];
    if (!stored) await storageSet({ [STORAGE_KEY]: cloneDefaults() });
    else
      await storageSet({ [STORAGE_KEY]: mergeConfig(DEFAULT_CONFIG, stored) });
  } catch (error) {
    console.error("[CSDNGreener] 初始化配置失败:", error);
  }
});

chrome.runtime.onMessage.addListener((message) => {
  if (message?.type === "openOptions") chrome.runtime.openOptionsPage();
  return false;
});
