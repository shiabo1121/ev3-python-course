#!/bin/sh
set -e

cd "$(dirname "$0")"

if ! command -v pnpm >/dev/null 2>&1; then
  echo "未找到 pnpm，请先安装 pnpm 10。" >&2
  exit 1
fi

exec pnpm start
