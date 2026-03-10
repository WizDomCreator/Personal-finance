@echo off

:: ─────────────────────────────────────────────────────────────────────────────
:: Set the full path to node.exe on your thumb drive.
:: Change the drive letter (E:) if yours is different.
:: ─────────────────────────────────────────────────────────────────────────────
SET NODE_EXE=D:\Node\node-v24.14.0-win-x64\node.exe

:: ─────────────────────────────────────────────────────────────────────────────
:: Start the server
:: ─────────────────────────────────────────────────────────────────────────────
cd /d "%~dp0"
"%NODE_EXE%" server.js
pause
