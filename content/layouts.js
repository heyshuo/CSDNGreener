// ============================================
// CSDNGreener - 版式系统
// 迁移自原脚本的 BASE_STYLES + 6 个版式类
// ============================================

'use strict';

// 基础样式常量
const BASE_STYLES = {
    // 进度条样式（轻量版，不再依赖 NProgress）
    progress: `
        #greenerProgress {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            z-index: 1031;
            background: #f44444;
            height: 2px;
            transition: width 0.2s ease;
        }
    `,

    // 设置窗口样式 - 现代化冷色毛玻璃设计
    modal: `
        .black_overlay {
            position: fixed;
            inset: 0;
            display: none;
            background: radial-gradient(circle at 25% 20%, rgba(59, 130, 246, 0.15), transparent 50%),
                        radial-gradient(circle at 75% 80%, rgba(14, 165, 233, 0.12), transparent 50%),
                        rgba(15, 23, 42, 0.75);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            z-index: 1001;
            animation: fadeIn 0.3s ease-out;
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translate(-50%, -45%) scale(0.95);
            }
            to {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
        }

        .white_content {
            display: none;
            position: fixed;
            z-index: 9999 !important;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 750px;
            max-width: 92vw;
            max-height: 90vh;
            padding: 0;
            border: 1px solid rgba(148, 163, 184, 0.15);
            border-radius: 20px;
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25),
                        0 0 0 1px rgba(59, 130, 246, 0.1),
                        inset 0 1px 0 rgba(255, 255, 255, 0.5);
            overflow: hidden;
            animation: slideUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .white_content .configContainer {
            padding: 32px 24px 90px 24px;
            overflow-y: auto;
            max-height: calc(90vh - 140px);
            background: linear-gradient(180deg,
                rgba(240, 249, 255, 0.4) 0%,
                rgba(224, 242, 254, 0.2) 100%);
        }

        .config-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 18px;
        }

        @media screen and (max-width: 768px) {
            .config-grid {
                grid-template-columns: 1fr;
            }
        }

        .white_content .configContainer::-webkit-scrollbar {
            width: 8px;
        }

        .white_content .configContainer::-webkit-scrollbar-track {
            background: rgba(226, 232, 240, 0.3);
            border-radius: 4px;
            margin: 8px 0;
        }

        .white_content .configContainer::-webkit-scrollbar-thumb {
            background: linear-gradient(180deg, #60a5fa 0%, #3b82f6 100%);
            border-radius: 4px;
            border: 2px solid rgba(255, 255, 255, 0.3);
        }

        .white_content .configContainer::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(180deg, #3b82f6 0%, #2563eb 100%);
        }

        .config-header {
            background: linear-gradient(135deg,
                #0ea5e9 0%,
                #3b82f6 50%,
                #6366f1 100%);
            color: #ffffff;
            padding: 28px 28px 24px 28px;
            border-radius: 20px 20px 0 0;
            margin: 0;
            position: relative;
            overflow: hidden;
        }

        .config-header::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: radial-gradient(circle at 30% 50%, rgba(255, 255, 255, 0.15) 0%, transparent 60%);
            pointer-events: none;
        }

        .config-header .title {
            font-size: 24px;
            font-weight: 700;
            margin: 0 0 6px 0;
            color: #ffffff !important;
            text-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
            position: relative;
            z-index: 1;
        }

        .config-header p {
            margin: 0;
            font-size: 13px;
            color: rgba(255, 255, 255, 0.9);
            position: relative;
            z-index: 1;
        }

        .config-footer {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            background: linear-gradient(to top,
                rgba(248, 250, 252, 0.98) 0%,
                rgba(248, 250, 252, 0.95) 100%);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            padding: 18px 28px;
            display: flex;
            justify-content: flex-end;
            gap: 12px;
            border-top: 1px solid rgba(226, 232, 240, 0.6);
            z-index: 100;
        }

        .config-section {
            margin-bottom: 18px;
            padding: 20px;
            background: rgba(255, 255, 255, 0.7);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border-radius: 14px;
            border: 1px solid rgba(203, 213, 225, 0.5);
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05),
                        inset 0 1px 0 rgba(255, 255, 255, 0.6);
            transition: all 0.3s;
        }

        .config-section:hover {
            border-color: rgba(147, 197, 253, 0.6);
            box-shadow: 0 4px 12px rgba(59, 130, 246, 0.1),
                        inset 0 1px 0 rgba(255, 255, 255, 0.8);
        }

        .config-section .bold {
            font-size: 16px;
            font-weight: 700;
            background: linear-gradient(135deg, #0ea5e9 0%, #3b82f6 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            margin-bottom: 14px;
            display: block;
            letter-spacing: 0.3px;
        }

        .config-section p {
            margin: 0 0 10px 0;
            line-height: 1.5;
            color: #475569;
            font-size: 13px;
        }

        .config-section label {
            display: flex;
            align-items: center;
            padding: 8px 12px;
            margin: 4px 0;
            cursor: pointer;
            transition: all 0.2s;
            font-size: 14px;
            color: #334155;
            line-height: 1.4;
            border-radius: 8px;
            position: relative;
        }

        .config-section label:hover {
            background: rgba(59, 130, 246, 0.08);
            color: #1e40af;
            transform: translateX(4px);
        }

        .config-section input[type="checkbox"],
        .config-section input[type="radio"] {
            margin-right: 12px;
            cursor: pointer;
            flex-shrink: 0;
        }

        .config-section input[type="checkbox"] {
            appearance: none;
            -webkit-appearance: none;
            width: 36px;
            height: 20px;
            margin-right: 10px;
            border-radius: 999px;
            background: #cbd5e1;
            position: relative;
            transition: background 0.25s ease;
            box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.12);
        }

        .config-section input[type="checkbox"]::after {
            content: '';
            position: absolute;
            top: 2px;
            left: 2px;
            width: 16px;
            height: 16px;
            border-radius: 50%;
            background: #ffffff;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
            transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .config-section input[type="checkbox"]:checked {
            background: linear-gradient(135deg, #0ea5e9 0%, #3b82f6 100%);
            box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.1),
                        0 0 0 3px rgba(59, 130, 246, 0.15);
        }

        .config-section input[type="checkbox"]:checked::after {
            transform: translateX(16px);
        }

        .config-section input[type="radio"] {
            appearance: none;
            -webkit-appearance: none;
            width: 18px;
            height: 18px;
            border: 2px solid #cbd5e1;
            border-radius: 50%;
            background: #ffffff;
            position: relative;
            transition: border-color 0.2s ease;
        }

        .config-section input[type="radio"]:checked {
            border-color: #3b82f6;
        }

        .config-section input[type="radio"]:checked::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: linear-gradient(135deg, #0ea5e9 0%, #3b82f6 100%);
            transform: translate(-50%, -50%);
        }

        .config-section label:has(input[type="radio"]:checked) {
            background: rgba(59, 130, 246, 0.1);
            color: #1e40af;
            box-shadow: inset 0 0 0 1px rgba(59, 130, 246, 0.35);
        }

        .config-section label:has(input[type="checkbox"]:checked) {
            color: #1e40af;
        }

        .config-section input[type="text"],
        .config-section input[type="file"] {
            width: 100%;
            padding: 10px 14px;
            border: 1px solid rgba(203, 213, 225, 0.8);
            border-radius: 10px;
            font-size: 14px;
            transition: all 0.3s;
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(5px);
            -webkit-backdrop-filter: blur(5px);
        }

        .config-section input[type="text"]:focus {
            outline: none;
            border-color: #3b82f6;
            background: #ffffff;
            box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1),
                        0 1px 3px rgba(0, 0, 0, 0.1);
        }
    `,

    // 提示条样式
    tips: `
        .tripscon {
            padding: 10px;
        }
    `,

    // 侧栏滚动固定
    stickySidebar: `
        .main_father,
        .container,
        #mainBox {
            overflow: visible !important;
        }

        @media screen and (min-width: 1320px) {
            .blog_container_aside {
                position: sticky !important;
                top: 70px !important;
            }

            #rightAside #groupfile {
                top: 0 !important;
            }
        }

        #recommend-right {
            min-height: 0 !important;
            overflow: visible !important;
        }

        #rightAside {
            scrollbar-width: none !important;
            -ms-overflow-style: none !important;
        }

        #rightAside::-webkit-scrollbar,
        #rightAside::-webkit-scrollbar-track,
        #rightAside::-webkit-scrollbar-thumb {
            width: 0 !important;
            height: 0 !important;
            background: transparent !important;
            display: none !important;
        }
    `,

    // 保存按钮样式
    saveButton: `
        .saveButton {
            background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
            border: none;
            color: #fff;
            padding: 9px 20px;
            text-align: center;
            text-decoration: none;
            display: inline-block;
            font-size: 13px;
            font-weight: 600;
            cursor: pointer;
            border-radius: 8px;
            transition: all 0.3s ease;
            box-shadow: 0 2px 6px rgba(34, 197, 94, 0.25);
        }
        .saveButton:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(34, 197, 94, 0.35);
            background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
        }
        .saveButton:active {
            transform: translateY(0);
        }
        .saveButton.cancel {
            background: #9ca3af;
            box-shadow: 0 2px 6px rgba(107, 114, 128, 0.2);
        }
        .saveButton.cancel:hover {
            background: #6b7280;
            box-shadow: 0 4px 12px rgba(107, 114, 128, 0.3);
        }
        .saveButton.danger {
            background: #ef4444;
            box-shadow: 0 2px 6px rgba(239, 68, 68, 0.25);
        }
        .saveButton.danger:hover {
            background: #dc2626;
            box-shadow: 0 4px 12px rgba(239, 68, 68, 0.35);
        }
    `,
};

