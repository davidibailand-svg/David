# Herramientas (instalar una vez por máquina nueva)
- Motor Remotion y voces: `bash 00-setup/setup.sh` desde StickStory-Pack (se puede repetir sin problema).
- Animación Estrella (pycairo): cada video tiene su copia en `02-videos/estrella-*`. La versión más completa es `estrella-es-parte1` y `estrella-es-parte2` (escena.py, nuevas*.py, musica.py, render.sh, final.sh). Para revisar caras: `revisar.py`, en `.claude/skills/animacion-estrella/scripts/`. En `cara_estrella` la mirada está limitada a ±0.44 para que nunca quede un solo ojo.
- faster-whisper, rembg y manim van en un entorno aparte:
  1. `apt-get install -y libpango1.0-dev libcairo2-dev pkg-config`
  2. `python3 -m venv --system-site-packages herramientas` en la carpeta raíz y activar
  3. `pip install faster-whisper "rembg[cpu]" manim`
  - Ejemplo de uso: `02-videos/prueba-manim/`.
  - faster-whisper: solo para tiempos. No abre archivos con el PyAV actual: convertir con ffmpeg a 16 kHz mono f32le y pasar el arreglo de numpy.
  - rembg: modelo `isnet-anime`. Recortar primero la zona del personaje, porque con la imagen completa puede fallar.
  - manim: no hay LaTeX. Usar `Text(font="Anton")`. Sirve para las partes de cuentas, no para todo un video.
- Referencias en código: `src/videos/mixto/MixTest.tsx`, `src/videos/cines-test/MovieTest.tsx`, `src/videos/born/BornTest.tsx`.
