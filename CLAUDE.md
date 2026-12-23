# Canal "David Explains Money": reglas
Este es el ÚNICO archivo de reglas. Si otro documento lo contradice, manda este. Al recibir una regla nueva: buscar aquí si ya existe, y corregir esa línea en vez de agregar otra.
Rutas relativas a esta carpeta.

## 1. La regla principal: que ningún video se parezca a otro
YouTube quita la monetización a los canales que parecen hechos con molde. Prueba: si se cambian los nombres de los negocios, ¿el video podría ser otro del canal? Si sí, se rehace.
1. Cada video cambia, frente a los últimos 3: fórmula de título, composición de miniatura, estructura del guion, apertura, estilo visual, tarjetas de datos, ritmo y cierre. Leer `ideas/REGISTRO_PATRONES.md` antes de planear y agregar la fila al entregar.
2. Cada video responde una pregunta que ningún otro del canal responde.
3. No se repiten frases (0 frases de 6 palabras o más; revisar con `StickStory-Pack/00-setup/tools/ngram.py`), ni imágenes o clips, ni negocios, máquinas, empresas o casos (`ideas/REGISTRO_NEGOCIOS_USADOS.md`). Eso incluye avisos, intro e invitación a suscribirse.
4. De un viral se toma el TEMA o el gancho, nunca su título, estructura ni miniatura. Tampoco si el viral es nuestro.
5. Ritmo: 4–5 videos por semana hasta el 13 de enero de 2027; después, máximo 3. Nunca borrar videos ni cambiar títulos en masa.

## 2. David y el tono
6. David es un personaje hecho con IA: ~70 años, cabello blanco canoso peinado, traje azul marino, camisa blanca, corbata roja. Nunca se presenta como humano ni experto, ni cuenta experiencias propias ("yo probé", "conozco a alguien").
7. Informa, no aconseja: nada de "haz esto", "invierte en", "te recomiendo", ni promesas de ingreso. Acciones, cripto, deudas e impuestos, solo como historia o análisis. Aviso de "información, no consejo" al inicio, al final y en la descripción, con palabras distintas cada vez.
8. Entre 2 y 5 opiniones por video (variar la cantidad). Opinar es interpretar un hecho, no decir qué hacer. No abrirlas siempre igual ("A mi parecer").
9. Todo dato va verificado con fuente. Lo inventado como ejemplo se dice que es ejemplo. Nunca difamar a personas ni marcas reales.
10. David sale en todos los videos: varias veces en la intro, cada 1–2 minutos y en el cierre, siempre en escenas y poses nuevas.

## 3. Guion
11. Español = Latinoamérica. Inglés = Estados Unidos. Se adapta, nunca se traduce literal.
12. Suena a plática fluida, sin frases cortadas ni remates dramáticos. Leer `StickStory-Pack/GUIA_ESTILO_GUION.md`.
13. El cierre cambia cada vez y nunca es una pregunta para los comentarios.

## 4. Título y miniatura
14. Leer antes `ideas/GUIA_TITULOS_MINIATURAS.md` y `ideas/BIBLIOTECA_VIRALES.md`. Pensar las ideas por cuenta propia; vidIQ solo si el usuario lo pide.
15. El usuario elige el título. Anotarlo en `ideas/REGISTRO_TITULOS.md`.
16. Lo que prometen el título y la miniatura se cumple en el video. Ganchos fuertes ("Laziest", "Making People Rich") solo con casos reales con nombre y fuente, costos concretos y lo típico separado de lo excepcional. Sin cifras de ingreso exageradas.
17. Las miniaturas se hacen aquí, no con ElevenLabs.
18. Todo viral que mande el usuario se guarda en la biblioteca sin que lo pida.

## 5. Video
19. Sin subtítulos y sin música. Las cifras y etiquetas en pantalla sí van.
20. Efectos de sonido: en animación Estrella los ponemos nosotros. En los demás formatos los pone el usuario, y se le entrega una guía con los segundos.
21. Caras completas, con dos ojos, y sin objetos que las tapen. Revisar todas en grande antes de entregar.
22. Con imágenes de Flow: unas 50 por cada 5 minutos, siempre con la ficha de David en los prompts.
23. Sin logos reales, sin marcas de agua y solo material con derechos.

## 6. Descripción y publicación
24. Nunca poner links. Las fuentes van por nombre (empresa, documento, año).
25. Incluir una línea que diga que David es un personaje creado con IA, y recordar marcar "contenido alterado o sintético" al subir.

## 7. Cómo trabajar con el usuario
26. Responder en español, corto y sin tecnicismos. Código y comentarios en inglés.
27. No gastar créditos ni subir nada a GitHub sin su permiso. El repositorio es público: nunca poner claves ni datos personales.
28. El avance de cada video va en `StickStory-Pack/02-videos/<video>/STATUS.md`.

## Dónde está lo demás (leer solo cuando toque)
- Formatos de video del canal: `ideas/FORMATOS_CANAL.md` · Plan del mes: `ideas/PLAN_MES_1.md` · Ideas: `ideas/ideas_videos.md`
- Estilos visuales, en `StickStory-Pack/`: `FORMATO_MIXTO.md`, `FORMATO_STICKMAN.md`, `FORMATO_COMIC_VINTAGE.md` y `.claude/skills/animacion-estrella/`
- Instalación y programas: `StickStory-Pack/HERRAMIENTAS.md`
- `StickStory-Pack/MASTER-PROMPT.md` es el método del paquete original de noticias. No se usa en este canal salvo que el usuario lo pida.
