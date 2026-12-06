@echo off
rem La fábrica nativa en Windows (sin Docker): instala lo que falte y arranca el panel, o lanza la orden que se le dé.
rem   windows\arrancar.cmd                                el panel, en http://127.0.0.1:8420
rem   windows\arrancar.cmd python fabrica.py estado       cualquier orden de la fábrica, con el mismo entorno
rem   windows\arrancar.cmd bash docker/bajar-sonidos.sh   la biblioteca de sonido, una vez (6,6 GB)
rem Es un envoltorio de arrancar.ps1 que no pide cambiar la política de scripts de PowerShell. Ver windows\LEEME.md.
chcp 65001 >nul
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0arrancar.ps1" %*
exit /b %ERRORLEVEL%
