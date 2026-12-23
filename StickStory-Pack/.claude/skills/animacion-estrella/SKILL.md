---
name: animacion-estrella
description: Crea animaciones narrativas 2D para YouTube con el personaje Estrella, cámaras variadas, poses naturales, cifras animadas, música y efectos sincronizados. Úsala para convertir una locución en un video explicativo o una prueba de 30 segundos.
---

# Animación Estrella

Revisa `references/poses.jpg` como guía de estilo. Trabaja sobre una copia de scripts en la carpeta del proyecto. Conserva la plantilla para el siguiente episodio.

## De la voz al plano

1. Escucha el tramo solicitado y anota en segundos cuándo suena cada dato, acción o remate. Si es una prueba de 30 s, elige un cierre de frase natural. Respeta la voz, el idioma y el orden del relato. Usa los archivos adjuntos como material de referencia.
2. Prepara una lista de planos con tiempos, acción, ángulo, texto y sonido. Alterna cada 1 a 2 segundos entre vista general, perfil, detalle del objeto, vista subjetiva, hombro y reacción. Deja respirar las cifras complejas. Conserva el eje de mirada entre cortes.
3. Adapta `market(t)` en `scripts/escena.py` a la nueva narración. Sustituye la escena, los rótulos y la utilería de Costco según el tema. El renderizador reproduce la secuencia que programes. Cambiar solo el audio mantiene las imágenes del ejemplo. Dibuja fondos y objetos con las funciones vectoriales. Anima la acción con anticipación, contacto y recuperación.
4. Usa el objeto como hilo conductor. En el ejemplo, el precio del pollo permanece fijo mientras suben los del resto de la compra. Distingue una estimación de una pérdida observada. Conserva unidades, intervalos y atribuciones.
5. En `scripts/musica.py` ajusta los tiempos de play, bell, zipfx y hit. Deja espacio para la voz y evita un efecto en cada corte. Crea los subtítulos SRT con los tiempos reales si se solicitan. El SRT incluido corresponde exclusivamente al ejemplo.

## Personaje y posturas

Mantén cabeza blanca circular, pelo negro, cejas expresivas, camiseta con estrella roja, shorts rojos y reloj. Usa boy(x,y,r,pose,look,face) con centro de cabeza (x,y) y radio r en un lienzo de 1280 × 720. Usa look de 0 a 0.9, flip=True para mirar a la izquierda, back para el contraplano. Combina walk, point, read, think, ask e hip con smug, shock, talk, angry o win.

- Cada brazo parte de la manga. Calcula el codo desde el hombro y la muñeca desde el codo. Conserva la longitud de ambos segmentos durante el movimiento. La mano y el reloj siguen el ángulo del antebrazo.
- Al pensar, dibuja el antebrazo delante de la manga y la mano apoyada bajo la barbilla. Al señalar, deja aire entre la punta del dedo y la etiqueta. Al leer, mantén el pulgar delante del borde del papel y el resto de la mano detrás.
- Comprueba al inicio, a mitad y al final de cada gesto que el brazo no se invierta, que los dedos sigan en contacto y que el encuadre no corte muñecas. Verifica el movimiento a velocidad normal.

## Exportación

En Linux usa Bash, FFmpeg con libx264, ffprobe, fuentes DejaVu Sans y Python 3 con pycairo, numpy, scipy y Pillow. En Debian los paquetes son ffmpeg, fonts-dejavu-core, python3-cairo, python3-numpy, python3-scipy y python3-pil. Desde la carpeta de la skill, para reproducir la prueba con el audio original del usuario ejecuta

```bash
PYTHON=/usr/bin/python3 bash scripts/exportar.sh "Voz.mp3" "Costco.mp4" references/Costco.es.srt
```

El tercer argumento es opcional. Usa una ruta de salida nueva. El audio se toma de los primeros 30 segundos y se completa con música si es más corto. Para otras duraciones ajusta los fotogramas en escena.py, el límite de lectura y la longitud de mezcla en musica.py, además de la cronología.

Revisa el MP4 con ffprobe y decodifica con `ffmpeg -v error -xerror -i archivo.mp4 -f null -`. Para la prueba deben salir 900 fotogramas, 30 fps, H.264 y AAC, 30 segundos y menos de 40 MB. Escucha el resultado y revisa los planos antes de entregarlo. Indica cualquier edición de voz o limitación.
