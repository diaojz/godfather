import { mkdir, rm, writeFile, copyFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';
import { loadLetters } from './letters.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const dist = join(root, 'dist');
const base = process.env.BASE ?? '/godfather/';
const live = 'https://diaojz.github.io/godfather/';
const reply = '<a class="button" href="https://github.com/diaojz/godfather/issues/new?labels=reply">回信</a>';
const font = 'https://cdn.jsdelivr.net/npm/lxgw-wenkai-screen-webfont@1.7.0/lxgwwenkaiscreenr.css';
const esc = value => String(value).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[c]);
const path = letter => encodeURIComponent(letter.slug) + '/';
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai' }).format(new Date());
const letters = (await loadLetters(root)).filter(letter => letter.date <= today);
marked.use({ renderer: { html({ text }) { return esc(text); } } });

function page(title, content, reading = false) {
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} · 教父</title>
<link rel="icon" href="${base}envelope.svg"><link rel="stylesheet" href="${font}">
<link rel="stylesheet" href="${base}style.css"><link rel="alternate" type="application/rss+xml" title="教父" href="${base}feed.xml"></head>
<body>${reading ? '<div class="reading-progress" aria-hidden="true"></div>' : ''}<div class="frame">
<header class="masthead"><a class="brand" href="${base}"><img src="${base}envelope.svg" alt="">教父</a>
<nav aria-label="站点"><a href="${base}">长谈</a><a href="${base}about/">关于教父</a><a href="${base}feed.xml">RSS</a></nav></header>
<main>${content}</main><footer>${reply}<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans">CC BY-NC-SA 4.0</a></footer></div></body></html>`;
}
function details(letter) {
  return `<p class="details"><span class="tag">${esc(letter.theme)}</span> · ${esc(letter.kind)}${letter.series ? ' · ' + esc(letter.series) : ''} · <time datetime="${letter.date}">${letter.date}</time></p>`;
}
function home() {
  const themes = [...new Set(letters.map(letter => letter.theme))];
  const filters = ['', ...themes].map(theme => `<button type="button" data-filter="${esc(theme)}" aria-pressed="${!theme}">${esc(theme || '全部')}</button>`).join('');
  const months = Map.groupBy(letters, letter => letter.date.slice(0, 7));
  return page('长谈', `<h1>教父长谈</h1><p class="intro">每期一个问题，和老林聊一场。</p>
<div id="theme" aria-label="按主题筛选" hidden>${filters}</div>
${[...months].map(([month, group]) => `<section class="month"><h2>${month.slice(0,4)} 年 ${Number(month.slice(5))} 月</h2>
<ul>${group.map(letter => `<li data-theme="${esc(letter.theme)}">${details(letter)}<h3><a href="${base}${path(letter)}">${esc(letter.title)}</a></h3></li>`).join('')}</ul></section>`).join('') || '<p>第一封信还在路上。</p>'}
<script defer src="${base}archive.js"></script>`);
}
function adjacent(label, letter) {
  return letter ? `<a href="${base}${path(letter)}">${label} · ${esc(letter.title)}</a>` : '';
}
function article(letter, index) {
  const tokens = marked.lexer(letter.body.trim());
  if (tokens[0]?.type === 'heading' && tokens[0].depth === 1 && tokens[0].text === letter.title) tokens.shift();
  const html = marked.parser(tokens);
  return { html, page: page(letter.title, `<article class="letter-paper">${details(letter)}<h1>${esc(letter.title)}</h1>
${html}</article><nav class="neighbors" aria-label="前后篇">${adjacent('上一篇', letters[index+1])}${adjacent('下一篇', letters[index-1])}</nav>
<script defer src="${base}reading.js"></script>`, true) };
}
const about = `<article class="letter-paper"><h1>关于教父</h1>
<p class="intro">圈里人叫他「教父」，他更愿意让人叫他老林。</p>
<p>老林 1968 年生在北京，父母是国营厂的工程师。1990 年，他离开北京去读电子工程，后来在硅谷做图形芯片架构。2002 年回国，他转做移动互联网。十年后押错了一代技术，公司倒了，债还了三年。</p>
<p>2015 年起，他开始做早期投资。聊起投过的 AI 公司，亏钱的几家他记得尤其清楚。如今他半退休，住北京，每年到深圳和湾区各待一阵。早上打太极，下午读东西，晚上写信。</p>
<h2>他怎么说话</h2><p>老林说话慢，常从一件具体的事讲起。他爱琢磨一个判断当年怎么做出来，又是从什么时候开始失灵的。遇到有争议的地方，他会明说，也愿意听读者讲自己见到的反例。</p>
<p>人物虚构、往事是编的、引用的研究是真的。每篇信末都有出处，方便你自己查。</p></article>`;
async function write(file, content) {
  const target = join(dist, file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, content);
}
await rm(dist, { recursive: true, force: true });
await write('index.html', home());
await write('about/index.html', page('关于教父', about));
await write('404.html', page('页面未找到', `<h1>页面未找到</h1><a href="${base}">返回首页</a>`));
for (const file of ['style.css', 'archive.js', 'reading.js']) await copyFile(join(here, file), join(dist, file));
await copyFile(join(here, 'static/envelope.svg'), join(dist, 'envelope.svg'));
const items = [];
for (const [index, letter] of letters.entries()) {
  const post = article(letter, index);
  await write(join(letter.slug, 'index.html'), post.page);
  const url = esc(live + path(letter));
  const date = new Date(letter.date + 'T00:00:00+08:00').toUTCString();
  items.push(`<item><title>${esc(letter.title)}</title><link>${url}</link><guid>${url}</guid><category>${esc(letter.theme)}</category><pubDate>${date}</pubDate><description>${esc(post.html)}</description></item>`);
}
await write('feed.xml', `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>教父</title><link>${live}</link><description>老林的长谈</description><language>zh-CN</language>${items.join('\n')}</channel></rss>`);
console.log(`已生成首页、关于页、404、RSS 和 ${letters.length} 篇文章（北京时间 ${today}）。`);