// 注入基础样式
styleManager.inject('progress', BASE_STYLES.progress);
styleManager.inject('modal', BASE_STYLES.modal);
styleManager.inject('tips', BASE_STYLES.tips);
styleManager.inject('sticky-sidebar', BASE_STYLES.stickySidebar);
styleManager.inject('save-button', BASE_STYLES.saveButton);

// ============================================
// 版式系统 - Layout Classes
// ============================================

// 版式基类
class BaseLayout {
    constructor() {
        this.name = 'base';
        this.breakpoint = null;
    }

    apply(styleManager) {
        const css = this.getCSS();
        styleManager.inject(`layout-${this.name}`, css, true);
        this.applyDOM();
    }

    cleanup() {
        $('.recommend-right').css('display', '');
        $('#rightAside').css('display', '');
        $('.container').css('width', '').css('margin', '');
        $('.container > main').css('width', '');
        $('#mainBox').css('width', '');
        $('.main_father').removeClass('justify-content-center');
    }

    getCSS() {
        return '';
    }

    applyDOM() {}
}

// 1. SmallLayout - 平铺模式（<1200px）
class SmallLayout extends BaseLayout {
    constructor() {
        super();
        this.name = 'sm';
        this.breakpoint = 1200;
    }

    getCSS() {
        return `
            .main_father {
                justify-content: flex-start !important;
            }

            main {
                width: auto !important;
                max-width: 90vw !important;
                float: none !important;
            }

            #mainBox {
                width: 100% !important;
            }

            main article img {
                margin: 0 auto;
                max-width: 100%;
                object-fit: cover;
            }

            .recommend-right {
                width: 100% !important;
                margin-top: 20px;
            }

            @media screen and (max-width: 768px) {
                main {
                    max-width: 100vw !important;
                    padding: 0 10px;
                }
            }
        `;
    }

