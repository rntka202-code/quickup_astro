@echo off
chcp 65001 >nul
cd /d "%~dp0"
set "PATH=%LOCALAPPDATA%\Programs\node-v26.14.0-win-x64;%PATH%"
if not exist node_modules call npm install
echo.
echo  미리보기 주소: http://localhost:4321
echo  수정하면 브라우저에 바로 반영됩니다. 끄려면 이 창을 닫으세요.
echo.
start "" http://localhost:4321
call npm run dev
