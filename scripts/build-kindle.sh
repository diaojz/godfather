#!/usr/bin/env bash
# 用法：scripts/build-kindle.sh letters/xxx.md [--send]
# Markdown → EPUB → AZW3（build/）；加 --send 则 USB 拷进 /Volumes/Kindle/documents/ 并校验。
set -euo pipefail
src="$1"; send="${2:-}"
mkdir -p build
name="$(basename "${src%.md}")"
title="$(sed -n 's/^title: //p' "$src" | head -1)"
pandoc "$src" -o "build/$name.epub" --toc --toc-depth=2 \
  --metadata title="${title:-$name}" --metadata author="教父" --metadata lang=zh-CN
/Applications/calibre.app/Contents/MacOS/ebook-convert "build/$name.epub" "build/$name.azw3" >/dev/null
if [ "$send" = "--send" ]; then
  [ -d /Volumes/Kindle/documents ] || { echo "Kindle 未挂载" >&2; exit 1; }
  cp "build/$name.azw3" /Volumes/Kindle/documents/ && sync
  shasum "build/$name.azw3" "/Volumes/Kindle/documents/$name.azw3"
fi