    applyDOM() {
        $('.main_father').removeClass('justify-content-center');
        $('#mainBox').css('width', '100%');
    }
}

// 2. MediumLayout - 适应模式（1200-1380px）
class MediumLayout extends BaseLayout {
    constructor() {
        super();
        this.name = 'md';
        this.breakpoint = 1380;
    }

    getCSS() {
        return `
            .main_father {
                justify-content: flex-start !important;
            }

            .container {
                max-width: 1200px !important;
                margin: 0 auto;
            }

            main {
                width: 768px !important;
            }

            .recommend-right {
                width: 300px !important;
                max-height: calc(100vh - 80px) !important;
                overflow-y: auto !important;
                overflow-x: hidden !important;
                position: sticky !important;
                top: 70px !important;
            }

            .recommend-right aside,
            .recommend-right .aside-box {
                max-height: none !important;
                overflow: visible !important;
            }

            .recommend-right::-webkit-scrollbar {
                width: 6px !important;
            }

            .recommend-right::-webkit-scrollbar-thumb {
                background-color: rgba(0, 0, 0, 0.2) !important;
                border-radius: 3px !important;
            }

            .recommend-right::-webkit-scrollbar-thumb:hover {
                background-color: rgba(0, 0, 0, 0.4) !important;
            }

            .recommend-right::-webkit-scrollbar-track {
                background: transparent !important;
            }

            #content_views {
                width: 100% !important;
            }
        `;
    }

