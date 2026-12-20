# Guía de guion — formato "¿Y si hubieras nacido como…?" (cualquier nicho)

## 1. Qué es el formato
Biografía narrada en **segunda persona y en presente** ("Naces en…", "A los nueve años…"): el espectador vive la vida del personaje desde que nace hasta hoy. Funciona con personas reales (CEOs, deportistas, artistas, figuras históricas) y con personajes de ficción (videojuegos, películas, series, libros).

## 2. Molde base (analizado de Born in Lore — ver `analisis_born_in_lore.md`)
1. **Apertura en frío (10–25 s):** "Si hubieras nacido como X…" + 3 momentos extremos de su vida + un giro/ironía → "Pero ahora mismo eres un bebé en [lugar]. Sin X, sin Y, ni siquiera Z."
2. **Capítulos con números romanos** (6–10), cada uno con lugar/etapa y contador de **EDAD** en pantalla.
3. **Semillas con pago explícito:** "Recuerda eso." → más adelante "¿Recuerdas…? Pues…". 3–6 por video.
4. **CTA a mitad del video (25–35 %):** "¿A quién hacemos nacer después? El nombre con más likes es el siguiente." + suscripción.
5. **Toques de humor ligeros** que alivian momentos duros ("Larga historia.").
6. **Cierre:** contraste de "dos vidas" / recapitulación de lo que perdió o superó → "No está mal para un niño que…" → **pregunta sobre su decisión clave** + "¿a quién hacemos nacer después?".

## 3. REGLA DE ORO: cada video con estructura propia
El molde es la base, pero **cada episodio debe variar** para no parecer contenido repetitivo (riesgo de desmonetización y de cansar a la audiencia). Cambiar en cada video:
- tipo de apertura (logros, una escena concreta, una pregunta, una cifra, un objeto);
- número, duración y criterio de los capítulos (etapas, fracasos, decisiones, objetos, lugares);
- frases de transición (no repetir siempre "pasan los años…");
- posición y redacción del CTA;
- tipo de cierre (pregunta moral, contraste de dos vidas, regreso al objeto inicial, cifra final).

## 4. Estilo de escritura
- Conversacional y **fluido**: frases completas que se enlazan; nada de cadenas de frases cortas tipo "Golpe. Pausa. Drama." (se permite alguna frase corta para enfatizar, no como estilo).
- Concreto: fechas, lugares, cifras, objetos. Cada capítulo aporta un dato o una idea que el espectador no sabía.
- Punto de vista del narrador: explicar **por qué** importa una decisión (contexto, consecuencia), sin dar consejos.
- Duración objetivo **15–20 min** ≈ 2,800–3,600 palabras (a ~180 palabras/min). Confirmar con el audio real.

## 5. Veracidad
- **Personas reales:** solo hechos confirmados con fuente. Lo dudoso o contado por terceros va con "según se ha contado", "según su propio relato", "según se ha reportado". Nada de vida privada, escándalos o acusaciones. Citas textuales solo si están verificadas (si no, parafrasear).
- **Ficción:** respetar el canon (juegos/libros/películas oficiales) y citar las fuentes en la descripción.
- Hechos del año en curso: solo los confirmados.
- Siempre un archivo `fuentes_<slug>.txt` con lo usado y lo descartado.

## 6. Idiomas y mercados
- **Español = Latinoamérica.** **Inglés = Estados Unidos.** Adaptar, nunca traducir literal (unidades, referencias culturales, "billón" ES = "trillion" EN, etc.).
- Flujo: guion en español → revisión del usuario → versión en inglés adaptada → formatos para ElevenLabs.

## 7. Formatos para ElevenLabs
- **Inglés (modelo v3/v4, con etiquetas):** cada párrafo empieza con etiquetas de emoción entre corchetes, p. ej. `[warm, storytelling]`, `[suspenseful]`, `[amused]`; `...` para pausas. Números y años en letras ("nineteen ninety-three"), siglas separadas ("N-V-one", "D-G-X-one"). Dividir en partes de ~7–9 mil caracteres (corte natural en el CTA).
- **Español (modelo v2):** SIN corchetes ni etiquetas; números en letras; puntuación para marcar pausas.
- Avisar al usuario qué nombres propios pueden pronunciarse mal.

## 8. Anti-desmonetización (buenas prácticas)
- Narración, ilustraciones, animación y música **100 % originales**; nada de clips, logos oficiales ni música de terceros.
- Descripción con: resumen con gancho, capítulos con marcas de tiempo, fuentes, y aviso: "Video informativo/fan no oficial. No está afiliado ni patrocinado por [marca/estudio]. Ilustraciones, animación y música originales."
- Groserías censuradas (pitido) o evitadas; violencia y muertes contadas en una frase, sin detalles gráficos; eufemismos para drogas.
- Sin promesas de ingresos ni consejos (financieros, médicos, legales).
- Pregunta real al público y cumplir lo que pide (el "más votado" sí es el siguiente).
