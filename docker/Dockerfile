# La fábrica en un contenedor, para correrla en local (un PC con Linux y su NVIDIA) en vez de en una VPS.
#
# Lo mismo que deja panel/instalar.sh en la VPS (Python, ffmpeg, Node, el CLI de Claude) y lo que preparar.sh pone en la
# máquina alquilada (Chrome, Node 24 y la parte de gráficos del driver), sin nginx, certbot ni systemd: el panel se abre en
# http://127.0.0.1:8420. Con la tarjeta a la vista, las fotos se pintan con ella (fotos.py) y el render también
# (MANOS_LOCAL=1, manos.py): vast.ai no hace falta. Se construye y se lanza con el docker-compose.yml de la raíz.
FROM nvidia/cuda:12.6.3-base-ubuntu24.04

ENV DEBIAN_FRONTEND=noninteractive \
    LANG=C.UTF-8 \
    PYTHONUTF8=1 \
    NVIDIA_VISIBLE_DEVICES=all \
    NVIDIA_DRIVER_CAPABILITIES=all

RUN apt-get update && apt-get install -y --no-install-recommends \
      python3 python-is-python3 python3-numpy ffmpeg git curl ca-certificates gnupg xz-utils unzip \
      openssh-client rsync psmisc procps time pciutils tini \
      fontconfig fonts-liberation fonts-dejavu-core fonts-noto-color-emoji \
      libvulkan1 vulkan-tools libegl1 libgl1 libgles2 libglvnd0 libgbm1 \
      libgl1-mesa-dri libegl-mesa0 \
    && rm -rf /var/lib/apt/lists/*

# Node 24 (el que piden las recetas de render y fotos; el CLI de Claude va con él)
RUN f="$(curl -fsSL https://nodejs.org/dist/latest-v24.x/SHASUMS256.txt | awk '/linux-x64\.tar\.xz$/ {print $2}')" \
    && curl -fsSLo /tmp/node.tar.xz "https://nodejs.org/dist/latest-v24.x/$f" \
    && tar -xJf /tmp/node.tar.xz -C /usr/local --strip-components=1 \
    && rm -f /tmp/node.tar.xz && node --version

# Chrome del sistema: el de reserva si HyperFrames no puede bajar el suyo
RUN curl -fsSLo /tmp/chrome.deb https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb \
    && apt-get update && apt-get install -y /tmp/chrome.deb \
    && rm -f /tmp/chrome.deb && rm -rf /var/lib/apt/lists/*

# La parte de gráficos de la NVIDIA: las librerías las pone el runtime de NVIDIA al arrancar (NVIDIA_DRIVER_CAPABILITIES=all);
# los ficheros que dicen a EGL y a Vulkan dónde están, aquí (sin ellos Chrome cae a software sin decir nada)
RUN mkdir -p /usr/share/glvnd/egl_vendor.d /etc/vulkan/icd.d \
    && echo '{"file_format_version":"1.0.0","ICD":{"library_path":"libEGL_nvidia.so.0"}}' > /usr/share/glvnd/egl_vendor.d/10_nvidia.json \
    && echo '{"file_format_version":"1.0.0","ICD":{"library_path":"libGLX_nvidia.so.0","api_version":"1.3.204"}}' > /etc/vulkan/icd.d/nvidia_icd.json

RUN npm install -g --no-fund --no-audit @anthropic-ai/claude-code && claude --version

# El usuario del contenedor, con el mismo número que el tuyo: lo que escriba en videos/ es tuyo fuera
ARG UID=1000
ARG GID=1000
RUN (userdel -r ubuntu 2>/dev/null || true) \
    && (getent group "$GID" >/dev/null || groupadd -g "$GID" fabrica) \
    && useradd -m -u "$UID" -g "$GID" -s /bin/bash fabrica

COPY docker/entrada.sh /usr/local/bin/entrada.sh
RUN sed -i 's/\r$//' /usr/local/bin/entrada.sh && chmod 755 /usr/local/bin/entrada.sh   # por si viene de Windows con CRLF

USER fabrica
ENV HOME=/home/fabrica \
    MANOS_LOCAL=auto \
    MANOS_LOCAL_WORKERS=2 \
    NOCTURNO_HOST=0.0.0.0 \
    NOCTURNO_PUERTO=8420
WORKDIR /fabrica
EXPOSE 8420

ENTRYPOINT ["/usr/bin/tini", "--", "/usr/local/bin/entrada.sh"]
CMD ["python", "panel/servidor.py"]
