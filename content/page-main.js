// 只处理页面主世界对象；不向页面暴露扩展 API。
(() => {
  "use strict";

  // 登录跳转拦截：全站生效（与上游一致），文章复制增强只在文章页运行
  let manualLoginUntil = 0;
  document.addEventListener(
    "click",
    (event) => {
      const target = event.target;
      if (
        target &&
        target.closest &&
        target.closest('a[href*="passport.csdn.net"]')
      ) {
        manualLoginUntil = Date.now() + 10000;
      }
    },
    true,
  );

  if (
    window.navigation &&
    typeof window.navigation.addEventListener === "function"
  ) {
    window.navigation.addEventListener("navigate", (event) => {
      const destination =
        event.destination && event.destination.url ? event.destination.url : "";
      if (!/^https?:\/\/passport\.csdn\.net\//.test(destination)) return;
      if (event.userInitiated || Date.now() < manualLoginUntil) return;
      if (event.canIntercept) {
        event.preventDefault();
        window.dispatchEvent(new CustomEvent("csdngreener:block-login"));
      }
    });
  }

  const isArticle =
    /\/article\/details\//.test(location.pathname) &&
    !location.hostname.startsWith("mp.");
  if (!isArticle) return;

  try {
    Object.defineProperty(window, "articleType", {
      value: 0,
      writable: false,
      configurable: false,
    });
  } catch (_) {}

  function cleanCopyright() {
    try {
      if (
        window.csdn &&
        window.csdn.copyright &&
        typeof window.csdn.copyright.init === "function"
      ) {
        window.csdn.copyright.init("", "", "");
      }
    } catch (_) {}
  }

  document.addEventListener(
    "copy",
    (event) => {
      const target = event.target;
      if (
        target &&
        target.closest &&
        target.closest("#content_views, pre, code")
      ) {
        event.stopImmediatePropagation();
      }
    },
    true,
  );
  cleanCopyright();
  document.addEventListener("DOMContentLoaded", cleanCopyright, { once: true });
})();
