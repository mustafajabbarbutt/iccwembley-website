@echo off
rem Opens the ICC Wembley TV display full screen, in Chrome if it is installed, otherwise in Edge.
rem "Start-ICC-TV.bat courtyard" opens the courtyard version, with the timetable and posters but no adhkar.
setlocal
set "PAGE=https://www.iccwembley.co.uk/tv/"
if /i "%~1"=="courtyard" set "PAGE=%PAGE%?courtyard"
set "OPTIONS=--no-first-run --no-default-browser-check --hide-crash-restore-bubble --disable-features=Translate"
set "PROFILE=%LOCALAPPDATA%\ICC-TV\profile"
for %%B in ("%ProgramFiles%\Google\Chrome\Application\chrome.exe" "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" "%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe") do (
  if exist "%%~B" (
    start "" "%%~B" --kiosk "%PAGE%" --user-data-dir="%PROFILE%" %OPTIONS%
    exit /b
  )
)
rem Edge's own kiosk mode forgets everything on restart, so the display could not start without internet.
rem A full-screen app window keeps its saved copy.
start "" msedge --app="%PAGE%" --start-fullscreen --user-data-dir="%PROFILE%-edge" %OPTIONS%
