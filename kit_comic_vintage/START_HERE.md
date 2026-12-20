# KIT CÓMIC VINTAGE — cómo empezar en una sesión nueva

## Qué hay en este paquete
| Carpeta / archivo | Para qué sirve |
|---|---|
| `CLAUDE.md` | Reglas del proyecto (Claude las lee solo al abrir la carpeta). |
| `docs/GUIA_GUION_FORMATO.md` | Cómo se escriben los guiones de este formato (molde, variación por video, veracidad, ES/EN, ElevenLabs, anti-desmonetización). |
| `docs/FORMATO_COMIC_VINTAGE.md` | Reglas visuales: película antigua, paleta, letras, recuadros, EDAD, personajes chibi, cámara, sonido, checklist. |
| `docs/analisis_born_in_lore.md` | Análisis del canal de referencia (estructura y buenas prácticas). |
| `ejemplo_jensen/` | Ejemplo completo: guion ES, guion EN, versión ElevenLabs (2 partes) y fuentes. |
| `engine/` | Proyecto Remotion con el kit visual (`kit.tsx`), la prueba de 10 s (`BornTest.tsx`) y el video completo de Jensen como plantilla. |
| `tools/` | Alineación de voz palabra por palabra (`align.py` inglés, `es_align.py` español), música original (`make_bed_vintage.py`), fotogramas de muestra (`stills.mjs` + `contact_sheet.py`), render largo por partes (`render_long.sh`), instalación (`setup.sh`). |

No incluye las voces ni la música del video de Jensen (son pesadas y específicas de ese video).

## Pasos
1. Abre una sesión nueva y sube este ZIP (o descomprímelo en la carpeta del nuevo proyecto).
2. Primer mensaje sugerido (cópialo y cambia el nicho):

> Este es mi kit del formato CÓMIC VINTAGE ("¿Y si hubieras nacido como…?"). Descomprime el ZIP, lee START_HERE.md, CLAUDE.md y todo `docs/`, y corre `bash tools/setup.sh`. Vamos a usarlo para un canal nuevo del nicho **[TU NICHO]**. Antes de escribir, analiza 3–5 videos virales de ese nicho y propón 5 personajes para empezar.

3. Flujo de cada video:
   1. Ideas → elegir personaje.
   2. Investigación con fuentes → **guion en español** (15–20 min) → tú lo revisas.
   3. **Guion en inglés** adaptado a EE. UU. + **versiones para ElevenLabs** (inglés con etiquetas; español v2 sin corchetes).
   4. Subes los audios → Claude los alinea palabra por palabra (`tools/align.py`), dibuja las escenas con el kit, revisa fotogramas de muestra, mezcla voz + música + efectos y renderiza.
   5. Título, descripción (con fuentes y aviso de "no afiliado") y miniaturas.

## Notas técnicas
- Remotion 4.0.250, React 18, Node ≥ 18, Python 3 con numpy/scipy/pillow/pocketsphinx, ffmpeg.
- Para un video nuevo: copiar `engine/src/videos/born/jensen/` a `engine/src/videos/born/<slug>/`, regenerar `words.json` a partir de la alineación, reescribir `Shots*.tsx` y registrar la composición en `engine/src/Root.tsx`.
- Las escenas se sincronizan con la voz usando `cue("frase exacta")`, que busca el momento en que se dice esa frase.
