# CSDNGreener

一个 Microsoft Edge 扩展，用来把 CSDN 的阅读体验收拾干净。从 GreasyFork 上一个老牌油猴脚本 CSDNGreener 重写而来，改成 Manifest V3 原生扩展，去掉脚本管理器依赖，广告过滤、免登录复制、版式切换等功能都留下了。

## 它能干什么

- 过滤掉 CSDN 各种广告、弹窗、红包雨、登录遮罩、学生认证提示
- 免登录复制代码和评论，去掉剪贴板劫持
- 自动展开评论、取消代码折叠
- 拦截强制跳转登录页，想登录再自己点
- 六种版式可调（智能 / 平铺 / 适应 / 居中 / 沉浸 / 高清），自适应不同分辨率
- 侧栏定制、白色主题、自定义背景图
- 配置导入导出、一键重置

## 怎么装

1. 打开 Edge，地址栏输入 `edge://extensions`，回车
2. 右下角打开「开发人员模式」开关
3. 点左上角「加载解压缩的扩展」
4. 选中这个 `csdn-cleaner` 文件夹
5. 装完刷新一下已经开着的 CSDN 页面

没报错、图标出现就说明装好了。

## 怎么用

打开任意 CSDN 文章页，右上角会出现一个绿色齿轮按钮，点它打开设置面板。也可以点 Edge 工具栏的扩展图标进设置。

改完点「保存」，已经开着的 CSDN 页面会自动刷新，配置就生效了。配置存在浏览器本地，重启不丢。

## 目录结构

```txt
csdn-cleaner/
├── manifest.json          MV3 清单
├── background.js          Service Worker，打开设置页
├── content/               内容脚本
│   ├── content.js         主入口与 URL 路由
│   ├── storage.js         配置存储（chrome.storage.local）
│   ├── style-manager.js   样式注入
│   ├── layouts.js         六种版式
│   ├── ad-cleaner.js      广告清理
│   ├── copy-enhancer.js   复制增强
│   ├── login-guard.js     登录跳转守卫
│   └── ui.js              齿轮按钮、进度条、提示
├── options/               设置面板
│   ├── options.html
│   ├── options.css
│   └── options.js
├── vendor/                jQuery 本地库
└── icons/                 扩展图标
```

## 原作者

本扩展由油猴脚本 CSDNGreener 重写而来。

- 原作者：Adler
- 原脚本：<https://greasyfork.org/zh-CN/scripts/378351>
- 原仓库：<https://github.com/adlered/CSDNGreener>

## 许可证

- 第三方库：[jQuery](vendor/jquery-3.7.1.min.js) 采用 MIT 许可，版权归 OpenJS Foundation 及其贡献者，详见 <https://jquery.org/license/>

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](https://github.com/the-shop/mitnc/blob/main/LICENSE)
