
@echo off
title RentEase Launcher

cd /d "%~dp0"

echo Searching for RentEase project...

if exist "package.json" goto start

for /d %%D in (*) do (
    if exist "%%D\package.json" (
        cd /d "%%D"
        goto start
    )
)

echo.
echo ERROR: package.json not found!
echo Please check your project folder.
pause
exit /b

:start
echo.
echo Project found!
echo Installing dependencies if required...

if not exist "node_modules" (
    call npm install
    if errorlevel 1 (
        echo Installation failed.
        pause
        exit /b 1
    )
)

echo.
echo Starting RentEase...
call npm run dev

pause
