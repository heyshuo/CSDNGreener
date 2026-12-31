// 配置存储层：共享默认配置，并统一处理存储错误。
"use strict";

const configManager = {
  async getAll() {
    const result = await storageGet(STORAGE_KEY);
    const stored = result[STORAGE_KEY];
    if (!stored) {
      const config = cloneDefaults();
      await storageSet({ [STORAGE_KEY]: config });
      return config;
    }
    return mergeConfig(DEFAULT_CONFIG, stored);
  },

  async get(key) {
    const config = await this.getAll();
    return key.split(".").reduce((value, part) => value?.[part], config);
  },

  async set(key, value) {
    const config = await this.getAll();
    const parts = key.split(".");
    const last = parts.pop();
    let target = config;
    for (const part of parts) {
      if (!target || !Object.hasOwn(target, part))
        throw new TypeError("无效的配置项");
      target = target[part];
    }
    if (
      !target ||
      !Object.hasOwn(target, last) ||
      typeof target[last] !== typeof value
    ) {
      throw new TypeError("无效的配置项");
    }
    target[last] = value;
    await this.setAll(config);
  },

  async setAll(config) {
    const safeConfig = mergeConfig(DEFAULT_CONFIG, config);
    await storageSet({ [STORAGE_KEY]: safeConfig });
    return safeConfig;
  },

  async import(jsonString) {
    await this.setAll(JSON.parse(jsonString));
    return true;
  },

  async reset() {
    return this.setAll(cloneDefaults());
  },
};

const version = currentVersion();
const currentPageURL = new URL(window.location.href);
currentPageURL.search = "";
currentPageURL.hash = "";
const currentURL = currentPageURL.href;

const Logger = {
  prefix: "[CSDNGreener]",
  log(message) {
    console.log(this.prefix, message);
  },
  debug(message) {
    console.debug(this.prefix, message);
  },
  warn(message) {
    console.warn(this.prefix, message);
  },
  error(message) {
    console.error(this.prefix, message);
  },
};
