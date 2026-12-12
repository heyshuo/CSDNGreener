// ============================================
// CSDNGreener - 复制增强系统
// 迁移自原脚本 CopyEnhancer，GM_setClipboard 改为 navigator.clipboard
// ============================================

'use strict';

class CopyEnhancer {
    constructor() {}

    // 启用免登录复制功能
    enableFreeLoginCopy() {
        $('.hljs-button').removeClass('signin');
        $('.hljs-button').addClass('{2}');

        $('.hljs-button').attr('data-title', '免登录复制');

        $('.hljs-button').attr('onclick',
            "$(this).attr('data-title', '复制成功');setTimeout(function(){$('.hljs-button').attr('data-title', '免登录复制');},3500);");

        $('#content_views').unbind('copy');
    }

    // 去除剪贴板劫持
    removeClipboardHijacking() {
        $('code').attr('onclick', 'mdcp.copyCode(event)');

        try {
            Object.defineProperty(window, 'articleType', {
                value: 0,
                writable: false,
                configurable: false,
            });
        } catch (err) {
            Logger.warn('CopyEnhancer: 无法设置articleType属性');
        }

        if (typeof csdn !== 'undefined' && csdn.copyright && typeof csdn.copyright.init === 'function') {
            csdn.copyright.init('', '', '');
        }
    }

    // 增强代码复制功能
    enhanceCodeCopy() {
        $('.hljs-button').click(function () {
            var code = $(this).closest('.opt-box').siblings('code').text();
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(code).catch(() => {});
            }
        });
    }

    // 修复复制限制
    fixCopyRestrictions() {
        $('code').css('user-select', 'auto');
        $('#content_views').css('user-select', 'auto');
        $('pre').css('user-select', 'auto');
    }

    // 应用所有复制增强功能
    applyAll(options = {}) {
        const defaultOptions = {
            freeLoginCopy: true,
            removeHijacking: true,
            enhanceCode: true,
            fixRestrictions: true,
        };

        const opts = { ...defaultOptions, ...options };

        if (opts.freeLoginCopy) {
            this.enableFreeLoginCopy();
        }

        if (opts.removeHijacking) {
            this.removeClipboardHijacking();
        }

        if (opts.enhanceCode) {
            this.enhanceCodeCopy();
        }

        if (opts.fixRestrictions) {
            this.fixCopyRestrictions();
        }
    }
}

const copyEnhancer = new CopyEnhancer();
