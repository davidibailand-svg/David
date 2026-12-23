# FORMATO CÓMIC VINTAGE (VINTAGE COMIC v1) — aprobado 2026-12-07

Formato visual para las biografías "¿Y si hubieras nacido como…?" / "What If You Were Born As…?".
Escena de referencia aprobada: `00-setup/engine/src/videos/born/BornTest.tsx` (prueba de 10 s, render `prueba_born_10s.mp4`).
Guion: sección "Biografías" de `GUIA_ESTILO_GUION.md` (molde Born in Lore, pero estructura propia en cada video).

## 1. Look general
- Ilustración de cómic antiguo: paleta desaturada y cálida, contorno de tinta delgado (INK `#1d1712`, 3–4 px), sombras de cel duras (manchas negras al 12–18 % de opacidad, sin degradados en los personajes).
- Todo vectorial y original (SVG en Remotion). Nada de clips, logos oficiales ni música de terceros.
- Lienzo 1920×1080, 30 fps.

## 2. Capa de película (siempre encima de todo) — componente `Film`
- Grano de papel (feTurbulence animado por frame).
- SIN rayones verticales ni motas de polvo (el usuario pidió quitarlos, 2026-12-07).
- Tinte sepia `#c9a46a` en soft-light al ~22 %.
- Viñeta oscura en los bordes.

## 3. Paleta base
| Uso | Color |
|---|---|
| Tinta / contorno | `#1d1712` |
| Crema (recuadros, texto claro) | `#efe6cf` / `#e9e2cf` |
| Piel | `#f2c9a0` (sombra al 15 % negro) |
| Noche / interior frío | `#1a2234` → `#3d4a5c`, pared `#3b4a5e` |
| Luz cálida (lámparas, ventanas) | `#f2c56a` / `#ffd38a` |
| Madera | `#5a3f2a`, `#6e4528`, `#8a5a36` |
| Acento rojo (letreros, notas) | `#a8322a` / `#8a2a1a` |
| "Fantasma" (futuro que aún no existe) | `#8fe8ff` con relleno al 15–18 % y trazo punteado |

## 4. Tipografía (Google Fonts en `public/fonts`, cargadas con `@font-face`)
- **Special Elite** (máquina de escribir): narración en pantalla, recuadros, tarjetas de capítulo.
- **Luckiest Guy**: insignia de EDAD y golpes de impacto (máx. 1–3 palabras).
- **Patrick Hand**: notas post-it y apuntes a mano.

## 5. Elementos gráficos fijos
- **Callout**: recuadro crema `#efe6cf`, borde de tinta 3 px, esquinas 10 px, título en Special Elite + subtítulo opcional `#6b5a44`. Entra con pop corto (0.3–0.4 s, ease-out).
- **Insignia de EDAD**: "AGE 9" / "EDAD 9" en Luckiest Guy, arriba a la izquierda, cambia en cada salto de tiempo.
- **Sticky note**: post-it amarillo `#f3d86a` girado ~3°, cinta adhesiva arriba, primera línea en rojo. Para datos curiosos o cifras.
- **Tarjeta de capítulo**: fundido a negro `#0d0a08`, "CHAPTER I" / "CAPÍTULO I" pequeño en `#b8a888` + nombre grande en crema (Special Elite).
- **Gag fantasma**: objetos del futuro (el chip, la torre de la empresa "INC.") aparecen translúcidos, punteados, en cian `#8fe8ff`, flotando junto al bebé/niño, y se desvanecen. Es el recurso de "todavía no existe".
- **Rutas de viaje**: línea punteada crema que se dibuja sobre el fondo + avión simple vectorial.

## 6. Personajes
- Estilo chibi: cabeza grande (≈ 45 % de la altura), cuerpo pequeño, ojos negros grandes con brillo blanco, mejillas rosadas al 60 %.
- Siempre vivos: respiración (±2 px seno), parpadeo cada 3–5 s, miradas (`look`).
- Moods mínimos: `happy`, `shock`, `sad` (+ los que se añadan por video). Cejas y boca cambian; nada de expresiones exageradas tipo meme.
- El protagonista envejece por etapas (bebé → niño → joven → adulto) manteniendo rasgos y peinado reconocibles. Persona real: rasgos genéricos y respetuosos, nunca caricatura ofensiva.

## 7. Escenarios
- Interiores con una fuente de luz cálida (lámpara con gradiente radial) contra paredes frías; papel tapiz con patrón sutil al 50 %.
- Lluvia/clima solo dentro de su ventana (usar clipPath).
- Exteriores con parallax de 3 capas (fondo lejano oscuro, edificios con ventanas encendidas al azar, primer plano con calle/vehículos) — desplazamientos distintos por capa.
- Letreros con íconos, no con texto en idiomas que no dominamos (evitar caracteres chinos/tailandeses inventados).

## 8. Cámara y montaje
- Cámara `Cam`: push-in o paneo suave (ease in-out cúbico), zoom 0.94–1.15. Sin sacudidas salvo golpes dramáticos puntuales.
- Cortes en cada cambio de idea; plano medio 4–8 s. Fundidos a negro solo entre capítulos.
- Texto en pantalla corto y sincronizado con la palabra narrada.

## 9. Sonido
- Voz en off (ElevenLabs) + cama musical original suave (piano/cuerdas vintage), ducking bajo la voz.
- Foley ligero: lluvia, pasos, papel, máquina de escribir para textos, "whoosh" en cartas fantasma, avión en rutas.
- Mezcla final `loudnorm I=-16:TP=-1.5:LRA=11`.

## 10. Checklist antes de renderizar
- [ ] Capa `Film` activa en todo el video.
- [ ] EDAD visible y correcta en cada capítulo.
- [ ] Tarjeta de capítulo en cada capítulo del guion.
- [ ] Textos sin desbordar sus recuadros (EN y ES).
- [ ] Ningún logo/imagen oficial; descripción con "no afiliado" + fuentes + "ilustraciones, animación y música originales".
- [ ] Datos en pantalla = datos del guion verificados.
