"use strict";

let currentConfig = null;

async function loadConfig() {
  const result = await storageGet(STORAGE_KEY);
  currentConfig = mergeConfig(DEFAULT_CONFIG, result[STORAGE_KEY] || {});
  const layoutIds = {
    ai: "scr-ai",
    sm: "scr-sm",
    md: "scr-md",
    lg: "scr-lg",
    fo: "scr-fo",
    hd: "scr-hd",
  };
  document.getElementById(layoutIds[currentConfig.layout]).checked = true;
  document.getElementById("backgroundImgUrl").value =
    currentConfig.custom.backgroundImage;
  const fields = {
    "toggle-recommend-button": currentConfig.display.recommend,
    "toggle-shop-button": currentConfig.display.shop,
    "toggle-whitetheme-button": currentConfig.display.whiteTheme,
    "toggle-autosize-button": currentConfig.display.autoResize,
    "toggle-autohidetoolbar-button": currentConfig.toolbar.autoHide,
    "toggle-writeblog-button": currentConfig.toolbar.showWrite,
    "toggle-autohidebottombar-button": currentConfig.bottomBar.alwaysHide,
    "toggle-authorcard-button": currentConfig.sidebar.authorCard,
    "toggle-searchblog-button": currentConfig.sidebar.searchBlog,
    "toggle-newarticle-button": currentConfig.sidebar.newArticle,
    "toggle-hotarticle-button": currentConfig.sidebar.hotArticle,
    "toggle-newcomments-button": currentConfig.sidebar.newComments,
    "toggle-kindperson-button": currentConfig.sidebar.category,
    "toggle-recommendarticle-button": currentConfig.sidebar.recommendArticle,
    "toggle-archive-button": currentConfig.sidebar.archive,
    "toggle-content-button": currentConfig.sidebar.content,
  };
  for (const [id, checked] of Object.entries(fields))
    document.getElementById(id).checked = checked;
  document.querySelector(".config-header p:last-child").textContent =
    "CSDNGreener v" + currentVersion() + " · 保存后刷新已打开的 CSDN 页面";
}

function collectConfig() {
  const checked = (id) => document.getElementById(id).checked;
  return {
    layout: document.querySelector('input[name="displayMode"]:checked').value,
    display: {
      recommend: checked("toggle-recommend-button"),
      shop: checked("toggle-shop-button"),
      whiteTheme: checked("toggle-whitetheme-button"),
      autoResize: checked("toggle-autosize-button"),
    },
    toolbar: {
      autoHide: checked("toggle-autohidetoolbar-button"),
      showWrite: checked("toggle-writeblog-button"),
    },
    sidebar: {
      authorCard: checked("toggle-authorcard-button"),
      searchBlog: checked("toggle-searchblog-button"),
      newArticle: checked("toggle-newarticle-button"),
      hotArticle: checked("toggle-hotarticle-button"),
      newComments: checked("toggle-newcomments-button"),
      category: checked("toggle-kindperson-button"),
      recommendArticle: checked("toggle-recommendarticle-button"),
      archive: checked("toggle-archive-button"),
      content: checked("toggle-content-button"),
    },
    bottomBar: { alwaysHide: checked("toggle-autohidebottombar-button") },
    custom: {
      backgroundImage: document.getElementById("backgroundImgUrl").value.trim(),
    },
  };
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.style.display = "none";
  }, 3000);
}

async function saveConfig(config, successMessage, reload = true) {
  let safeConfig;
  try {
    safeConfig = mergeConfig(DEFAULT_CONFIG, config);
    await storageSet({ [STORAGE_KEY]: safeConfig });
  } catch (error) {
    showToast("保存失败：" + error.message);
    return false;
  }
  currentConfig = safeConfig;
  showToast(successMessage);
  if (reload) {
    try {
      const tabs = await chrome.tabs.query({ url: "*://*.csdn.net/*" });
      await Promise.all(
        tabs.filter((tab) => tab.id).map((tab) => chrome.tabs.reload(tab.id)),
      );
    } catch (_) {
      showToast(successMessage + "，部分页面请手动刷新");
    }
  }
  return true;
}

function exportConfig() {
  if (!currentConfig) return;
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(currentConfig, null, 2)], {
      type: "application/json",
    }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download =
    "csdn-cleaner-config-" + new Date().toISOString().slice(0, 10) + ".json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("配置已导出");
}

function bindEvents() {
  document
    .getElementById("saveBtn")
    .addEventListener("click", () => saveConfig(collectConfig(), "设置已保存"));
  document.getElementById("cancelBtn").addEventListener("click", async () => {
    try {
      await loadConfig();
      showToast("已恢复保存的配置");
    } catch (error) {
      showToast("恢复失败：" + error.message);
    }
  });
  document
    .getElementById("exportConfigBtn")
    .addEventListener("click", exportConfig);
  document
    .getElementById("importConfigBtn")
    .addEventListener("click", () =>
      document.getElementById("importConfigFile").click(),
    );
  document
    .getElementById("importConfigFile")
    .addEventListener("change", async (event) => {
      const file = event.target.files[0];
      event.target.value = "";
      if (!file) return;
      try {
        const config = mergeConfig(
          DEFAULT_CONFIG,
          JSON.parse(await file.text()),
        );
        if (await saveConfig(config, "配置已导入")) await loadConfig();
      } catch (error) {
        showToast("导入失败：" + error.message);
      }
    });
  document
    .getElementById("resetConfigBtn")
    .addEventListener("click", async () => {
      if (!confirm("确定要重置所有配置吗？将恢复到默认设置。")) return;
      if (await saveConfig(cloneDefaults(), "配置已重置")) await loadConfig();
    });
  document.getElementById("upload_bg").addEventListener("change", (event) => {
    const file = event.target.files[0];
    event.target.value = "";
    if (!file) return;
    if (
      ![
        "image/jpeg",
        "image/png",
        "image/gif",
        "image/webp",
        "image/svg+xml",
      ].includes(file.type)
    ) {
      showToast("请选择 JPEG、PNG、GIF、WebP 或 SVG 图片");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      showToast("图片不能超过 2MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      document.getElementById("backgroundImgUrl").value = reader.result;
    };
    reader.onerror = () => showToast("读取图片失败");
    reader.readAsDataURL(file);
  });
}

async function init() {
  try {
    await loadConfig();
    bindEvents();
  } catch (error) {
    showToast("读取配置失败：" + error.message);
  }
}

init();
