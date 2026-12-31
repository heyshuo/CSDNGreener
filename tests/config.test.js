// 运行：node tests/config.test.js
"use strict";

const assert = require("assert");
const fs = require("fs");
const vm = require("vm");

let lastError = null;
const stored = {};
const context = {
  console,
  URL,
  window: {
    location: { href: "https://blog.csdn.net/example/article/details/1" },
  },
  location: { href: "https://blog.csdn.net/example/article/details/1" },
  chrome: {
    runtime: {
      getManifest: () => ({ version: "1.0.3" }),
      get lastError() {
        return lastError;
      },
    },
    storage: {
      local: {
        get(key, callback) {
          callback({ [key]: stored[key] });
        },
        set(values, callback) {
          if (!lastError) Object.assign(stored, values);
          callback();
        },
      },
    },
  },
};
vm.createContext(context);
for (const file of ["shared/config.js", "content/storage.js"]) {
  vm.runInContext(fs.readFileSync(file, "utf8"), context, { filename: file });
}

const storageKey = vm.runInContext("STORAGE_KEY", context);

(async () => {
  const config = await vm.runInContext("configManager.getAll()", context);
  assert.strictEqual(config.layout, "ai");
  assert.strictEqual(config.display.autoResize, true);
  await vm.runInContext(
    "configManager.set('display.recommend', true)",
    context,
  );
  assert.strictEqual(stored[storageKey].display.recommend, true);
  assert.strictEqual(
    vm.runInContext(
      `
        mergeConfig(DEFAULT_CONFIG, JSON.parse('{"__proto__":{"polluted":true},"display":{"recommend":false},"unknown":1}')).display.recommend
    `,
      context,
    ),
    false,
  );
  assert.strictEqual(vm.runInContext("({}).polluted", context), undefined);
  assert.strictEqual(
    vm.runInContext(
      `
        Object.hasOwn(mergeConfig(DEFAULT_CONFIG, { unknown: 1 }), 'unknown')
    `,
      context,
    ),
    false,
  );
  assert.throws(
    () =>
      vm.runInContext(
        'mergeConfig(DEFAULT_CONFIG, { layout: "invalid" })',
        context,
      ),
    /版式/,
  );
  assert.throws(
    () =>
      vm.runInContext(
        'mergeConfig(DEFAULT_CONFIG, { display: { recommend: "yes" } })',
        context,
      ),
    /类型/,
  );
  await assert.rejects(
    () => vm.runInContext("configManager.set('notAKey', true)", context),
    /无效/,
  );
  lastError = { message: "QUOTA_BYTES" };
  await assert.rejects(
    () =>
      vm.runInContext(
        "configManager.setAll(" + JSON.stringify(config) + ")",
        context,
      ),
    /QUOTA_BYTES/,
  );
  assert.strictEqual(stored[storageKey].display.recommend, true);
  console.log(
    "配置测试通过：默认值、兼容合并、危险键过滤、类型校验、存储失败。",
  );
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
