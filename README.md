# 教父

> 一个见过世面的长者，每周围绕一个大主题，和一个写了十几年代码的人长谈一次。

「教父」在中文里本是人生的引路人，和黑帮无关。

和《爸爸的信》分工不同：爸爸每天一封，管日常校准；教父不定期出长谈，管**经得起时间检验的智慧**——跨领域、全球视角、落到中国国情。

## 怎么读

- 网页：https://diaojz.github.io/godfather/
- 认识教父：https://diaojz.github.io/godfather/about/
- RSS：https://diaojz.github.io/godfather/feed.xml
- Kindle：`scripts/build-kindle.sh` 转 AZW3 后 USB 拷入

## 它是什么

- 每期**一个主题、一个核心问题**，6000–10000 字（加刊 4000–6000 字），一小时左右读完。
- 先在所有领域广搜，再收敛到 3–5 个经典作论据；讲逻辑，不搬原文，不做书摘。
- 每个经典回答一个问题：**它推翻了我原来哪个默认假设**。
- AI 领域真实人物（黄仁勋、马斯克、奥特曼、雷军、梁文锋、杨植麟等）只作案例，引语只用公开出处。
- 教父是虚构人物，往事是编的，引用的研究和书都是真的。

## 闭环

| 文件 | 作用 |
|---|---|
| `prompts/persona.md` `curriculum/memories.md` | 人设与往事，前后一致 |
| `reader/profile.md` | 读者画像，随反馈更新 |
| `curriculum/ledger.md` | 已讲清单 |
| `reader/feedback.md` | 反馈，下一篇开头会读 |
| `reader/assumptions.md` | 被推翻的假设，月度回看 |

反馈来源：每期末尾三个问题、Kindle 高亮、Issue 回信。

## 交付

文章 Markdown → EPUB → AZW3 → USB 拷进 Kindle `documents/`：

```
scripts/build-kindle.sh letters/2026-11-27-experience-trap.md --send
```

依赖 `pandoc` 与 Calibre 的 `ebook-convert`。邮件推送在国区账号上已失效，所以只走 USB。

## 许可

文章 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)；代码 MIT。

## 已发布

| 期 | 日期 | 主题 | 标题 |
|---|---|---|---|
| 1 | 2026-11-27 | 失败 | [聪明人是怎么死在自己的经验里的](letters/2026-11-27-experience-trap.md) |
| 2 | 2026-12-01 | 规模 | [变大以后，就不是原来那件事了](letters/2026-12-01-bigger-is-different.md) |

## 想回信？

读完直接 [开一个 Issue](https://github.com/diaojz/godfather/issues/new?labels=reply)，说说哪里不同意、哪里没读懂、想听什么主题。教父下一篇开头会读，不只是作者的，你的也算。整套提示词都在 `prompts/`，你也可以 fork 一份给自己用。

## 状态

网页版已上线（[diaojz.github.io/godfather](https://diaojz.github.io/godfather/)），定时任务尚未建。页面配图为 AI 生成的油画风插图，不含真实人物。

## 本地预览

使用 Node.js 24，在仓库根目录运行：

```sh
npm ci
npm run dev
```

打开终端显示的本地地址。运行 `npm run build` 生成 `dist/`，发布路径为 `/godfather/`。