    applyDOM() {
        $('.main_father').removeClass('justify-content-center');
    }
}

// 3. LargeLayout - 居中模式（1380-1550px）
class LargeLayout extends BaseLayout {
    constructor() {
        super();
        this.name = 'lg';
        this.breakpoint = 1550;
    }

    getCSS() {
        return `
            .main_father {
                justify-content: center !important;
            }

            .container {
                max-width: 1318px !important;
                margin: 0 auto !important;
            }

            main {
                width: 1010px !important;
            }

            .recommend-right {
                width: 300px !important;
                max-height: calc(100vh - 80px) !important;
                overflow-y: auto !important;
                overflow-x: hidden !important;
                position: sticky !important;
                top: 70px !important;
            }

            .recommend-right aside,
            .recommend-right .aside-box {
                max-height: none !important;
                overflow: visible !important;
            }

            .recommend-right::-webkit-scrollbar {
                width: 6px !important;
            }

            .recommend-right::-webkit-scrollbar-thumb {
                background-color: rgba(0, 0, 0, 0.2) !important;
                border-radius: 3px !important;
            }

            .recommend-right::-webkit-scrollbar-thumb:hover {
                background-color: rgba(0, 0, 0, 0.4) !important;
            }

            .recommend-right::-webkit-scrollbar-track {
                background: transparent !important;
            }
        `;
    }

    applyDOM() {
        $('.container').css('margin', '0 auto');
    }
}

// 4. FocusLayout - 沉浸模式（无侧边栏，任意分辨率）
class FocusLayout extends BaseLayout {
    constructor() {
        super();
        this.name = 'fo';
        this.breakpoint = null;
    }

    getCSS() {
        return `
            .recommend-right,
            #rightAside {
                display: none !important;
            }

            .container {
                width: 100% !important;
                max-width: 1400px !important;
                margin: 0 auto !important;
            }

            .container > main {
                width: 100% !important;
                max-width: 1200px !important;
                margin: 0 auto !important;
            }

            #article_content,
            #content_views {
                max-width: 900px !important;
                margin: 0 auto !important;
            }
        `;
    }

    applyDOM() {
        $('.recommend-right').css('display', '');
        $('#rightAside').css('display', '');
        $('.container').css('width', '');
        $('.container > main').css('width', '');
    }
}

// 5. HDLayout - 高分辨率模式（1920px+）
class HDLayout extends BaseLayout {
    constructor() {
        super();
        this.name = 'hd';
        this.breakpoint = 1920;
    }

