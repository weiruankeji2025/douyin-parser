> 🌐 [中文](README.md) | **English**

<div align="center">

![Douyin Parser](assets/banner.webp)

# 🎬 Douyin Watermark-Free Parser

**Paste the share text, parse and download watermark-free videos / image sets in one click**

[![Use online](https://img.shields.io/badge/▶_Use_Online-GitHub_Pages-0b7cff?style=for-the-badge)](https://weiruankeji2025.github.io/douyin-parser/)
[![GitHub stars](https://img.shields.io/github/stars/weiruankeji2025/douyin-parser?style=for-the-badge&color=00c2ff)](https://github.com/weiruankeji2025/douyin-parser/stargazers)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

![Demo](assets/demo.svg)

</div>

## ✨ Features

| Feature | Description |
|---|---|
| 🎥 Video parsing | Watermark-free MP4 in 1080p / 720p / 540p; click download to save |
| 🖼️ Image-set parsing | Image posts can be previewed and downloaded one by one |
| 📋 Full share text | Paste the whole "Share → Copy link" text from Douyin; the link is extracted automatically |
| 🚀 No domain/server needed for the frontend | Frontend on GitHub Pages, with a small self-built backend plugin |
| 🛡️ Hardened under load | Streaming downloads (no memory blow-ups), rate limiting, parse caching |

## 🚀 How to use

1. In Douyin, tap **Share → Copy link**
2. Open the [parser site](https://weiruankeji2025.github.io/douyin-parser/) and paste the whole share text
3. Click **开始解析** (Start parsing), preview, then click the download button to save

> On iPhone, if tapping download just plays the video, tap the share button and choose "Save to Files".

## 🔧 How it works

```
Share text ──extract short link──▶ expand to get aweme_id ──▶ read share-page SSR data
                                                                │
                              play_addr.uri ────────────────────┤
                              images[].url_list ────────────────┘
                                                                ▼
                              build watermark-free direct link ──▶ server-side proxy download (CDN checks Referer)
```

Pitfalls encountered:

- ❌ Pure-frontend public CORS proxies: all dead (401/500/521)
- ❌ Opening the parsed direct link as-is: Douyin's CDN checks the Referer and returns 403
- ❌ Reading the whole file into memory to download: large files / concurrency exhaust PHP memory
- ✅ Self-built backend parsing + streaming proxy download + rate limiting and caching

## 📁 Structure

```
index.html   Parser page
app.js       Frontend logic
assets/      README images
```

The backend is the WordPress plugin "威软抖音解析 API" (WeiRuan Douyin Parser API), running on [WeiRuan Tech](https://weiruan.org).

## ⚠️ Notes

- Only download content you have the right to save; please follow platform rules and copyright requirements
- Private / deleted / login-restricted posts cannot be parsed
- Stars ⭐ and issues are welcome

---

<div align="center">

**[WeiRuan Tech weiruan.org](https://weiruan.org)** · Open-source projects updated in sync

</div>
