# FORMATO MIXTO (v1) — aprobado 2026-12-09
Videos de lista o explicativos que combinan tres tipos de material:

| Material | Proporción | Uso |
|---|---|---|
| Ilustraciones de Google Flow | 50–60 % | Narrativa, ambiente, personajes, escenas que "se cuentan". |
| STICKMAN (FORMATO_STICKMAN v2) | 30–40 % | Cifras, comparaciones, conteos, procesos, explicaciones. Textos en el idioma del video. |
| Footage real | 5–15 % | Credibilidad: la máquina o el negocio real en uso. |

Escena de referencia: `00-setup/engine/src/videos/mixto/MixTest.tsx` (prueba de 55 s, `prueba_formato_mixto_1min_v2.mp4`).

## Reglas
1. **Imágenes de Flow sin ningún texto** (ni inglés ni español, sin números, logotipos ni letreros legibles), para usarlas en las dos versiones. Estilo base: caricatura plana 2D, contorno negro grueso, sombreado suave, fondos detallados, luz cinematográfica, 16:9 (ver el prompt en `guion_maquinas_dormir/instrucciones_parte1.md`).
2. **Personaje narrador DAVID:** empresario de unos 60 años, canoso peinado hacia atrás, traje azul marino, camisa blanca y corbata roja. En Flow se usa su imagen como referencia. No aparece en todas las escenas: es el narrador. En STICKMAN se usa `DAVID_S` (Look2: pelo plateado, traje azul, corbata roja). Los demás personajes llevan una descripción fija que se repite en cada prompt.
3. **Movimiento constante y SIEMPRE distinto:** cada imagen usa un preset diferente (push, pull, panL, panR, tiltUp, tiltDown, diag, punch, drift, arc, reveal, snapPan), con su propia curva de aceleración. Nunca el mismo movimiento en dos planos seguidos y nada que parezca plantilla. Efectos opcionales según la escena: polvo, parpadeo de luz, lluvia, brillo.
4. **Ritmo:** un corte cada 2–4 segundos. Una imagen puede usarse en 2 planos con encuadres distintos (general y luego detalle).
5. **Sin música y sin sonidos de transición** (whoosh o pop en los cortes entre imágenes): la música la pone el usuario. **Los efectos de acción SÍ van siempre** (monedas, caja registradora, sellos, tic-tac, papel, chirridos, clics, ambiente suave): el usuario los quiere. Se definen en una composición de audio aparte (`P1Audio`) y se mezclan con la voz.
6. **Footage real:** clips con licencia comercial, recortados a 16:9 si son verticales. Encuadrar para ocultar marcas, logotipos y caras cuando se pueda.
7. Los guiones siguen GUIA_ESTILO_GUION (reglas 14–22: no repetir negocios, 2–3 opiniones, ninguna recomendación).

## Entrega por partes
Por cada parte del video el usuario manda las imágenes de Flow (nombradas con su código), los clips reales y el audio (inglés v4 y/o español v2). Yo armo STICKMAN, cortes y movimientos, y renderizo.


## Formato de entrega de prompts (regla del usuario, 2026-12-11)
Solo la lista numerada del 1 en adelante, sin títulos ni códigos por prompt. El ESTILO va UNA sola vez arriba como referencia (no repetirlo en cada prompt). El mapa número→código queda en un archivo aparte para mí (mapa_prompts_parteN.txt); el usuario nombra las imágenes con el número.
