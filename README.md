**[中文](README.md) | [English](README.en.md)**

<div align="center">

![抖音解析站](assets/banner.webp)

# 🎬 抖音无水印解析站

**粘贴分享文案，一键解析下载无水印视频 / 图集**

[![在线使用](https://img.shields.io/badge/▶_在线使用-GitHub_Pages-0b7cff?style=for-the-badge)](https://weiruankeji2025.github.io/douyin-parser/)
[![GitHub stars](https://img.shields.io/github/stars/weiruankeji2025/douyin-parser?style=for-the-badge&color=00c2ff)](https://github.com/weiruankeji2025/douyin-parser/stargazers)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

![演示](assets/demo.svg)

</div>

## ✨ 功能

| 功能 | 说明 |
|---|---|
| 🎥 视频解析 | 1080p / 720p / 540p 三档无水印 MP4，点下载直接保存 |
| 🖼️ 图集解析 | 图片类作品逐张预览、逐张下载 |
| 📋 整段文案 | 抖音「分享 → 复制链接」的整段文案直接粘贴，自动提取链接 |
| 🚀 免域名免服务器 | 前端 GitHub Pages 部署，后端自建小插件 |
| 🛡️ 抗压加固 | 流式下载不爆内存、限流、解析缓存 |

## 🚀 使用方法

1. 抖音里点 **分享 → 复制链接**
2. 打开 [解析站](https://weiruankeji2025.github.io/douyin-parser/)，粘贴整段文案
3. 点 **开始解析**，预览后点下载按钮保存

> iPhone 点下载后若直接播放，点分享按钮「存储到文件」即可。

## 🔧 原理

```
分享文案 ──提取短链──▶ 展开拿 aweme_id ──▶ 读分享页 SSR 数据
                                                │
                              play_addr.uri ────┤
                              images[].url_list ┘
                                                ▼
                              拼无水印直链 ──▶ 服务端代理下载（CDN 校验 Referer）
```

踩过的坑：

- ❌ 纯前端公共 CORS 代理：全部失效（401/500/521）
- ❌ 解析直链直接打开：抖音 CDN 校验 Referer，403
- ❌ 整文件读进内存下载：大文件/并发 PHP 内存耗尽
- ✅ 自建后端解析 + 流式代理下载 + 限流缓存

## 📁 结构

```
index.html   解析站页面
app.js       前端逻辑
assets/      README 图片
```

后端为 WordPress 插件「威软抖音解析 API」，跑在 [威软科技](https://weiruan.org) 上。

## ⚠️ 说明

- 仅供下载自己有权保存的内容，请遵守平台规则与版权要求
- 私密 / 已删除 / 需登录授权的作品无法解析
- 欢迎 star ⭐ 和提 issue

---

<div align="center">

**[威软科技 weiruan.org](https://weiruan.org)** · 开源项目同步更新中

</div>
