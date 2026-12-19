@echo off
setlocal

echo == Building x64 release ==
call "%~dp0build-zip.bat" Release x64 true
if errorlevel 1 exit /b 1

echo.
echo == Building ARM64 release ==
call "%~dp0build-zip.bat" Release ARM64 true
if errorlevel 1 exit /b 1

echo.
echo Both release zip archives were generated successfully.
endlocal
