@echo off
title Template Tools Vite Dev Server (Port 5175)
cd /d "D:\shared\template-tools"
set "PATH=C:\Users\mqad2\AppData\Local\nodejs;%PATH%"

echo [%DATE% %TIME%] Checking and syncing latest default engine from server...
call node scripts/sync-latest-engine.mjs

:watchdog
call pnpm --filter web dev --port 5175
set EXIT_CODE=%ERRORLEVEL%
echo [%DATE% %TIME%] Template Tools stopped with code %EXIT_CODE%. Restarting in 2 seconds...
timeout /t 2 /nobreak >nul
goto watchdog
