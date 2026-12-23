// ============================================
// CSDNGreener - 配置存储层
// 使用 chrome.storage.local 替代原脚本的 GM_getValue/GM_setValue
// ============================================

'use strict';

const STORAGE_KEY = 'csdn_cleaner_config_v1';

// 默认配置（沿用原脚本 defaultConfig 结构）
const DEFAULT_CONFIG = {
    version: '1.0.2',
    layout: 'ai', // ai | sm | md | lg | fo | hd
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

// 深合并默认配置与用户配置
function mergeConfig(defaultConfig, userConfig) {
    const merged = JSON.parse(JSON.stringify(defaultConfig));
    const merge = (target, source) => {
        for (let key in source) {
            if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
                if (!target[key]) target[key] = {};
                merge(target[key], source[key]);
            } else {
                target[key] = source[key];
            }
        }
    };
    merge(merged, userConfig);
    return merged;
}

function getNestedValue(obj, path) {
    if (!path) return obj;
    const keys = path.split('.');
    let value = obj;
    for (let key of keys) {
        value = value?.[key];
    }
    return value;
}

function setNestedValue(obj, path, value) {
    const keys = path.split('.');
    const lastKey = keys.pop();
    let target = obj;
    for (let key of keys) {
        if (!(key in target)) {
            target[key] = {};
        }
        target = target[key];
    }
    target[lastKey] = value;
}

// 配置管理器
const configManager = {
    // 读取完整配置（返回 Promise）
    async getAll() {
        try {
            const result = await chrome.storage.local.get(STORAGE_KEY);
            const stored = result[STORAGE_KEY];
            if (!stored) {
                await this.setAll(DEFAULT_CONFIG);
                return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
            }
            return mergeConfig(DEFAULT_CONFIG, stored);
        } catch (e) {
            console.error('[CSDNGreener] 读取配置失败:', e);
            return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
        }
    },

    // 读取单个配置（返回 Promise）
    async get(key) {
        const config = await this.getAll();
        return getNestedValue(config, key);
    },

    // 设置单个配置
    async set(key, value) {
        const config = await this.getAll();
        setNestedValue(config, key, value);
        await this.setAll(config);
    },

    // 写入完整配置
    async setAll(config) {
        try {
            await chrome.storage.local.set({ [STORAGE_KEY]: config });
        } catch (e) {
            console.error('[CSDNGreener] 保存配置失败:', e);
        }
    },

    // 导出配置 JSON
    async export() {
        return JSON.stringify(await this.getAll(), null, 2);
    },

    // 导入配置 JSON
    async import(jsonString) {
        try {
            const config = JSON.parse(jsonString);
            await this.setAll(config);
            return true;
        } catch (e) {
            console.error('[CSDNGreener] 配置导入失败:', e);
            return false;
        }
    },

    // 重置为默认配置
    async reset() {
        await this.setAll(DEFAULT_CONFIG);
    },
};

// 顶层变量（供 content.js 使用）
const version = '1.0.2';
let currentURL = window.location.href;
if (currentURL.indexOf('?') !== -1) {
    currentURL = currentURL.substring(0, currentURL.indexOf('?'));
}

// 日志工具
const Logger = {
    prefix: '[CSDNGreener]',
    log: function (msg) {
        console.log(this.prefix, msg);
    },
    debug: function (msg) {
        console.debug(this.prefix, msg);
    },
    warn: function (msg) {
        console.warn(this.prefix, msg);
    },
    error: function (msg) {
        console.error(this.prefix, msg);
    },
};

// 工具函数：防抖
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function isFirefox() {
    return navigator.userAgent.indexOf('Firefox') > 0;
}
