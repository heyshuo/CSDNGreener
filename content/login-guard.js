"use strict";

const LOGIN_MARK_KEY = "cg_manual_login";

const loginGuard = {
  init() {
    document.addEventListener(
      "click",
      (event) => {
        if (event.target.closest('a[href*="passport.csdn.net"]')) {
          storageSet({ [LOGIN_MARK_KEY]: Date.now() }).catch(() => {});
        }
      },
      true,
    );
    window.addEventListener("csdngreener:block-login", () => this.showTip());
  },

  showTip() {
    if (document.getElementById("cg-login-guard-tip")) return;
    const tip = document.createElement("button");
    tip.id = "cg-login-guard-tip";
    tip.type = "button";
    tip.style.cssText =
      "position:fixed;top:64px;left:50%;transform:translateX(-50%);z-index:999999;background:#2563eb;color:#fff;font-size:13px;padding:9px 16px;border:0;border-radius:10px;cursor:pointer;";
    tip.textContent = "🍃 已拦截自动跳转登录页（点我手动登录）";
    tip.addEventListener("click", async () => {
      await storageSet({ [LOGIN_MARK_KEY]: Date.now() }).catch(() => {});
      location.assign("https://passport.csdn.net/account/login");
    });
    document.body.appendChild(tip);
    setTimeout(() => tip.remove(), 8000);
  },
};
