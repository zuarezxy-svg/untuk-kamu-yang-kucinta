@echo off
setlocal
cd /d "%~dp0"

where python >nul 2>nul
if not errorlevel 1 goto use_python
where py >nul 2>nul
if not errorlevel 1 goto use_py

echo Python was not found. Open index.html with VS Code Live Server instead.
pause
exit /b 1

:use_python
start "" /b python -m http.server 8765 --bind 127.0.0.1
goto open_site

:use_py
start "" /b py -m http.server 8765 --bind 127.0.0.1

:open_site
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:8765/index.html"
echo The site is running at http://127.0.0.1:8765/
echo Press Ctrl+C to stop the local server.
pause >nul
