@echo off
rem ICC Wembley TV display. Run this once on each TV.
rem It makes the display open full screen whenever Windows starts, and stops the screen going to sleep.
setlocal
set "DIR=%LOCALAPPDATA%\ICC-TV"
if not exist "%DIR%" mkdir "%DIR%"
copy /y "%~dp0Start-ICC-TV.bat" "%DIR%\Start-ICC-TV.bat" >nul
if errorlevel 1 (
  echo Start-ICC-TV.bat must be in the same folder as this file.
  pause
  exit /b 1
)
copy /y "%DIR%\Start-ICC-TV.bat" "%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\ICC-TV.bat" >nul
if errorlevel 1 (
  echo Could not add the display to Windows start-up.
  pause
  exit /b 1
)
powercfg /change monitor-timeout-ac 0
powercfg /change standby-timeout-ac 0
echo.
echo Done. The display will now open by itself every time this TV starts.
echo To close it, press Alt and F4 together.
pause
call "%DIR%\Start-ICC-TV.bat"