    getCSS() {
        return `
            .main_father {
                justify-content: center !important;
            }

            .container {
                max-width: 1600px !important;
                margin: 0 auto !important;
                display: flex !important;
                justify-content: space-between !important;
            }

            main {
                width: 1200px !important;
                flex: 0 0 1200px !important;
            }

            .recommend-right {
                width: 380px !important;
                flex: 0 0 380px !important;
                max-height: calc(100vh - 80px) !important;
                overflow-y: auto !important;
                overflow-x: hidden !important;
                position: sticky !important;
                top: 70px !important;
            }

            .recommend-right aside,
            .recommend-right .aside-box {
                max-height: none !important;
                overflow: visible !important;
            }

            .recommend-right::-webkit-scrollbar {
                width: 6px !important;
            }

            .recommend-right::-webkit-scrollbar-thumb {
                background-color: rgba(0, 0, 0, 0.2) !important;
                border-radius: 3px !important;
            }

            .recommend-right::-webkit-scrollbar-thumb:hover {
                background-color: rgba(0, 0, 0, 0.4) !important;
            }

            .recommend-right::-webkit-scrollbar-track {
                background: transparent !important;
            }

            #article_content,
            #content_views {
                max-width: 100% !important;
            }

            pre {
                max-width: 100% !important;
            }

            main article img {
                max-width: 100% !important;
                height: auto !important;
            }

            .recommend-right .aside-box {
                width: 100% !important;
            }

            @media screen and (min-width: 2560px) {
                .container {
                    max-width: 2000px !important;
                }

                main {
                    width: 1500px !important;
                    flex: 0 0 1500px !important;
                }

                .recommend-right {
                    width: 480px !important;
                    flex: 0 0 480px !important;
                }
            }
        `;
    }

    applyDOM() {
        if (!$('#rightAside').length && $('.recommend-right').length === 0) {
            $('#mainBox').after(
                '<div class="recommend-right align-items-stretch clearfix" id="rightAside">' +
                '<aside class="recommend-right_aside">' +
                '<div id="recommend-right" style="width: 100%;"></div>' +
                '</aside></div>'
            );
        }
        $('.recommend-right').show();
    }

    cleanup() {}
}

// 6. AILayout - 智能模式（默认）
class AILayout extends BaseLayout {
    constructor() {
        super();
        this.name = 'ai';
        this.breakpoint = null;
    }

