// ============================================
// CSDNGreener - 登录跳转守卫
// 拦截非用户主动的强制登录跳转
// ============================================

'use strict';

// 手动登录时间戳存储 key（用 chrome.storage.local 替代 GM_setValue）
const LOGIN_MARK_KEY = 'cg_manual_login';

const loginGuard = {
    allowOnce: false,

    // 用户点击登录链接时记录时间戳，放行其主动登录行为
    trackManualLogin: function () {
        document.addEventListener('click', function (e) {
            try {
                var t = e.target;
                var a = t && t.closest ? t.closest('a[href*="passport.csdn.net"]') : null;
                if (a) {
                    chrome.storage.local.set({ [LOGIN_MARK_KEY]: Date.now() });
                }
            } catch (err) {}
        }, true);
    },

    // 提示条：拦截后给用户一个手动登录入口
    showTip: function () {
        if (!document.body || document.getElementById('cg-login-guard-tip')) return;
        var tip = document.createElement('div');
        tip.id = 'cg-login-guard-tip';
        tip.style.cssText = 'position:fixed;top:64px;left:50%;transform:translateX(-50%);z-index:999999;background:linear-gradient(135deg,#0ea5e9,#3b82f6);color:#fff;font-size:13px;padding:9px 16px;border-radius:10px;box-shadow:0 8px 24px rgba(59,130,246,.35);cursor:pointer;user-select:none;';
        tip.textContent = '🍃 已拦截自动跳转登录页（点我手动登录）';
        tip.onclick = function () {
            loginGuard.allowOnce = true;
            try { chrome.storage.local.set({ [LOGIN_MARK_KEY]: Date.now() }); } catch (err) {}
            window.location.href = 'https://passport.csdn.net/account/login';
        };
        document.body.appendChild(tip);
        setTimeout(function () { if (tip.parentNode) tip.parentNode.removeChild(tip); }, 8000);
    },

    // Navigation API：拦截 JS/Meta 触发的非主动跳转
    intercept: function () {
        if (!window.navigation || typeof window.navigation.addEventListener !== 'function') return;
        try {
            window.navigation.addEventListener('navigate', function (e) {
                try {
                    if (e.userInitiated) return;
                    if (loginGuard.allowOnce) { loginGuard.allowOnce = false; return; }
                    var dest = e.destination && e.destination.url ? e.destination.url : '';
                    if (/^https?:\/\/passport\.csdn\.net\//.test(dest)) {
                        e.preventDefault();
                        Logger.log('已拦截自动跳转登录页: ' + dest);
                        loginGuard.showTip();
                    }
                } catch (err) {}
            });
        } catch (err) {}
    },

    // 登录页侧：被自动跳转过来时自动返回上一页
    autoBack: function () {
        chrome.storage.local.get(LOGIN_MARK_KEY).then(result => {
            try {
                var manual = Date.now() - (result[LOGIN_MARK_KEY] || 0) < 8000;
                var backed = Date.now() - parseInt(sessionStorage.getItem('cg_auto_back') || '0', 10) < 30000;
                var refHost = '';
                try { refHost = new URL(document.referrer).hostname; } catch (err) {}
                var fromCsdn = /(^|\.)csdn\.net$/.test(refHost);
                if (!manual && !backed && fromCsdn && window.history.length > 1) {
                    sessionStorage.setItem('cg_auto_back', String(Date.now()));
                    Logger.log('检测到非主动跳转登录页，自动返回上一页');
                    window.history.back();
                }
            } catch (err) {}
        }).catch(() => {});
    },
};

loginGuard.trackManualLogin();
loginGuard.intercept();
