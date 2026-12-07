@echo off
rem Arranca la fabrica en Docker Desktop (Windows), con la NVIDIA si Docker puede pasarla. En Linux, docker/arrancar.sh.
rem
rem   docker\arrancar.cmd              construye la imagen si hace falta, mira la tarjeta y arranca el panel
rem   docker\arrancar.cmd --build      reconstruye la imagen antes
rem   docker\arrancar.cmd --sin-gpu    sin tarjeta aunque la haya (el render, en vast.ai)
rem
rem Hace falta Docker Desktop con WSL 2 y, para la tarjeta, el driver de NVIDIA de Windows (nada mas: Docker Desktop la
rem pasa solo). La prueba es la de verdad: un contenedor con --gpus all que contesta a nvidia-smi. Lo decidido queda en
rem .env (COMPOSE_FILE), asi que despues "docker compose logs/exec/stop/up" usan lo mismo.
setlocal EnableExtensions EnableDelayedExpansion
cd /d "%~dp0.."
set "IMAGEN=fabrica-de-youtube:local"

where docker >nul 2>&1 || (echo [arrancar] no encuentro docker: instala Docker Desktop & exit /b 1)
docker info >nul 2>&1 || (echo [arrancar] Docker no contesta: abre Docker Desktop y espera a que arranque & exit /b 1)

rem Si el panel ya esta en marcha se REINICIA (para que cargue el codigo nuevo), salvo con videos produciendose: los
rem cortaria. --forzar reinicia igual.
set "FORZAR=0"
for %%A in (%*) do if /i "%%~A"=="--forzar" set "FORZAR=1"
set "VIVOS=0"
for /f "usebackq delims=" %%N in (`docker exec fabrica-de-youtube sh -c "ps -eo args | grep -c '[f]abrica.py producir'" 2^>nul`) do set "VIVOS=%%N"
if not "%VIVOS%"=="0" if "%FORZAR%"=="0" (
  echo [arrancar] hay %VIVOS% video^(s^) en marcha: reiniciar los cortaria. Espera a que acaben, o usa --forzar.
  exit /b 1
)

rem .env: cambia solo las lineas de este script y deja las demas (PUERTO, MANOS_LOCAL_WORKERS...)
call :pon COMPOSE_PATH_SEPARATOR ";"
call :pon COMPOSE_FILE "docker-compose.yml"

set "CONSTRUIR=0"
if /i "%~1"=="--build" set "CONSTRUIR=1"
docker image inspect %IMAGEN% >nul 2>&1 || set "CONSTRUIR=1"
if "%CONSTRUIR%"=="1" (
  echo [arrancar] construyendo la imagen ^(la primera vez, unos minutos^)...
  docker compose build || exit /b 1
)

set "TARJETA="
if /i not "%~1"=="--sin-gpu" (
  for /f "usebackq delims=" %%L in (`docker run --rm --gpus all --entrypoint nvidia-smi %IMAGEN% --query-gpu^=name^,memory.total --format^=csv^,noheader 2^>nul`) do (
    if not defined TARJETA set "TARJETA=%%L"
  )
)

if defined TARJETA (
  call :pon COMPOSE_FILE "docker-compose.yml;docker-compose.gpu.yml"
  echo [arrancar] NVIDIA: !TARJETA! -^> el render va en la tarjeta
) else (
  echo [arrancar] sin NVIDIA a la vista de Docker -^> fotos con el procesador y el render en vast.ai
)

docker compose up -d --force-recreate || exit /b 1
set "PUERTO=8420"
if exist .env for /f "usebackq tokens=1,* delims==" %%A in (".env") do if /i "%%A"=="PUERTO" set "PUERTO=%%B"
echo [arrancar] panel: http://127.0.0.1:%PUERTO%
echo [arrancar] lo que dice: docker compose logs -f fabrica
exit /b 0

:pon
rem :pon CLAVE "valor"  -> deja en .env una sola linea CLAVE=valor
if not exist .env type nul > .env
findstr /v /b /c:"%~1=" .env > .env.tmp
>> .env.tmp echo %~1=%~2
move /y .env.tmp .env >nul
exit /b 0
