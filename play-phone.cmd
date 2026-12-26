@echo off
cd /d "%~dp0"
node serve.cjs --lan
if errorlevel 1 pause
