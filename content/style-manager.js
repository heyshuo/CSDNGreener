// ============================================
// CSDNGreener - 样式管理器
// 替代原脚本的 GM_addStyle
// ============================================

'use strict';

class StyleManager {
    constructor() {
        this.injectedStyles = new Map();
        this.stylePrefix = 'csdn-cleaner-style';
    }

    // 注入样式
    inject(id, cssString, replace = false) {
        const styleId = `${this.stylePrefix}-${id}`;

        const existingStyle = document.getElementById(styleId);
        if (existingStyle && !replace) {
            return;
        }

        if (existingStyle) {
            existingStyle.remove();
        }

        const styleElement = document.createElement('style');
        styleElement.id = styleId;
        styleElement.textContent = cssString;
        document.head.appendChild(styleElement);

        this.injectedStyles.set(id, styleElement);
    }

    // 移除样式
    remove(id) {
        const styleElement = this.injectedStyles.get(id);
        if (styleElement && styleElement.parentNode) {
            styleElement.remove();
            this.injectedStyles.delete(id);
        }
    }

    // 清空所有样式
    clear() {
        this.injectedStyles.forEach((styleElement) => {
            if (styleElement && styleElement.parentNode) {
                styleElement.remove();
            }
        });
        this.injectedStyles.clear();
    }
}

const styleManager = new StyleManager();
