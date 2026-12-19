@echo off
title InnoWalls 2.0 Launcher
echo Starting InnoWalls 2.0 local server on http://localhost:8080 ...
start "" "http://localhost:8080"
python -m http.server 8080
if errorlevel 1 (
  echo Python not found. Opening InnoWalls-Offline.html directly...
  start "" "InnoWalls-Offline.html"
)
