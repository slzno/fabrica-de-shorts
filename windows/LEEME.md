# La fábrica nativa en Windows

Para correr la fábrica en un PC con Windows **sin Docker**, con el render y las fotos en la tarjeta gráfica del propio PC,
sea cual sea: NVIDIA, **AMD (también una Radeon integrada en un Ryzen)** o Intel. El panel es el mismo y los vídeos salen
iguales; el render no cuesta nada y **no hace falta vast.ai**.

**¿Por qué no con Docker?** Docker Desktop solo pasa al contenedor las tarjetas NVIDIA. Con una AMD o una Intel, dentro
del contenedor todo iría por el procesador (en un portátil, unas dos horas por vídeo). Aquí Chrome pinta con DirectX 11,
que funciona con cualquier tarjeta. Si tu PC tiene NVIDIA, también puedes usar `docker/` (Docker Desktop con WSL 2); esto
no lo toca.

## Lo que hace falta

- **Windows 10 u 11** con **winget** (viene de serie; si no, el «Instalador de aplicaciones» de la Microsoft Store).
- El **driver de tu tarjeta** al día (AMD Adrenalin, NVIDIA o Intel).
- Una suscripción de Claude y una clave de Cartesia, como siempre.
- Unos 15 GB libres (la biblioteca de sonido son 6,6 GB).

