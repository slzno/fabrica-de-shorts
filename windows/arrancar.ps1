# La fábrica nativa en Windows, sin Docker: el render y las fotos en la tarjeta del propio PC (Chrome con DirectX 11 por
# ANGLE, que HyperFrames elige solo en Windows con --browser-gpu), sea NVIDIA, AMD (también una Radeon integrada) o Intel.
# Docker Desktop solo pasa al contenedor las NVIDIA; con otra tarjeta, ahí todo iría por el procesador.
#
#   windows\arrancar.cmd                                 instala lo que falte (la primera vez) y arranca el panel (http://127.0.0.1:8420)
#   windows\arrancar.cmd python fabrica.py estado        cualquier orden de la fábrica, con el mismo entorno
#   windows\arrancar.cmd bash docker/bajar-sonidos.sh    la biblioteca de sonido, una vez (6,6 GB)
#   windows\arrancar.cmd instalar-inicio                 que el panel arranque solo (oculto) al entrar en Windows
#   windows\arrancar.cmd quitar-inicio                   que deje de arrancar solo
#   windows\arrancar.cmd parar                           para el panel que corre oculto
#   windows\arrancar.cmd estado                          si está corriendo, y dónde está su registro
#
# No toca nada de docker/ ni de mac/: pone con winget lo que falte (Python 3.12, Node, Git, ffmpeg y Chrome), un entorno de
# Python propio (.venv-win\, con `python` dentro, como piden las órdenes de la fábrica) y el CLI de Claude. Ver windows/LEEME.md.
param([Parameter(ValueFromRemainingArguments = $true)] [string[]] $Orden)
$ErrorActionPreference = "Stop"
$Raiz = Split-Path -Parent $PSScriptRoot
Set-Location $Raiz
$Oculto = ($Orden -and $Orden[0] -eq "oculto")          # lanzado por la tarea programada: lo que diga, al registro
$RegistroDi = Join-Path $Raiz "panel\datos\panel-windows.log"
function Di([string] $t) {
  if ($Oculto) {
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $RegistroDi) | Out-Null
    "[windows] $(Get-Date -Format 'HH:mm:ss') $t" | Out-File -Append -Encoding utf8 $RegistroDi
  } else { Write-Host "[windows] $t" }
}
function Falla([string] $t) { if ($Oculto) { Di "X $t" } else { Write-Host "[windows] X $t" -ForegroundColor Red }; exit 1 }
function RecargaPath {
  # lo que winget acaba de instalar no está en el PATH de esta ventana: se vuelve a leer del registro
  $env:Path = [Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [Environment]::GetEnvironmentVariable("Path", "User")
}
function Instala([string] $Id, [string] $Que) {
  if (-not (Get-Command winget -ErrorAction SilentlyContinue)) { Falla "falta winget (el «Instalador de aplicaciones» de la Microsoft Store) para instalar $Que" }
  Di "instalando $Que con winget..."
  winget install --id $Id -e --silent --accept-package-agreements --accept-source-agreements | Out-Null
  RecargaPath
}

# --- lo que hace falta ---
# Python 3.12 (el lanzador `py` lo encuentra aunque no esté en el PATH)
$Py = $null
foreach ($v in "3.13", "3.12", "3.11") {
  try { $p = (& py "-$v" -c "import sys; print(sys.executable)" 2>$null); if ($LASTEXITCODE -eq 0 -and $p) { $Py = $p.Trim(); break } } catch {}
}
if (-not $Py) {
  Instala "Python.Python.3.12" "Python 3.12"
  try { $Py = (& py -3.12 -c "import sys; print(sys.executable)").Trim() } catch { Falla "no encuentro Python 3.12 después de instalarlo: cierra esta ventana y vuelve a lanzarlo" }
}
$Venv = Join-Path $Raiz ".venv-win"
if (-not (Test-Path (Join-Path $Venv "Scripts\python.exe"))) {
  Di "creando el entorno de Python en .venv-win\ ..."
  & $Py -m venv $Venv
  & (Join-Path $Venv "Scripts\python.exe") -m pip install -q --upgrade pip numpy
}

# Git for Windows: su bash corre la receta del render (y el CLI de Claude lo necesita para sus órdenes)
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { Instala "Git.Git" "Git" }
$Bash = $null
$git = (Get-Command git -ErrorAction SilentlyContinue).Source
$cands = @()
if ($git) { $cands += (Join-Path (Split-Path -Parent (Split-Path -Parent $git)) "bin\bash.exe") }
$cands += "$env:ProgramFiles\Git\bin\bash.exe", "${env:ProgramFiles(x86)}\Git\bin\bash.exe", "$env:LOCALAPPDATA\Programs\Git\bin\bash.exe"
foreach ($c in $cands) { if ($c -and (Test-Path $c)) { $Bash = (Resolve-Path $c).Path; break } }
if (-not $Bash) { Falla "no encuentro el bash de Git (Git\bin\bash.exe)" }

# ffmpeg (la voz, la mezcla, el máster, las hojas)
if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) { Instala "Gyan.FFmpeg" "ffmpeg" }
if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) { Falla "no encuentro ffmpeg después de instalarlo: cierra esta ventana y vuelve a lanzarlo" }

