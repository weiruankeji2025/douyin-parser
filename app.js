'use strict';
const $ = (id) => document.getElementById(id);
const msg = (t) => { $('msg').textContent = t; };

function extractShareUrl(text) {
  const m = text.match(/https?:\/\/[^\s"'<>]+/);
  return m ? m[0].replace(/[，。；、）)]+$/, '') : null;
}

async function parse() {
  const text = $('input').value.trim();
  if (!text) return msg('先粘贴抖音分享链接');
  const shareUrl = extractShareUrl(text);
  if (!shareUrl) return msg('没找到链接，请粘贴完整分享文案');
  $('btn').disabled = true;
  $('result').replaceChildren();
  msg('解析中…');
  try {
    // 威软服务端解析接口 / WeiRuan server API（公共代理已全部失效，不再兜底干等）
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 25000);
    let api;
    try {
      api = await fetch('https://weiruan.org/?rest_route=/weiruan-douyin/v1/parse&url=' + encodeURIComponent(shareUrl), { signal: ctrl.signal });
    } finally { clearTimeout(timer); }
    const data = await api.json().catch(() => ({}));
    if (!api.ok || (!data.uri && !data.images)) throw new Error(data.message || '服务端解析失败');
    render(data);
    msg('');
  } catch (e) {
    msg(e.name === 'AbortError'
      ? '解析超时，稍后重试。'
      : '解析失败：' + e.message + '，换个链接或稍后重试。');
  } finally { $('btn').disabled = false; }
}

function render(info) {
  const box = $('result');
  const mk = (tag, cls, text) => { const el = document.createElement(tag); if (cls) el.className = cls; if (text) el.textContent = text; return el; };
  if (info.title) box.appendChild(mk('h3', '', info.title));
  if (info.author) box.appendChild(mk('p', 'meta', '作者：' + info.author));
  if (info.type === 'image' && info.images) {
    info.images.forEach((im, i) => {
      const img = document.createElement('img');
      img.src = im.url; img.loading = 'lazy'; img.alt = '图 ' + (i + 1);
      box.appendChild(img);
      const a = mk('a', 'dl' + (i ? ' ghost' : ''), '⬇ 下载第 ' + (i + 1) + ' 张');
      a.href = im.download; a.target = '_blank'; a.rel = 'noopener';
      box.appendChild(a);
    });
    box.appendChild(mk('p', 'meta', '共 ' + info.images.length + ' 张，逐张下载；也可以长按图片保存。'));
    return;
  }
  const ratios = [['1080p 高清', '1080p'], ['720p', '720p'], ['540p', '540p']];
  const play = (r) => (info.urls && info.urls[r]) ||
    'https://aweme.snssdk.com/aweme/v1/play/?video_id=' + encodeURIComponent(info.uri) + '&ratio=' + r + '&line=0';
  const video = document.createElement('video');
  video.controls = true; video.playsInline = true; video.preload = 'none'; video.src = play('720p');
  if (info.cover) video.poster = info.cover;
  box.appendChild(video);
  for (const [label, r] of ratios) {
    const a = mk('a', 'dl' + (r === '1080p' ? '' : ' ghost'), '⬇ 下载无水印 ' + label);
    a.href = play(r); a.target = '_blank'; a.rel = 'noopener';
    box.appendChild(a);
  }
  box.appendChild(mk('p', 'meta', '提示：点下载后若浏览器直接播放，iPhone 点分享按钮「存储到文件」，电脑右键「视频另存为」即可保存。'));
}
$('btn').onclick = parse;
