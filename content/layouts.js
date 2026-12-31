// ============================================
// CSDNGreener - 版式系统
// 迁移自原脚本的 BASE_STYLES + 6 个版式类
// ============================================

"use strict";

// 基础样式常量
const BASE_STYLES = {
  progress: `
        #greenerProgress { position: fixed; top: 0; left: 0; right: 0; z-index: 1031; background: #f44444; height: 2px; transition: width .2s ease; }
    `,
  tips: ".tripscon { padding: 10px; }",
  stickySidebar: `
        .main_father, .container, #mainBox { overflow: visible !important; }
        #recommend-right { min-height: 0 !important; overflow: visible !important; }
        #rightAside { scrollbar-width: none !important; }
        #rightAside::-webkit-scrollbar { display: none !important; }
    `,
};

// 注入基础样式
styleManager.inject("progress", BASE_STYLES.progress);
styleManager.inject("tips", BASE_STYLES.tips);
styleManager.inject("sticky-sidebar", BASE_STYLES.stickySidebar);

// ============================================
// 版式系统 - Layout Classes
// ============================================

// 版式基类
class BaseLayout {
  constructor() {
    this.name = "base";
    this.breakpoint = null;
  }

  apply(styleManager) {
    Object.keys(layoutEngine.layouts).forEach((name) =>
      styleManager.remove("layout-" + name),
    );
    styleManager.inject(`layout-${this.name}`, this.getCSS(), true);
    this.applyDOM();
  }

  cleanup() {
    $(".recommend-right").css("display", "");
    $("#rightAside").css("display", "");
    $(".container").css("width", "").css("margin", "");
    $(".container > main").css("width", "");
    $("#mainBox").css("width", "");
    $(".main_father").removeClass("justify-content-center");
  }

  getCSS() {
    return "";
  }

  applyDOM() {}
}

// 1. SmallLayout - 平铺模式（<1200px）
class SmallLayout extends BaseLayout {
  constructor() {
    super();
    this.name = "sm";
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
    $(".main_father").removeClass("justify-content-center");
    $("#mainBox").css("width", "100%");
  }
}

// 2. MediumLayout - 适应模式（1200-1380px）
class MediumLayout extends BaseLayout {
  constructor() {
    super();
    this.name = "md";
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
    $(".main_father").removeClass("justify-content-center");
  }
}

// 3. LargeLayout - 居中模式（1380-1550px）
class LargeLayout extends BaseLayout {
  constructor() {
    super();
    this.name = "lg";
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
    $(".container").css("margin", "0 auto");
  }
}

// 4. FocusLayout - 沉浸模式（无侧边栏，任意分辨率）
class FocusLayout extends BaseLayout {
  constructor() {
    super();
    this.name = "fo";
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
    $(".recommend-right").css("display", "");
    $("#rightAside").css("display", "");
    $(".container").css("width", "");
    $(".container > main").css("width", "");
  }
}

// 5. HDLayout - 高分辨率模式（1920px+）
class HDLayout extends BaseLayout {
  constructor() {
    super();
    this.name = "hd";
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
    if (!$("#rightAside").length && $(".recommend-right").length === 0) {
      $("#mainBox").after(
        '<div class="recommend-right align-items-stretch clearfix" id="rightAside">' +
          '<aside class="recommend-right_aside">' +
          '<div id="recommend-right" style="width: 100%;"></div>' +
          "</aside></div>",
      );
    }
    $(".recommend-right").show();
  }

  cleanup() {
    BaseLayout.prototype.cleanup.call(this);
    this.applyDOM();
  }
}

// 6. AILayout - 智能模式（默认）
class AILayout extends BaseLayout {
  constructor() {
    super();
    this.name = "ai";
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
    if (!$("#rightAside").length && $(".recommend-right").length === 0) {
      $("#mainBox").after(
        '<div class="recommend-right align-items-stretch clearfix" id="rightAside">' +
          '<aside class="recommend-right_aside">' +
          '<div id="recommend-right" style="width: 100%;"></div>' +
          "</aside></div>",
      );
    }
    $(".recommend-right").show();
    $(".container").css("margin", "0 auto");
  }

  cleanup() {
    BaseLayout.prototype.cleanup.call(this);
    this.applyDOM();
  }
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
layoutEngine.registerLayout("ai", new AILayout());
layoutEngine.registerLayout("sm", new SmallLayout());
layoutEngine.registerLayout("md", new MediumLayout());
layoutEngine.registerLayout("lg", new LargeLayout());
layoutEngine.registerLayout("fo", new FocusLayout());
layoutEngine.registerLayout("hd", new HDLayout());
