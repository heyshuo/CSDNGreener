"use strict";

const loginGuardPage = {
  async autoBack() {
    try {
      const result = await storageGet(LOGIN_MARK_KEY);
      const manual = Date.now() - (result[LOGIN_MARK_KEY] || 0) < 10000;
      const backed =
        Date.now() - Number(sessionStorage.getItem("cg_auto_back") || 0) <
        30000;
      const refHost = new URL(document.referrer).hostname;
      if (
        !manual &&
        !backed &&
        /(^|\.)csdn\.net$/.test(refHost) &&
        history.length > 1
      ) {
        sessionStorage.setItem("cg_auto_back", String(Date.now()));
        history.back();
      }
    } catch (_) {}
  },
};

if (location.hostname === "passport.csdn.net") loginGuardPage.autoBack();
