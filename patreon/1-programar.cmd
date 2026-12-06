@echo off
cd /d "%~dp0"
if "%~1"=="" (python -m lib.programar --max 40) else (python -m lib.programar %*)
pause
