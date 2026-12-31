"use strict";

const STORAGE_KEY = "csdn_cleaner_config_v1";
const DEFAULT_CONFIG = Object.freeze({
  layout: "ai",
  display: {
    recommend: false,
    shop: false,
    whiteTheme: false,
    autoResize: true,
  },
  toolbar: { autoHide: false, showWrite: true },
  sidebar: {
    authorCard: false,
    searchBlog: false,
    newArticle: false,
    hotArticle: false,
    newComments: false,
    category: false,
    recommendArticle: false,
    archive: false,
    content: true,
  },
  bottomBar: { alwaysHide: true },
  custom: { backgroundImage: "" },
});

function isPlainObject(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function cloneDefaults() {
  return JSON.parse(JSON.stringify(DEFAULT_CONFIG));
}

function mergeConfig(defaultConfig, userConfig) {
  if (!isPlainObject(defaultConfig) || !isPlainObject(userConfig)) {
    throw new TypeError("配置必须是 JSON 对象");
  }
  const merged = cloneDefaults();
  for (const [section, defaultValue] of Object.entries(defaultConfig)) {
    if (!(section in userConfig)) continue;
    const value = userConfig[section];
    if (section === "version") continue;
    if (isPlainObject(defaultValue)) {
      if (!isPlainObject(value)) throw new TypeError(section + " 必须是对象");
      for (const key of Object.keys(defaultValue)) {
        if (!(key in value)) continue;
        if (typeof value[key] !== typeof defaultValue[key]) {
          throw new TypeError(section + "." + key + " 类型错误");
        }
        merged[section][key] = value[key];
      }
    } else {
      if (
        section === "layout" &&
        !["ai", "sm", "md", "lg", "fo", "hd"].includes(value)
      ) {
        throw new TypeError("无效的版式");
      }
      if (typeof value !== typeof defaultValue)
        throw new TypeError(section + " 类型错误");
      merged[section] = value;
    }
  }
  return merged;
}

function currentVersion() {
  return chrome.runtime.getManifest().version;
}

function storageGet(key) {
  return new Promise((resolve, reject) => {
    chrome.storage.local.get(key, (result) => {
      const error = chrome.runtime.lastError;
      if (error) reject(new Error(error.message));
      else resolve(result);
    });
  });
}

function storageSet(values) {
  return new Promise((resolve, reject) => {
    chrome.storage.local.set(values, () => {
      const error = chrome.runtime.lastError;
      if (error) reject(new Error(error.message));
      else resolve();
    });
  });
}
