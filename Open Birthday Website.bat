@echo off
title Trupti's Birthday Website
cd /d "%~dp0"

echo.
echo   Preparing the magic... please wait a few seconds.
echo.

if not exist node_modules (
  echo   First time setup - installing, this happens only once...
  call npm install --no-fund --no-audit
)

call npm run build >nul 2>&1

echo.
echo   The website is opening in your browser.
echo   Keep this window open while you watch it.
echo   Close this window when you are done.
echo.

call npm run preview -- --open
