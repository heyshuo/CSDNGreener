# CSDNGreener

CSDNGreener 是一个 Microsoft Edge 扩展，基于 Adler 的油猴脚本迁移到 Manifest V3。它清理 CSDN 的广告和干扰元素，改善文章排版，并支持免登录复制、评论复制和配置备份。

## 功能

- 过滤广告、红包弹窗和阅读页面的干扰元素
- 免登录复制代码和评论，减少复制时附加的版权信息
- 自动展开评论和折叠代码
- 拦截可取消的自动登录导航；主动登录不受影响
- 六种文章版式，支持侧栏定制、白色主题和自定义背景图
- 配置导入、导出和一键重置

## 安装

1. 打开 `edge://extensions`。
2. 开启「开发人员模式」。
3. 点击「加载解压缩的扩展」，选择本项目文件夹。
4. 刷新已经打开的 CSDN 页面。

## 项目结构

```text
CSDNGreener/
├── manifest.json          MV3 清单
├── background.js          后台 Service Worker
├── shared/config.js       共享默认配置、校验和存储接口
├── content/               内容脚本与主世界脚本
├── options/               设置页
├── vendor/                本地 jQuery
├── icons/                 扩展图标
└── _locales/              语言资源
```

## 原作者

本扩展由油猴脚本 CSDNGreener 迁移而来。

- 原作者：Adler
- 原脚本：<https://greasyfork.org/zh-CN/scripts/378351>
- 原仓库：<https://github.com/adlered/CSDNGreener>

## 许可证

第三方库 [jQuery](vendor/jquery-3.7.1.min.js) 采用 MIT 许可证，详见 <https://jquery.org/license/>。

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT) [![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](https://github.com/the-shop/mitnc/blob/main/LICENSE)