Lo demás lo instala `windows\arrancar.cmd` la primera vez, con winget: **Python 3.12**, **Node** (LTS), **Git** (su bash
corre la receta del render y lo usa el CLI de Claude), **ffmpeg** y **Google Chrome**, más un entorno de Python propio
(`.venv-win\`, con `python` dentro, como piden las órdenes de la fábrica) y el **CLI de Claude**.

## Arrancar

1. Baja la fábrica. Si ya tienes Git: `git clone https://github.com/slzno/fabrica-de-shorts.git`; si no, desde GitHub con
   «Code → Download ZIP» y descomprímela (mejor en una ruta corta y sin espacios raros, como `C:\fabrica`).
2. Abre esa carpeta, escribe `cmd` en la barra de direcciones del Explorador y pulsa Enter (o abre PowerShell ahí).
3. La primera vez (instala lo que falte; si instala algo, cierra la ventana y vuelve a lanzarlo):

   ```
   windows\arrancar.cmd
   ```

4. La biblioteca de sonido, una vez (en otra ventana, o parando el panel con Ctrl+C):

   ```
   windows\arrancar.cmd bash docker/bajar-sonidos.sh
   ```

5. Abre `http://127.0.0.1:8420`, crea la contraseña y sigue la bienvenida: conectar Claude y pegar la clave de Cartesia.
   La de Vast.ai no hace falta.

Al arrancar dice qué procesador y cuánta memoria hay y, lo importante, **qué tarjeta usa Chrome**:

```
[windows] Chrome pinta en la tarjeta: ANGLE (AMD, AMD Radeon(TM) Graphics Direct3D11 ...)
```

Si dice «Chrome NO llega a la tarjeta», los vídeos salen igual pero por software, mucho más lentos: actualiza el driver
de la tarjeta y vuelve a lanzarlo.

## El día a día

| Orden (desde la carpeta de la fábrica) | Qué hace |
|---|---|
| `windows\arrancar.cmd` | El panel (Ctrl+C lo para; el PC no se duerme mientras corre) |
| `windows\arrancar.cmd python fabrica.py estado` | Cualquier orden de la fábrica, con el mismo entorno |
| `windows\arrancar.cmd bash docker/bajar-sonidos.sh` | La biblioteca de sonido |

Los vídeos que estén en marcha siguen aunque cierres la ventana del panel (cada uno corre suelto); para seguirlos, vuelve
a abrir el panel.

### Que arranque solo y no se apague

Dos maneras, según quieras que arranque al iniciar sesión o al encender el PC:

```
windows\arrancar.cmd instalar-inicio
windows\arrancar.cmd instalar-inicio --al-encender
```

- **`instalar-inicio`**: arranca el panel **sin ventana** cada vez que entras en Windows. No pide nada.
- **`instalar-inicio --al-encender`**: arranca **al encender el PC, aunque nadie inicie sesión** (también tras un reinicio de
  Windows Update). Pide permisos de administrador y **tu contraseña de Windows**, que escribes en una ventana de Windows
  y que guarda Windows en la tarea (el script no la guarda en ningún sitio). Si cambias la contraseña de Windows, vuelve
  a lanzarlo.

Las dos: también con batería, sin límite de tiempo, el equipo no se duerme mientras el panel corre, y **si se cae, se
levanta solo al minuto, sin límite de veces**. Es una tarea programada de tu usuario («Fabrica de YouTube»); su salida y lo
que dice al arrancar van a `panel\datos\panel-windows.log`.

**Con `--al-encender`, mira la tarjeta**: sin sesión iniciada Windows no siempre deja a Chrome usar la tarjeta gráfica.
`windows\arrancar.cmd estado` enseña el registro: tiene que decir «Chrome pinta en la tarjeta». Si dice que no llega, los
vídeos salen igual pero mucho más lentos; entonces mejor el inicio de sesión automático de Windows (`netplwiz`, quitar
«Los usuarios deben escribir su nombre y contraseña») con el `instalar-inicio` normal.

Lo que lo para de todos modos: **suspender** el equipo (también cerrar la tapa, si no cambias en Opciones de energía
«Al cerrar la tapa» a «No hacer nada»), apagarlo, o cerrar sesión con el `instalar-inicio` normal. Bloquear la pantalla
(Win+L) no lo para.

| Orden | Qué hace |
|---|---|
| `windows\arrancar.cmd estado` | Si el panel está corriendo, si arranca solo, y lo último del registro |
| `windows\arrancar.cmd parar` | Para el panel oculto (los vídeos en marcha siguen) |
| `windows\arrancar.cmd quitar-inicio` | Que deje de arrancar solo |

Con el panel oculto corriendo, `windows\arrancar.cmd` (con ventana) no arranca otro: dice que el puerto está ocupado.

### Reiniciar el panel (para que cargue el código nuevo)

Después de traer cambios (`git pull`), el panel tiene que reiniciarse para usarlos. Los vídeos en marcha no se cortan:
cada uno corre suelto. Desde `cmd`, en la carpeta de la fábrica:

- **Con ventana** (`windows\arrancar.cmd`): cierra la ventana (o Ctrl+C) y vuelve a lanzar `windows\arrancar.cmd`.
- **Oculto, con `instalar-inicio`**: páralo y vuelve a instalarlo, que lo arranca en el acto («y lo arranco ya»):

  ```
  windows\arrancar.cmd parar
  windows\arrancar.cmd instalar-inicio
  ```

  Si lo instalaste con `--al-encender`, la segunda lleva `--al-encender` también (vuelve a pedir permisos de
  administrador y tu contraseña de Windows, que escribes en la ventana de Windows). También vale lanzar la tarea sin
  reinstalarla: `schtasks /run /tn "Fabrica de YouTube"`.

Para comprobarlo, `windows\arrancar.cmd estado`. La página del panel (`http://127.0.0.1:8420`) se recarga sola con el
código nuevo al volver a ella.

## Ajustes (variables de entorno, antes de lanzarlo)

| Variable | Por defecto | Qué hace |
|---|---|---|
| `MANOS_LOCAL_WORKERS` | `2` | Cuántos Chrome renderizan a la vez. Con una gráfica integrada, 2; con una dedicada de 8 GB o más, 3 o 4 |
| `NOCTURNO_PUERTO` | `8420` | El puerto del panel (solo escucha en 127.0.0.1) |

Por ejemplo, en `cmd`: `set MANOS_LOCAL_WORKERS=3` y después `windows\arrancar.cmd`.

## Cómo funciona por dentro

- `arrancar.ps1` deja en el entorno `MANOS_LOCAL=1` (el render aquí), `PRODUCER_BROWSER_GPU_MODE=hardware` (HyperFrames
  con la tarjeta, por DirectX 11: lo que elige en Windows), `FABRICA_BASH` (el bash de Git) y el Python de `.venv-win\`.
- Cada vídeo lo lanza `fabrica.py lanzar`, que en Windows lo hace nacer por WMI para que sobreviva a cerrar la ventana; por
  eso esas variables viajan escritas en su línea de órdenes (si no, no las heredaría).
- `manos.py render` corre la misma receta que en vast.ai (`herramientas/recetas/render.sh`) con el bash de Git, en una
  carpeta temporal; si HyperFrames no puede bajar su navegador, usa el Chrome instalado.

## Sin probar todavía

Esto se ha escrito sin un Windows delante (el Mac se probó en un Mac; esto no). Lo que más puede fallar la primera vez:
que winget no encuentre un paquete, que la sesión de Claude no se conecte desde el panel, o que el render no arranque.
Si algo falla, pásale a Claude el mensaje entero de la ventana y `videos\<nombre>\renders\manos-render\manos.log`.
