// ============================================
// CSDNGreener - 设置面板逻辑
// 读写 chrome.storage.local
// ============================================

'use strict';

const STORAGE_KEY = 'csdn_cleaner_config_v1';

const DEFAULT_CONFIG = {
    version: '1.0.2',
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

let currentConfig = null;

// 读取配置并填充表单
async function loadConfig() {
    const result = await chrome.storage.local.get(STORAGE_KEY);
    const stored = result[STORAGE_KEY];
    currentConfig = stored ? mergeConfig(DEFAULT_CONFIG, stored) : JSON.parse(JSON.stringify(DEFAULT_CONFIG));

    // 版式
    const layoutMap = {
        ai: 'scr-ai', sm: 'scr-sm', md: 'scr-md',
        lg: 'scr-lg', fo: 'scr-fo', hd: 'scr-hd',
    };
    const layoutId = layoutMap[currentConfig.layout] || 'scr-ai';
    document.getElementById(layoutId).checked = true;

    // 通用设定
    document.getElementById('backgroundImgUrl').value = currentConfig.custom.backgroundImage || '';
    document.getElementById('toggle-recommend-button').checked = currentConfig.display.recommend;
    document.getElementById('toggle-shop-button').checked = currentConfig.display.shop;
    document.getElementById('toggle-whitetheme-button').checked = currentConfig.display.whiteTheme;
    document.getElementById('toggle-autosize-button').checked = currentConfig.display.autoResize;
    document.getElementById('toggle-autohidetoolbar-button').checked = currentConfig.toolbar.autoHide;
    document.getElementById('toggle-autohidebottombar-button').checked = currentConfig.bottomBar.alwaysHide;
    document.getElementById('toggle-writeblog-button').checked = currentConfig.toolbar.showWrite;

    // 右侧栏定制
    document.getElementById('toggle-authorcard-button').checked = currentConfig.sidebar.authorCard;
    document.getElementById('toggle-searchblog-button').checked = currentConfig.sidebar.searchBlog;
    document.getElementById('toggle-newarticle-button').checked = currentConfig.sidebar.newArticle;
    document.getElementById('toggle-hotarticle-button').checked = currentConfig.sidebar.hotArticle;
    document.getElementById('toggle-newcomments-button').checked = currentConfig.sidebar.newComments;
    document.getElementById('toggle-kindperson-button').checked = currentConfig.sidebar.category;
    document.getElementById('toggle-recommendarticle-button').checked = currentConfig.sidebar.recommendArticle;
    document.getElementById('toggle-archive-button').checked = currentConfig.sidebar.archive;
    document.getElementById('toggle-content-button').checked = currentConfig.sidebar.content;
}

// 从表单收集配置
function collectConfig() {
    const layout = document.querySelector('input[name="displayMode"]:checked').value || 'ai';
    return {
        ...currentConfig,
        layout,
        display: {
            recommend: document.getElementById('toggle-recommend-button').checked,
            shop: document.getElementById('toggle-shop-button').checked,
            whiteTheme: document.getElementById('toggle-whitetheme-button').checked,
            autoResize: document.getElementById('toggle-autosize-button').checked,
        },
        toolbar: {
            autoHide: document.getElementById('toggle-autohidetoolbar-button').checked,
            showWrite: document.getElementById('toggle-writeblog-button').checked,
        },
        sidebar: {
            authorCard: document.getElementById('toggle-authorcard-button').checked,
            searchBlog: document.getElementById('toggle-searchblog-button').checked,
            newArticle: document.getElementById('toggle-newarticle-button').checked,
            hotArticle: document.getElementById('toggle-hotarticle-button').checked,
            newComments: document.getElementById('toggle-newcomments-button').checked,
            category: document.getElementById('toggle-kindperson-button').checked,
            recommendArticle: document.getElementById('toggle-recommendarticle-button').checked,
            archive: document.getElementById('toggle-archive-button').checked,
            content: document.getElementById('toggle-content-button').checked,
        },
        bottomBar: {
            alwaysHide: document.getElementById('toggle-autohidebottombar-button').checked,
        },
        custom: {
            backgroundImage: (document.getElementById('backgroundImgUrl').value || '').trim(),
        },
    };
}

// 提示
function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.style.display = 'block';
    setTimeout(() => { toast.style.display = 'none'; }, 2000);
}

// 保存并通知 CSDN tab 刷新
async function saveConfig() {
    const config = collectConfig();
    await chrome.storage.local.set({ [STORAGE_KEY]: config });
    showToast('设置已保存');

    // 通知所有 CSDN tab 刷新以即时生效
    try {
        const tabs = await chrome.tabs.query({ url: '*://*.csdn.net/*' });
        tabs.forEach(tab => {
            if (tab.id) chrome.tabs.reload(tab.id);
        });
    } catch (e) {}
}

// 导出配置
async function exportConfig() {
    const json = JSON.stringify(currentConfig, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `csdn-cleaner-config-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('配置已导出');
}

// 导入配置
async function importConfig(file) {
    const text = await file.text();
    try {
        const config = JSON.parse(text);
        const merged = mergeConfig(DEFAULT_CONFIG, config);
        await chrome.storage.local.set({ [STORAGE_KEY]: merged });
        showToast('配置已导入');
        await loadConfig();
        // 通知 CSDN tab 刷新
        try {
            const tabs = await chrome.tabs.query({ url: '*://*.csdn.net/*' });
            tabs.forEach(tab => {
                if (tab.id) chrome.tabs.reload(tab.id);
            });
        } catch (e) {}
    } catch (e) {
        showToast('导入失败，请检查文件格式');
    }
}

// 重置配置
async function resetConfig() {
    if (!confirm('确定要重置所有配置吗？将恢复到默认设置。')) return;
    await chrome.storage.local.set({ [STORAGE_KEY]: DEFAULT_CONFIG });
    showToast('配置已重置');
    await loadConfig();
}

// 绑定事件
function bindEvents() {
    document.getElementById('saveBtn').addEventListener('click', saveConfig);
    document.getElementById('cancelBtn').addEventListener('click', () => window.close());
    document.getElementById('exportConfigBtn').addEventListener('click', exportConfig);
    document.getElementById('importConfigBtn').addEventListener('click', () => {
        document.getElementById('importConfigFile').click();
    });
    document.getElementById('importConfigFile').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) importConfig(file);
        e.target.value = '';
    });
    document.getElementById('resetConfigBtn').addEventListener('click', resetConfig);

    // 上传背景图转 Base64
    document.getElementById('upload_bg').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => {
            document.getElementById('backgroundImgUrl').value = reader.result;
        };
        reader.readAsDataURL(file);
    });
}

async function init() {
    await loadConfig();
    bindEvents();
}

init();
