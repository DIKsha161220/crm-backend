@echo off
title Push Node.js CRM Backend to GitHub
color 0B
echo ========================================================
echo     Pushing Node.js CRM Backend to GitHub...
echo ========================================================
echo.

cd /d "D:\backendd\crm-backend"
echo [1/3] Adding files (git add .)...
git add .

echo [2/3] Committing changes...
git commit -m "Update Node backend: server.js and customerController.js"

echo [3/3] Pushing to GitHub (origin main)...
git push origin main

echo.
if %ERRORLEVEL% EQU 0 (
    color 0A
    echo ========================================================
    echo   [SUCCESS] Node CRM Backend successfully pushed to GitHub!
    echo ========================================================
) else (
    color 0C
    echo ========================================================
    echo   [ERROR] Push failed. Check your GitHub permissions.
    echo ========================================================
)

echo.
pause
