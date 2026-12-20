'use strict';
const $ = (id) => document.getElementById(id);
const msg = (t) => { $('msg').textContent = t; };

// CORS 代理链：纯静态站无法直连抖音，依次尝试公共代理 / proxy chain
const PROXIES = [
  (u) => 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u),
  (u) => 'https://api.codetabs.com/v1/proxy?quest=' + encodeURIComponent(u),
  (u) => 'https://corsproxy.io/?url=' + encodeURIComponent(u),
];
async function fetchViaProxy(url) {
  let lastErr;
  for (const wrap of PROXIES) {
    try {
      const res = await fetch(wrap(url));
      if (res.ok) return await res.text();
      lastErr = new Error('HTTP ' + res.status);
    } catch (e) { lastErr = e; }
  }
  throw lastErr || new Error('代理全部失败');
}
function extractShareUrl(text) {
  const m = text.match(/https?:\/\/[^\s"'<>]+/);
  return m ? m[0].replace(/[，。；、）)]+$/, '') : null;
}
function extractAwemeId(text) {
  const m = text.match(/\/(?:video|share\/video)\/(\d{10,})/) || text.match(/[?&]modal_id=(\d{10,})/);
  return m ? m[1] : null;
}
// 从 SSR 数据里找 play_addr.uri / 标题 / 作者 / 封面
function parseRouterData(html) {
  const uri = html.match(/"play_addr"\s*:\s*\{[^}]*"uri"\s*:\s*"([^"]+)"/);
  const title = html.match(/"desc"\s*:\s*"([^"]{1,200})"/);
  const author = html.match(/"nickname"\s*:\s*"([^"]{1,60})"/);
  const cover = html.match(/"cover"\s*:\s*\{[^}]*"url_list"\s*:\s*\[\s*"([^"]+)"/);
  if (!uri) return null;
  const clean = (s) => s ? s.replace(/\\u002F/g, '/').replace(/\\\//g, '/') : '';
  return { uri: clean(uri[1]), title: clean(title && title[1]), author: clean(author && author[1]), cover: clean(cover && cover[1]) };
}
async function resolveAwemeId(shareUrl) {
  const direct = extractAwemeId(shareUrl);
  if (direct) return direct;
  // 短链：经代理请求后页面里通常含 aweme_id / canonical
  const html = await fetchViaProxy(shareUrl);
  const id = extractAwemeId(html) || (html.match(/"aweme_id"\s*:\s*"?(\d{10,})/) || [])[1];
  if (id) return id;
  const parsed = parseRouterData(html);
  if (parsed) return { parsed };
  throw new Error('没识别出视频 ID，请粘贴完整的分享文案');
}
async function parse() {
  const text = $('input').value.trim();
  if (!text) return msg('先粘贴抖音分享链接');
  $('btn').disabled = true;
  $('result').replaceChildren();
  msg('解析中…');
  try {
    const shareUrl = extractShareUrl(text);
    if (!shareUrl) throw new Error('没找到链接，请粘贴完整分享文案');
    // 主链路：威软服务端解析接口 / primary: WeiRuan server API
    try {
      const api = await fetch('https://weiruan.org/?rest_route=/weiruan-douyin/v1/parse&url=' + encodeURIComponent(shareUrl));
      const data = await api.json();
      if (api.ok && data.uri) { render(data); msg(''); return; }
      throw new Error(data.message || '服务端解析失败');
    } catch (e) { /* fall through to proxy chain */ }
    let info = null;
    const resolved = await resolveAwemeId(shareUrl);
    if (typeof resolved === 'object') info = resolved.parsed;
    else {
      const html = await fetchViaProxy('https://www.iesdouyin.com/share/video/' + resolved + '/');
      info = parseRouterData(html);
    }
    if (!info || !info.uri) throw new Error('解析失败：抖音风控或作品不可见，换个链接试试');
    render(info);
    msg('');
  } catch (e) {
    msg('解析失败：' + e.message + '，稍后重试。');
  } finally { $('btn').disabled = false; }
}
function render(info) {
  const box = $('result');
  const mk = (tag, cls, text) => { const el = document.createElement(tag); if (cls) el.className = cls; if (text) el.textContent = text; return el; };
  if (info.title) box.appendChild(mk('h3', '', info.title));
  box.appendChild(mk('p', 'meta', info.author ? '作者：' + info.author : ''));
  const ratios = [['1080p 高清', '1080p'], ['720p', '720p'], ['540p', '540p']];
  const play = (r) => (info.urls && info.urls[r]) || 'https://aweme.snssdk.com/aweme/v1/play/?video_id=' + encodeURIComponent(info.uri) + '&ratio=' + r + '&line=0';
  const video = document.createElement('video');
  video.controls = true; video.src = play('720p');
  if (info.cover) video.poster = info.cover;
  box.appendChild(video);
  for (const [label, r] of ratios) {
    const a = mk('a', 'dl' + (r === '1080p' ? '' : ' ghost'), '⬇ 下载无水印 ' + label);
    a.href = play(r); a.target = '_blank'; a.rel = 'noopener';
    box.appendChild(a);
  }
  box.appendChild(mk('p', 'meta', '提示：点下载后若浏览器直接播放，长按视频或右键「视频另存为」即可保存。'));
}
$('btn').onclick = parse;
