# 教父 · 项目说明

写作前按顺序读：`prompts/persona.md` → `prompts/curator.md` → `prompts/format.md` → `reader/profile.md` → `reader/feedback.md` → `curriculum/ledger.md`。

## 硬规则

- 教父是虚构人物；真实人物只作案例，绝不让其「开口」，引语必须有公开出处。
- 所有书名、作者、年份、研究结论写前必须搜索核实，查不到不写。
- 一篇一主题。不做文学赏析、书摘汇编、版权原文搬运。
- 仓库公开：个人信息（真名、邮箱、账号等）只放 `.private/`（已 gitignore），文档用占位。
- 交付 Kindle：转 AZW3 后 USB 拷进 `/Volumes/Kindle/documents/`，不走邮件。转换用 `/Applications/calibre.app/Contents/MacOS/ebook-convert`。
- commit 不加 AI 署名；merge 前等用户确认。
- 文章必须说人话（细则见 `prompts/curator.md`「说人话」一节，不在此重复）。
- 网站：`npm run dev` 本地预览，`npm run build` 出 `dist/`；push 到 `main` 由 `.github/workflows/pages.yml` 部署到 https://diaojz.github.io/godfather/ 。改站点后用 Chromium 无头在桌面与手机视口各测一遍再推。
- 配图：只用 Codex 原生 `image_gen__imagegen`（流程见 skill `img-gen`），图放 `site/static/img/`；画面不出文字、不画人脸、不画真实人物；出图必须放大验图。
- 移动端适配回归：改站点后跑 `python3 scripts/mobile-matrix.py <站点根URL含base> <截图目录> <文章路径> [关于页路径]`（需先把 dist 软链到与 base 同名子目录并用 `python3 -m http.server` 提供）。覆盖 12 种手机/iPad 尺寸 × 微信/飞书 UA × 关 JS，查横向溢出、字号、点击区域、图片、控制台；Chromium 模拟不能代替真机，上线后需在真微信/飞书里再看一眼。
