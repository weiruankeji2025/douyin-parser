# 抖音视频解析 · Douyin Parser

纯前端抖音无水印视频解析站，部署在 GitHub Pages，无需域名和服务器。

Static Douyin no-watermark video parser hosted on GitHub Pages. No server, no domain needed.

在线使用 / Live: https://weiruankeji2025.github.io/douyin-parser/

## 原理 / How it works
1. 从分享文案提取链接，解析 aweme_id
2. 经公共 CORS 代理读取分享页 SSR 数据中的 play_addr.uri
3. 拼接 aweme.snssdk.com 无水印播放直链（1080p/720p/540p）

## 说明 / Notes
- 纯前端，不保存用户链接；公共代理偶尔不稳定，失败请重试
- 仅供下载自己有权保存的内容，请遵守平台规则与版权要求
- 私密/已删除/需登录授权的作品无法解析

威软科技 https://weiruan.org
