"use strict";

class CopyEnhancer {
  constructor() {
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;
    $(document).on("click.csdngreener", ".hljs-button", async (event) => {
      const button = $(event.currentTarget);
      const code = button.closest(".opt-box").siblings("code").text();
      try {
        if (!navigator.clipboard?.writeText) throw new Error("剪贴板不可用");
        await navigator.clipboard.writeText(code);
        this.showStatus(button, "复制成功");
      } catch (_) {
        this.showStatus(button, "复制失败");
      }
    });
  }

  showStatus(button, text) {
    const previous = button.attr("data-title");
    button.attr("data-title", text);
    clearTimeout(button[0]._copyStatusTimer);
    button[0]._copyStatusTimer = setTimeout(
      () => button.attr("data-title", previous || "免登录复制"),
      2000,
    );
  }

  apply() {
    this.init();
    $(".hljs-button")
      .removeClass("signin")
      .attr("data-title", "免登录复制")
      .removeAttr("onclick");
    $("code").removeAttr("onclick");
    $("code, pre, #content_views").css("user-select", "text");
  }
}

const copyEnhancer = new CopyEnhancer();
