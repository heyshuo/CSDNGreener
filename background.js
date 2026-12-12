// ============================================
// CSDNGreener - 后台 Service Worker
// action 点击打开设置页；首次安装写入默认配置
// ============================================

'use strict';

const STORAGE_KEY = 'csdn_cleaner_config_v1';

const DEFAULT_CONFIG = {
    version: '1.0.0',
    layout: 'ai',
    display: {
        recommend: false,
        shop: false,
        whiteTheme: false,
        autoResize: true,
    },
    toolbar: {
        autoHide: false,
        showWrite: true,
    },
    sidebar: {
        authorCard: false,
        searchBlog: false,
        newArticle: false,
        hotArticle: false,
        newComments: false,
        category: false,
        recommendArticle: false,
        archive: false,
        content: true,
    },
    bottomBar: {
        alwaysHide: true,
    },
    custom: {
        backgroundImage: '',
    },
};

// action 图标点击 -> 打开设置页
chrome.action.onClicked.addListener(() => {
    chrome.runtime.openOptionsPage();
});

// 首次安装写入默认配置
chrome.runtime.onInstalled.addListener(async () => {
    const result = await chrome.storage.local.get(STORAGE_KEY);
    if (!result[STORAGE_KEY]) {
        await chrome.storage.local.set({ [STORAGE_KEY]: DEFAULT_CONFIG });
    }
});

// 响应 content script 的打开设置页请求
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg && msg.type === 'openOptions') {
        chrome.runtime.openOptionsPage();
    }
    return false;
});
