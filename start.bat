@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0" || exit /b 1

where pnpm >nul 2>nul
if errorlevel 1 (
    echo 未找到 pnpm，请先安装 pnpm 10。 1>&2
    exit /b 1
)

call pnpm start
exit /b %errorlevel%