# Node 24 o más nuevo (HyperFrames y el CLI de Claude)
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { Instala "OpenJS.NodeJS.LTS" "Node" }
$nodeMayor = [int]((& node -p "process.versions.node.split('.')[0]").Trim())
if ($nodeMayor -lt 24) { Falla "hace falta Node 24 o más nuevo (hay $(node -v)): winget upgrade OpenJS.NodeJS.LTS" }

# Google Chrome (de reserva: HyperFrames baja el suyo, y si no puede, usa este)
$Chrome = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe",
            "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $Chrome) {
  Instala "Google.Chrome" "Google Chrome"
  $Chrome = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe") |
            Where-Object { Test-Path $_ } | Select-Object -First 1
}

# El CLI de Claude (el director de cada vídeo)
if (-not (Get-Command claude -ErrorAction SilentlyContinue)) {
  Di "instalando el CLI de Claude..."
  npm install -g --no-fund --no-audit "@anthropic-ai/claude-code" | Out-Null
  RecargaPath
}

# A partir de aquí, lo que los programas escriben en su salida de errores no para el script: PowerShell 5 lo convierte en
# error al redirigirlo (2>$null) y, con «Stop», cortaba el arranque por un aviso de Chrome sin importancia (06-12-2026:
# «external_registry_loader_win.cc: Missing value path for key ...\Extensions\...»)
$ErrorActionPreference = "Continue"

# --- el entorno de la fábrica en este PC ---
# fabrica.py lanzar pasa a cada producción las variables MANOS_*, PRODUCER_*, FABRICA_*, NOCTURNO_* y FABRICA_PATH_EXTRA:
# en Windows nace por WMI, fuera de esta ventana, y no heredaría nada de lo que se pone aquí
$Scripts = Join-Path $Venv "Scripts"
$env:Path = "$Scripts;$env:Path"
$env:FABRICA_PATH_EXTRA = $Scripts
$env:PYTHONUTF8 = "1"
$env:MANOS_LOCAL = "1"                                    # el render aquí, con la tarjeta de este PC: sin vast.ai
if (-not $env:MANOS_LOCAL_WORKERS) { $env:MANOS_LOCAL_WORKERS = "2" }   # Chrome a la vez; una gráfica integrada no da para más
$env:PRODUCER_BROWSER_GPU_MODE = "hardware"               # HyperFrames (check, fotos y render) con DirectX, no SwiftShader
$env:FABRICA_BASH = $Bash
$env:CLAUDE_CODE_GIT_BASH_PATH = $Bash
$env:NOCTURNO_HOST = "127.0.0.1"
if (-not $env:NOCTURNO_PUERTO) { $env:NOCTURNO_PUERTO = "8420" }

