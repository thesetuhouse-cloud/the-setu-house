@echo off
setlocal
title The Setu House - local website
pushd "%~dp0" || goto failed
where node.exe >nul 2>nul
if errorlevel 1 goto missing
node.exe start.mjs --open
if errorlevel 1 goto failed
popd
exit /b 0

:missing
echo Install Node.js 24 or newer from https://nodejs.org/ and reopen this file.
echo No other software is needed.
pause
exit /b 1

:failed
echo Extract the whole ZIP before running Start-Website.bat.
pause
exit /b 1