    getCSS() {
        return `
            .main_father {
                display: flex !important;
                justify-content: center !important;
                align-items: flex-start !important;
                padding: 8px 12px 0 12px !important;
                column-gap: 20px !important;
            }

            .container {
                display: flex !important;
                justify-content: center !important;
                align-items: flex-start !important;
                gap: 0 !important;
                margin: 0 auto !important;
                width: auto !important;
                max-width: none !important;
            }

            main {
                flex-shrink: 1 !important;
                flex-grow: 0 !important;
                min-width: 0 !important;
            }

            .recommend-right,
            #rightAside {
                flex-shrink: 0 !important;
                flex-grow: 0 !important;
                display: block !important;
                float: none !important;
                width: 300px !important;
                margin-left: 0 !important;
                max-height: calc(100vh - 80px) !important;
                overflow-y: auto !important;
                overflow-x: hidden !important;
                position: sticky !important;
                top: 70px !important;
            }

            .recommend-right aside,
            .recommend-right_aside,
            #rightAside aside {
                max-height: none !important;
                overflow: visible !important;
            }

            .recommend-right .aside-box,
            #rightAside .aside-box {
                max-height: none !important;
                height: auto !important;
            }

            .recommend-right::-webkit-scrollbar,
            #rightAside::-webkit-scrollbar {
                width: 6px !important;
            }

            .recommend-right::-webkit-scrollbar-thumb,
            #rightAside::-webkit-scrollbar-thumb {
                background-color: rgba(0, 0, 0, 0.2) !important;
                border-radius: 3px !important;
            }

            .recommend-right::-webkit-scrollbar-thumb:hover,
            #rightAside::-webkit-scrollbar-thumb:hover {
                background-color: rgba(0, 0, 0, 0.4) !important;
            }

            .recommend-right::-webkit-scrollbar-track,
            #rightAside::-webkit-scrollbar-track {
                background: transparent !important;
            }

            #article_content,
            #content_views {
                max-width: 100% !important;
            }

            main article img {
                max-width: 100% !important;
                height: auto !important;
            }

            .recommend-right .aside-box {
                width: 100% !important;
            }

            @media screen and (max-width: 1319px) {
                .container {
                    max-width: 1100px !important;
                    width: 100% !important;
                    flex-direction: column !important;
                    align-items: center !important;
                }
                main {
                    width: 100% !important;
                    max-width: 780px !important;
                }
                .recommend-right,
                #rightAside {
                    width: 100% !important;
                    max-width: 780px !important;
                    margin-top: 16px !important;
                    position: static !important;
                    max-height: none !important;
                }
            }

            @media screen and (min-width: 1320px) and (max-width: 1379px) {
                .container {
                    width: 920px !important;
                    max-width: 920px !important;
                }
                main {
                    width: 920px !important;
                    flex: 0 0 920px !important;
                }
            }

            @media screen and (min-width: 1380px) and (max-width: 1549px) {
                .container {
                    width: 1040px !important;
                    max-width: 1040px !important;
                }
                main {
                    width: 1040px !important;
                    flex: 0 0 1040px !important;
                }
            }

            @media screen and (min-width: 1550px) and (max-width: 1699px) {
                .container {
                    width: 1160px !important;
                    max-width: 1160px !important;
                }
                main {
                    width: 1160px !important;
                    flex: 0 0 1160px !important;
                }
            }

            @media screen and (min-width: 1700px) and (max-width: 1919px) {
                .container {
                    width: 1260px !important;
                    max-width: 1260px !important;
                }
                main {
                    width: 1260px !important;
                    flex: 0 0 1260px !important;
                }
            }

            @media screen and (min-width: 1920px) and (max-width: 2559px) {
                .container {
                    width: 1400px !important;
                    max-width: 1400px !important;
                }
                main {
                    width: 1400px !important;
                    flex: 0 0 1400px !important;
                }
                .recommend-right,
                #rightAside {
                    width: 320px !important;
                }
            }

            @media screen and (min-width: 2560px) {
                .container {
                    width: 1700px !important;
                    max-width: 1700px !important;
                }
                main {
                    width: 1700px !important;
                    flex: 0 0 1700px !important;
                }
                .recommend-right,
                #rightAside {
                    width: 360px !important;
                }
            }
        `;
    }

    applyDOM() {
        if (!$('#rightAside').length && $('.recommend-right').length === 0) {
            $('#mainBox').after(
                '<div class="recommend-right align-items-stretch clearfix" id="rightAside">' +
                '<aside class="recommend-right_aside">' +
                '<div id="recommend-right" style="width: 100%;"></div>' +
                '</aside></div>'
            );
        }
        $('.recommend-right').show();
        $('.container').css('margin', '0 auto');
    }

    cleanup() {}
}

// 布局引擎
class LayoutEngine {
    constructor(configManager, styleManager) {
        this.config = configManager;
        this.style = styleManager;
        this.currentLayout = null;
        this.layouts = {};
    }

    registerLayout(name, layoutInstance) {
        this.layouts[name] = layoutInstance;
    }

    apply(layoutType) {
        const layout = this.layouts[layoutType];
        if (!layout) {
            return false;
        }

        if (this.currentLayout) {
            this.currentLayout.cleanup();
        }

        layout.apply(this.style);
        this.currentLayout = layout;

        return true;
    }

    getCurrent() {
        return this.currentLayout;
    }
}

const layoutEngine = new LayoutEngine(configManager, styleManager);

// 注册所有版式
layoutEngine.registerLayout('ai', new AILayout());
layoutEngine.registerLayout('sm', new SmallLayout());
layoutEngine.registerLayout('md', new MediumLayout());
layoutEngine.registerLayout('lg', new LargeLayout());
layoutEngine.registerLayout('fo', new FocusLayout());
layoutEngine.registerLayout('hd', new HDLayout());
