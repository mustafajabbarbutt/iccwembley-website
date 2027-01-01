@echo off
rem ICC Wembley TV display. Run this once on each TV.
rem It makes the display open full screen whenever Windows starts, and stops the screen going to sleep.
setlocal
set "DIR=%LOCALAPPDATA%\ICC-TV"
set "SCREEN=hall"
echo Which TV is this?
echo   1 = Prayer hall
echo   2 = Courtyard, timetable and posters, no adhkar
choice /c 12 /n /m "Press 1 or 2: "
if errorlevel 2 set "SCREEN=courtyard"
if not exist "%DIR%" mkdir "%DIR%"
copy /y "%~dp0Start-ICC-TV.bat" "%DIR%\Start-ICC-TV.bat" >nul
if errorlevel 1 (
  echo Start-ICC-TV.bat must be in the same folder as this file.
  pause
  exit /b 1
)
>"%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\ICC-TV.bat" echo @call "%%LOCALAPPDATA%%\ICC-TV\Start-ICC-TV.bat" %SCREEN%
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
call "%DIR%\Start-ICC-TV.bat" %SCREEN%
