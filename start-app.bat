@echo off
title Budget Tracker
cd /d "d:\Claude Project\Budget tracker"

rem Check if the dev server is already running on port 5173
netstat -aon 2>nul | findstr ":5173" | findstr "LISTENING" >nul 2>nul
if not errorlevel 1 goto open_browser

echo Starting Budget Tracker server...
start "Budget Tracker Server" /min cmd /k "npm run dev"
timeout /t 4 /nobreak >nul

:open_browser
start "" "http://localhost:5173"
exit