# --- el arranque automático: una tarea programada de este usuario, al iniciar sesión, sin ventana ---
$Tarea = "Fabrica de YouTube"
$Registro = Join-Path $Raiz "panel\datos\panel-windows.log"
function PanelPid {
  $c = Get-NetTCPConnection -LocalPort ([int]$env:NOCTURNO_PUERTO) -State Listen -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($c) { return $c.OwningProcess }
  return $null
}
$que = if ($Orden -and $Orden.Count -gt 0) { $Orden[0] } else { "" }
switch ($que) {
  "instalar-inicio" {
    # windows\arrancar.cmd instalar-inicio                al iniciar sesión (sin pedir nada)
    # windows\arrancar.cmd instalar-inicio --al-encender  al encender el PC, aunque nadie inicie sesión (pide permisos de
    #                                                     administrador y tu contraseña de Windows, que guarda Windows en
    #                                                     la tarea: este script no la guarda ni la escribe en ningún sitio)
    $alEncender = $Orden -contains "--al-encender"
    if ($alEncender) {
      $admin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole(
        [Security.Principal.WindowsBuiltInRole]::Administrator)
      if (-not $admin) {
        Di "hacen falta permisos de administrador: Windows te los pedirá en una ventana nueva"
        Start-Process powershell.exe -Verb RunAs -Wait -ArgumentList "-NoProfile -ExecutionPolicy Bypass -File `"$PSCommandPath`" instalar-inicio --al-encender"
        exit 0
      }
    }
    $ps = Join-Path $PSScriptRoot "arrancar.ps1"
    $accion = New-ScheduledTaskAction -Execute "powershell.exe" -WorkingDirectory $Raiz `
      -Argument "-NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File `"$ps`" oculto"
    $usuario = "$env:USERDOMAIN\$env:USERNAME"
    # sin límite de tiempo, también con batería (es un portátil), sin dormir el equipo mientras corre, y si se cae, que
    # vuelva al minuto, sin límite de veces (999, lo máximo que admite Windows). Una sola instancia: si ya corre, la nueva
    # no se lanza.
    $ajustes = New-ScheduledTaskSettingsSet -ExecutionTimeLimit ([TimeSpan]::Zero) -AllowStartIfOnBatteries `
      -DontStopIfGoingOnBatteries -RestartCount 999 -RestartInterval (New-TimeSpan -Minutes 1) -StartWhenAvailable `
      -MultipleInstances IgnoreNew
    if ($alEncender) {
      $cuando = @((New-ScheduledTaskTrigger -AtStartup), (New-ScheduledTaskTrigger -AtLogOn -User $usuario))
      $cred = Get-Credential -UserName $usuario -Message "Tu contraseña de Windows, para que la fábrica arranque al encender el PC aunque no inicies sesión (la guarda Windows en la tarea programada)"
      if (-not $cred) { Falla "sin contraseña no se puede arrancar sin iniciar sesión" }
      Register-ScheduledTask -TaskName $Tarea -Action $accion -Trigger $cuando -Settings $ajustes -User $usuario `
        -Password $cred.GetNetworkCredential().Password -RunLevel Limited `
        -Description "El panel de la fábrica de shorts (windows\arrancar.ps1), oculto, al encender el PC" -Force | Out-Null
      $cred = $null
      Di "listo: el panel arrancará solo al encender el PC, aunque nadie inicie sesión, y se levanta solo si se cae"
    } else {
      $cuando = New-ScheduledTaskTrigger -AtLogOn -User $usuario
      $quien = New-ScheduledTaskPrincipal -UserId $usuario -LogonType Interactive -RunLevel Limited
      Register-ScheduledTask -TaskName $Tarea -Action $accion -Trigger $cuando -Settings $ajustes -Principal $quien `
        -Description "El panel de la fábrica de shorts (windows\arrancar.ps1), oculto, al iniciar sesión" -Force | Out-Null
      Di "listo: el panel arrancará solo (sin ventana) cada vez que entres en Windows, y se levanta solo si se cae"
      Di "(para que arranque al encender el PC sin iniciar sesión: windows\arrancar.cmd instalar-inicio --al-encender)"
    }
    if (-not (PanelPid)) { Start-ScheduledTask -TaskName $Tarea; Di "y lo arranco ya: http://127.0.0.1:$env:NOCTURNO_PUERTO (en unos segundos)" }
    Di "su registro: $Registro"
    exit 0
  }
  "quitar-inicio" {
    Unregister-ScheduledTask -TaskName $Tarea -Confirm:$false -ErrorAction SilentlyContinue
    Di "ya no arranca solo (el que esté corriendo sigue: windows\arrancar.cmd parar)"
    exit 0
  }
  "parar" {
    Stop-ScheduledTask -TaskName $Tarea -ErrorAction SilentlyContinue
    $p = PanelPid
    if ($p) { Stop-Process -Id $p -Force; Di "panel parado (los vídeos en marcha siguen: cada uno corre suelto)" }
    else { Di "no había ningún panel corriendo" }
    exit 0
  }
  "estado" {
    $p = PanelPid
    $t = Get-ScheduledTask -TaskName $Tarea -ErrorAction SilentlyContinue
    Di ("panel: " + $(if ($p) { "corriendo (proceso $p) en http://127.0.0.1:$env:NOCTURNO_PUERTO" } else { "parado" }))
    Di ("arranque automático: " + $(if ($t) { "sí (tarea «$Tarea»)" } else { "no (windows\arrancar.cmd instalar-inicio)" }))
    if (Test-Path $Registro) { Di "lo último del registro ($Registro):"; Get-Content $Registro -Tail 8 }
    exit 0
  }
}

if ($que -and $que -ne "oculto") {
  $exe = $Orden[0]
  $resto = @($Orden | Select-Object -Skip 1)
  if ($exe -eq "bash") { $exe = $Bash }                   # el de Git, no el de WSL (C:\Windows\System32\bash.exe)
  & $exe @resto
  exit $LASTEXITCODE
}

# --- qué hay ---
$cpu = (Get-CimInstance Win32_Processor | Select-Object -First 1).Name.Trim()
$gb = [math]::Round((Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory / 1GB)
$hilos = [Environment]::ProcessorCount
Di "$cpu · $hilos hilos · $gb GB · render: en este PC (DirectX), sin vast.ai"
# Lo que importa: qué tarjeta ve el WebGL de Chrome con las opciones de HyperFrames en modo «hardware» en Windows
if ($Chrome) {
  $pag = 'data:text/html,<pre id=o></pre><script>var g=document.createElement("canvas").getContext("webgl2"),e=g&&g.getExtension("WEBGL_debug_renderer_info");document.getElementById("o").textContent="GL="+(e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):"ninguno")</script>'
  $sal = & $Chrome --headless=new --use-gl=angle --use-angle=d3d11 --enable-gpu-rasterization --ignore-gpu-blocklist `
           --disable-software-rasterizer --virtual-time-budget=2000 --dump-dom $pag 2>$null | Out-String
  if ($sal -match "GL=([^<]*)") {
    $gl = $Matches[1]
    if ($gl -match "SwiftShader|llvmpipe|Basic Render|ninguno") { Di "! Chrome NO llega a la tarjeta ($gl): fotos y render irán por software" }
    else { Di "Chrome pinta en la tarjeta: $gl" }
  } else { Di "! no pude preguntar a Chrome por la tarjeta" }
}
if (Test-Path (Join-Path $Raiz "sonidos\sonido.db")) { Di "biblioteca de sonido: lista" }
else { Di "! no hay biblioteca de sonido: windows\arrancar.cmd bash docker/bajar-sonidos.sh" }
Di "claude: $((& claude --version 2>$null) | Select-Object -First 1)"

# Dos paneles sobre la misma carpeta se pisarían los vídeos y los datos
if (Get-NetTCPConnection -LocalPort ([int]$env:NOCTURNO_PUERTO) -State Listen -ErrorAction SilentlyContinue) {
  Falla "el puerto $env:NOCTURNO_PUERTO ya está ocupado (¿otro panel, o el de Docker? páralo con: docker compose stop)"
}

# que Windows no se duerma mientras el panel corre (un vídeo tarda media hora o más)
Add-Type -Namespace Fabrica -Name Energia -MemberDefinition '[DllImport("kernel32.dll")] public static extern uint SetThreadExecutionState(uint f);'
[Fabrica.Energia]::SetThreadExecutionState([uint32]"0x80000001") | Out-Null   # ES_CONTINUOUS | ES_SYSTEM_REQUIRED

if ($que -eq "oculto") {
  # lanzado por la tarea programada: sin ventana, todo al registro
  New-Item -ItemType Directory -Force -Path (Split-Path -Parent $Registro) | Out-Null
  "[windows] $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') arranca el panel (tarea «$Tarea»)" | Out-File -Append -Encoding utf8 $Registro
  $env:PYTHONUNBUFFERED = "1"                             # que el registro se escriba al momento
  & (Join-Path $Scripts "python.exe") panel\servidor.py 2>&1 | ForEach-Object { "$_" } | Out-File -Append -Encoding utf8 $Registro
  exit $LASTEXITCODE
}
Di "panel: http://127.0.0.1:$env:NOCTURNO_PUERTO  (Ctrl+C para pararlo; el PC no se duerme mientras corre)"
& (Join-Path $Scripts "python.exe") panel\servidor.py
