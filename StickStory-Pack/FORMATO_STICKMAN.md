# Formato "STICKMAN" — estándar v2 (aprobado el 2026-12-04)

**Referencia aprobada:** prueba de 30 s de cines → `00-setup/engine/src/videos/cines-test/MovieTest.tsx` (composición `MovieTest`).
**Kit reutilizable:** `00-setup/engine/src/styles/stickstory/stickmanKit.tsx` (Layer, Glow, Title, Hand, Bulbs, Stars, Skyline, Beams, SfxTrack, Vignette, PAL, HERO_LOOK, stand, pop, rnd).
**Efectos de sonido:** `00-setup/tools/make_sfx_cinema.py` + `make_sfx_foley.py` → `engine/public/sfx_foley`.

## Personaje
- Rig "flat" (`styles/stickstory/rigFlat.tsx`; activar con `globalThis.__RIG = "flat"`): cabeza grande de color plano, ojos de punto, pelo tipo casco, ropa plana con 1 sombra, brazos de palito, línea negra uniforme.
- Narrador de marca: **traje azul marino, camisa blanca, corbata azul** (`HERO_LOOK`).
- Siempre con **luz de borde** del color del ambiente (`rim`: rosa neón de noche, cálida en interiores, fría en escenas azules).
- Caminan con rebote (`|sin|`), reaccionan con poses y expresiones en los remates. El rig es un busto: el piso o el mostrador se dibuja DESPUÉS del personaje (`stand()`).

## Fondos (nada plano)
- Cada escena con **3+ capas**: fondo degradado → capa lejana con parallax (`<Depth d={3}>`: ciudad, ventanas) → escenario principal → personajes → primer plano (piso, mostrador).
- **Paleta saturada** (`PAL`): noche morada/magenta, interiores naranja/rojo, escenas de datos en azul con rayos de sol giratorios, acentos neón (dorado, verde dinero, rosa, cian).
- **Luces vivas**: focos en secuencia (`Bulbs`), neón que parpadea, estrellas que titilan, lámparas que se balancean, haces de luz (`Beams`), resplandores (`Glow`).
- **Partículas y física**: objetos que vuelan en arco, palomitas o monedas que revientan o caen, contadores de números que suben.
- Dentro de `<Cam>`, cada capa SVG va con `Layer` (`position:absolute; left:0; top:0`), o se cae fuera de cuadro.

## Movimiento y cámara
- `Cam` con keyframes: plano general → acercamiento lento → **punch-in** en el remate (1.3×–1.6×) + **shake** corto (amp 10–16, 0.3–0.6 s).
- Transiciones `Shot`: **whip** (barrido) entre lugares, **zoom + Flash** hacia escenas de datos, corte limpio en momentos dramáticos.
- Todo lo que aparece entra con **pop con rebote** (`pop`). Tomas de 3–7 s.
- Momentos dramáticos: la escena se oscurece + reflector + texto grande.
- Cierre de capítulo o título: telón rojo que se abre + marquesina con focos + lluvia de partículas.

## Texto en pantalla
- Títulos grandes en fuente bold con contorno grueso y sombra (`Title`); comentarios a mano en Kalam (`Hand`).
- Precios y cifras en etiquetas o bolitas de color (verde dinero) con contorno negro.

## Audio
- Voz siempre protagonista. Mezcla final **−16 LUFS** (`loudnorm I=-16 TP=-1.5`).
- **Efectos limpios y de calidad, ligados a algo en pantalla** (`SfxTrack`, ganancia de bus 0.5):
  - **Ambiente** de fondo muy bajo por escena (ciudad de noche, máquina de palomitas…) con fade.
  - **whoosh** en cada transición whip; **pasos** cuando caminan.
  - **pop_soft** cuando aparece un texto o un precio.
  - Sonidos realistas de la acción: papel, refresco, caja registradora, monedas.
  - **riser + boom_soft** en revelaciones o momentos de tensión; **curtain + chime** en títulos.
- Unos 20–30 efectos por cada 30 s, cada uno justificado por lo que se ve. Nunca sonidos de caricatura.

## Guion
- Estructura documental: escena inicial en 2.ª persona con una paradoja → pregunta + promesa → analogía cotidiana → capas que se revelan una por una (cada sección abre la siguiente pregunta) → datos de fuentes verificables (reportes anuales, gobierno, prensa) → "qué significa para ti" → caso donde la cuenta se rompió → regreso a la escena inicial + frase tesis → CTA con pregunta.
- **Todos los datos se verifican con fuente antes de producir.**

## Variante "STICKMAN MIX"
- Escenas stickman + fotos o videos reales (documentos y capturas con resaltado amarillo, Ken Burns, notas tipo post-it). Referencia: documental de Warren Buffett (`src/videos/buffett/`).
