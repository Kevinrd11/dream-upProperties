# Rediseño visual — estado

> **Actualizado el 26 jul 2026.** El rediseño monocromático solicitado por el
> cliente ya está implementado. El plan histórico que sigue después de esta
> cabecera explica el diagnóstico original; sus referencias a la paleta
> verde/terracota y a fases pendientes ya no describen la interfaz actual.

> El plan completo está más abajo. Esta cabecera dice qué se ha ejecutado ya.

| Fase | Estado | Nota |
|---|---|---|
| **1 · Cambios rápidos de alto impacto** | **Hecha** (25 jul 2026) | Contacto directo, WhatsApp, contraste, tipografía y objetivos táctiles |
| **2 · Reestructura del inicio** | **Hecha** (26 jul 2026) | Inicio de 10 a 6 bloques; producto antes que discurso |
| **3 · Fichas y listado** | **Hecha con los datos actuales** (26 jul 2026) | Catálogo simplificado, tarjetas completas y navegación entre fichas |
| **4 · Responsive, rendimiento y accesibilidad** | **Hecha** (26 jul 2026) | QA a 390 px, consola limpia, build y auditoría aprobados |
| **5 · Profundidad monocromática** | **Hecha** (26 jul 2026) | Escala de 8 pasos, header claro, ritmo de secciones roto, grado fotográfico |
| **6 · Movimiento y transiciones** | **Hecha** (7 ago 2026) | Hero como secuencia anclada con máscara `DREAMUP`, sistema de revelado con variantes, progresión de la guía |

Los testimonios, los datos técnicos y los mapas no se publicaron porque esa
información no existe en el proyecto. El cliente eligió limitar esta entrega al
contenido verificable actual.

**Actualización (27 jul 2026).** El cliente aportó su relato institucional y la
foto de los tres fundadores, así que *Nosotros* deja de ser un párrafo suelto:
origen y misión, trayectoria, fundadores con nombre y cargo, plazos de expansión
(nacional, después Colombia y Argentina), valores y cierre de contacto. Del
insumo bloqueante nº 2 sólo llegaron **nombre, cargo y retrato**: no hay idiomas,
teléfono directo ni biografía, y por eso el asesor asignado en la ficha
(`agentId`) sigue sin activarse.

## Lo que entró en la fase 6

El movimiento del sitio se resolvía entero con un `[data-reveal]` de
`opacity` + `translateY(14px)`: correcto, pero idéntico en cada sección y sin
un solo momento memorable. La fase 6 añade una transición principal y rompe esa
uniformidad, sin tocar contenido, precios, rutas, filtros, favoritos ni
formularios.

| Cambio | Dónde |
|---|---|
| **Hero como secuencia anclada.** `.hero-scene` mide una pantalla más el recorrido (160vh escritorio / 110vh tablet / 60vh móvil / 0 con movimiento reducido) y `.hero` se queda pegada dentro con `position: sticky`. El progreso lo lee ScrollTrigger; **el anclaje no lo hace `pin`**, que envolvería el bloque y haría saltar al buscador | `pages.tsx`, `globals.css`, `home-motion.tsx` |
| **Máscara tipográfica `DREAMUP`.** Un `<mask>` dentro del propio SVG recorta la palabra sobre un rectángulo de tinta, así que dentro de las letras se ve la misma fotografía del hero. No es `mask-image` de CSS (irregular en Safari) ni `background-clip: text` (obligaría a descargar la foto fuera de `next/image`). `viewBox` de 100×24 con `meet` y `textLength`: encaja de 390 px a 2560 sin una consulta de medios. `DREAM` en 700 y `UP` en 300, como el logotipo | `pages.tsx`, `globals.css` |
| **Entrada al cargar de 1,15 s**: etiqueta, titular por líneas, párrafo, los dos CTA escalonados y el pie con la propiedad. Todo en CSS: sin JavaScript no queda nada oculto | `globals.css`, `split-lines.tsx` |
| **Velo de papel** al final del recorrido, para que el hero ceda al fondo claro del buscador sin corte | `globals.css` |
| **Sistema de revelado con variantes.** La variante viaja en el valor del atributo (`head`, `cards`, `panel`, `zones`, `steps`, `calm`, `mask-*`, `from-left`), de modo que `data-reveal` a secas sigue funcionando en las páginas no tocadas. Se acabó el mismo recorrido en todas partes | `globals.css` |
| **Progresión de la guía**: raíl que se rellena con el scroll y un punto por paso. Vertical y no horizontal porque los pasos van apilados en su columna; en horizontal habría que rehacer la banda entera | `pages.tsx`, `globals.css`, `home-motion.tsx` |
| **Umbral del header atado a la escena.** Con 40 px fijos la barra pasaba a papel a los dos dedos de scroll y se quedaba en tinta oscura sobre foto oscura toda la transición. Ahora conmuta al 86 % del recorrido, justo con el velo | `site-header.tsx` |
| **El FAB de WhatsApp se repliega** mientras el buscador está en pantalla: en móvil caía encima de su botón. WhatsApp sigue a un toque en «Hablar con un asesor», que es el mismo enlace | `whatsapp-fab.tsx`, `globals.css` |

Tres cosas que aparecieron al verificar en pantalla:

- **`clip-path` mata al `IntersectionObserver`.** Un recorte que deja la caja en
  cero anula también la intersección que mide el observador: el elemento nunca
  entra en pantalla «lo suficiente» y se queda esperando su turno para siempre.
  La foto destacada y la del vendedor no llegaban a aparecer. El recorte pasa a
  un `.mask-inner` interior y el elemento observado queda sin clipar.
- **`getBBox()` devuelve una caja vacía dentro de un `<mask>`**, que no se
  renderiza. El `svgOrigin` que GSAP deduce de ella sale desplazado y la palabra
  crecía hacia la derecha hasta salirse de la pantalla. El `transform` del grupo
  se escribe a mano en coordenadas del viewBox, sin nada que medir.
- El gradiente del hero se separó de `.hero-media`: la foto escala y el
  gradiente no. Además cede hasta `.24` durante la máscara, para que dentro de
  las letras haya fotografía y no fotografía bajo un velo.

**No hay carrusel en el hero** —una sola fotografía estática, cuyo pie nombra
esa misma propiedad—, así que no había nada que pausar durante la secuencia.

Sobre el movimiento reducido: se desactivan anclaje, parallax y escalas, el hero
vuelve a ser una sección de una pantalla, la máscara y el velo desaparecen, y
los tres pasos de la guía se dan por vistos. Nada queda oculto esperando a que
una animación se ejecute.

## Lo que entró en la fase 5

El monocromo de las fases 1–4 se había quedado en **dos valores** —negro `#0a0a0a`
sobre papel `#fbfaf7`—, con `--radius: 2px`, sin elevación y con un hairline de 1px
en cada borde. El resultado no se leía como editorial sino como wireframe. Y el
ritmo `section-kicker → h2 → rejilla` seguía repitiéndose: se había eliminado el
nombre `eyebrow`, no el patrón.

| Cambio | Dónde |
|---|---|
| Escala neutra cálida de 8 pasos (`--ink-950` … `--ink-050`) en lugar de negro/papel. Hairlines en alfa (`--line`, `--line-2`) para que el mismo token sirva sobre papel y sobre la banda hueso | `globals.css` tokens |
| Radios (`--r: 4px`, `--r-pill`) y dos sombras cálidas usadas sólo en cinco sitios: búsqueda del hero, `lead-form`, `property-contact`, `contact-bar` y el FAB. Las `property-card` siguen planas | `globals.css` |
| Titulares a peso 300 con `font-optical-sizing`. Precios y cifras clave en serif con `tabular-nums`. Micro-etiquetas de `.78rem/.15em` a `.7rem/.11em` | `globals.css` |
| Grado fotográfico uniforme `saturate(.86) contrast(1.06) brightness(.99)` en toda foto, anulado en el lightbox. Las 22 imágenes vienen de fuentes distintas y sin él se leían como un collage | `photo.tsx`, `globals.css` |
| **Header claro.** La barra negra permanente desaparece: papel con hairline por defecto, transparente con gradiente sólo mientras flota sobre el hero, y papel translúcido con `backdrop-filter` al bajar. El panel móvil acompaña, también claro | `globals.css` |
| **Hero a sangre**: la foto ocupa el bloque entero con doble gradiente y el texto se ancla abajo. La búsqueda sale a una tarjeta blanca que se monta sobre el borde inferior | `pages.tsx`, `globals.css` |
| **Destacada solapada**: foto a sangre por la izquierda y panel blanco montado encima (`FeaturedLead`, componente propio). Las otras dos destacadas quedan debajo en rejilla de dos | `pages.tsx`, `globals.css` |
| **Zonas como índice numerado** sobre negro, con miniatura fija e inversión a papel en hover/foco. Sustituye a la rejilla de tarjetas con overlay oscuro | `pages.tsx`, `globals.css` |
| **Panel de vendedor anclado** sobre foto a sangre, en lugar de la rejilla 50/50 | `pages.tsx`, `globals.css` |
| **Cierre asimétrico** sobre banda hueso, con el formulario desplazado respecto al titular | `pages.tsx`, `globals.css` |
| Tarjeta: la regla superior negra pasa a hairline que se oscurece en hover; foto con radio y marco interior; etiquetas en píldora con `backdrop-filter`; precio en serif; el enlace "Ver" bajo el resumen se sustituye por una flecha junto al título | `property-card.tsx`, `globals.css` |

Cuatro correcciones que aparecieron al verificar en pantalla y no estaban previstas:

- **El menú móvil no aparecía** con la página bajada. `useScrollLock` pone
  `overflow: hidden` en `<html>` y eso anula el `position: sticky` del header: el
  header saltaba a su posición estática, fuera de pantalla, y el panel se iba con
  él. Se retira el bloqueo del menú —el panel usa `overscroll-behavior: contain`— y
  se conserva en el lightbox, que es una capa fija y no depende de ningún sticky.
- `--line-2` se fijó en `.48` de alfa, no menos: es el mínimo que deja el borde de
  un control en 3.47:1 sobre papel. Por debajo, los botones outline y los chips
  volvían a fallar el 3:1 que corrigió la fase 1.
- La etiqueta del consentimiento heredaba las versalitas con tracking de los
  `label > span` del formulario. Es una frase entera: se excluye `.consent`.
- El FAB de WhatsApp pisaba el botón de la tarjeta de búsqueda del inicio. Pasa a
  colocarse en el margen exterior del shell cuando hay hueco.

Verificado: `typecheck`, `lint`, `build` (74 páginas), las ocho rutas en 200 sobre
la build de producción, consola limpia, sin desbordamiento horizontal a 390 px, el
anillo de foco visible sobre fondo claro y oscuro —incluida la fila de zona, que se
invierte al recibir el foco— y el menú móvil abriéndose con la página bajada.
**No verificado en pantalla**: `prefers-reduced-motion`, que no se puede forzar
desde esta automatización; el bloqueo CSS y la comprobación en `reveal.tsx` siguen
intactos y sólo se les añadió el `clip-path` de las imágenes grandes.

## Rediseño monocromático implementado

- Negro, carbón, blanco cálido y grises neutros; sin acento de marca inventado.
- Hero con propuesta concreta, búsqueda integrada y siete propiedades disponibles.
- Destacadas con jerarquía editorial, zonas con conteo real y proceso de consulta
  basado en funciones que sí existen en el sitio.
- Destinos sale del menú y redirige al inventario filtrable.
- El formulario distingue entre una consulta persistida y una consulta que aún
  debe enviarse por WhatsApp cuando falta `LEADS_WEBHOOK_URL`.

## Lo que entró en la fase 1

| Cambio | Dónde |
|---|---|
| Los tres fallos de contraste. La acción pasa de terracota (3.92:1, falla AA) a `--action` = verde profundo (15.4:1). El borde de campo sube de 1.63:1 a 3.17:1. La terracota queda de acento y sólo en su variante `-deep`, que sí pasa | `globals.css` tokens y primitivas |
| Teléfono, WhatsApp y correo visibles en el cuerpo de Contacto y en el cierre del inicio. Antes sólo estaban en el pie y en el menú móvil | `contact-direct.tsx` (nuevo), `pages.tsx` |
| Botón flotante de WhatsApp en todo el sitio, desactivado en la ficha —allí ya está la barra fija— | `whatsapp-fab.tsx` (nuevo) |
| De 19 eyebrows a 3: inicio, zonas y privacidad. El código de las páginas de error pasa a clase propia | `pages.tsx`, páginas de estado |
| Newsreader + Archivo en lugar de Fraunces + Inter. Techo del `h1` de 84 a 64px, `--shell` de 1280 a 1200, tres pesos en lugar de siete, piso de 11.5px para micro-etiquetas | `layout.tsx`, `globals.css` |
| Las opciones de los filtros salen del inventario: `hotel` y `land` ya no aparecen porque ninguna propiedad los usa | `content.ts` (`availableTypes`, `availableRegions`), `search-bar.tsx`, `property-explorer.tsx` |
| Objetivos táctiles a 44px y trampa de foco en el menú móvil. El contador de favoritos vuelve al header en móvil | `globals.css`, `site-header.tsx` |
| El badge deja de interceptar el clic y el enlace cubre la tarjeta entera. El hover pasa de cuatro efectos simultáneos a uno | `property-card.tsx`, `globals.css` |
| `.env.example` documentando que sin `LEADS_WEBHOOK_URL` el lead no se guarda | `.env.example` (nuevo) |

Dos decisiones tomadas al implementar, no previstas en el plan:

- Sobre el hero verde y sobre el header, la acción primaria usa `--light` en lugar
  de `--action`: el verde profundo desaparecía contra su propio fondo.
- En la barra fija de la ficha, WhatsApp pasa a secundaria (`--outline`) para que
  las dos acciones no queden idénticas ahora que la base es oscura.

Verificado: `typecheck`, `lint`, `build` (74 páginas), `audit` sin vulnerabilidades,
contraste de cada par nuevo contra 4.5:1 y 3:1, navegación por teclado del menú
móvil y clic sobre el badge de la tarjeta. **No verificado en pantalla**: los
breakpoints por debajo de 500px —la ventana del navegador no baja de ahí en este
equipo—, aunque la medición a 500px deja 225px de controles en un shell de 288px.

---

# Rediseño visual — Dream Up Properties

## Contexto

El sitio es un Next.js 16 / React 19 **sin ninguna dependencia de UI**: CSS plano en un único
`src/app/globals.css` (785 líneas), 15 iconos SVG escritos a mano, tipografía self-hosted vía
`next/font/google`, y las 36 páginas generadas estáticamente. La ingeniería es sólida y **no es
lo que hay que rediseñar**.

El problema que motiva este trabajo es otro: el sitio se lee como plantilla genérica o como
diseño evidentemente generado por IA. Este documento identifica exactamente por qué, y propone
una corrección que **reutiliza el código existente** en lugar de reconstruirlo.

Decisiones ya confirmadas con el cliente:

- **No habrá fotografía nueva.** Se trabaja con las 22 imágenes actuales, todas de 1024 px máx.
  Esto no es un detalle: **determina toda la dirección visual**.
- **Solo venta.** Se elimina "alquiler" del alcance. No se añaden filtros que devuelvan cero.
- **Sí hay contenido de confianza disponible**: fotos y nombres del equipo, trayectoria y
  credenciales. No hay testimonios — no se inventarán.
- **El cliente tiene logo y colores oficiales.** No están en el proyecto (§ Insumos bloqueantes).

---

## A. Diagnóstico general

### Qué funciona y se conserva íntegro

| Área | Por qué se conserva |
|---|---|
| Arquitectura de rutas e i18n | `routeSlugs` (`content.ts:413-436`) traduce URLs por idioma desde un único sitio. El conmutador re-resuelve la ruta equivalente en lugar de cambiar el prefijo (`site-header.tsx:14-20`). Esto está bien resuelto. |
| Explorador de propiedades | `property-explorer.tsx` usa la URL como fuente de verdad: filtros compartibles y marcables, debounce de 350 ms, normalización de CRC→USD para no dejar fuera el inventario en colones. Lógica correcta. |
| Galería y lightbox | `property-gallery.tsx`: rejilla adaptativa según nº de fotos, swipe táctil, trampa de foco cíclica, devolución del foco al disparador, `useScrollLock`. Mejor accesibilidad que la mayoría de sitios comerciales. |
| Base de accesibilidad y movimiento | `prefers-reduced-motion` respetado por partida doble (JS en `reveal.tsx:18-22` + CSS en `globals.css:777-785`), skip-link, `aria-live` en resultados, honeypot en el formulario. |
| Rendimiento | Cero dependencias de producción, blur placeholders de 12 px en base64, `generateStaticParams` completo, `dynamicParams = false`. |

### Qué perjudica la experiencia

**1. El sitio está dimensionado para un catálogo que no existe.**
El home tiene **10 secciones** para **8 propiedades**, de las cuales solo 3 son destacadas y
6 están en la misma zona (4 en el mismo condominio). Los filtros ofrecen `hotel` y `land`, que
devuelven **siempre cero resultados** (`search-bar.tsx:49-51`). Esta desproporción entre
contenedor y contenido es la causa nº 1 de que se lea como plantilla: las plantillas se
construyen para contenido que aún no está.

**2. La paleta y la tipografía son la firma reconocible de diseño generado por IA.**
Terracota `#c7653d` + verde salvia + crema `#f6f2ea` + arena `#d9c3a5`, con **Fraunces + Inter**,
es la combinación más repetida en sitios generados en 2024–2025. No es mal gusto — es que está
agotada. Y el terracota como color de botón por defecto **falla WCAG AA**: blanco sobre `#c7653d`
da **3.92:1** frente al 4.5:1 exigido (curiosamente su propio `:hover` `#a9512d` sí pasa, 5.38:1).

**3. Cuatro tells estructurales que delatan la plantilla, todos verificables:**

- **Un eyebrow en mayúsculas con `letter-spacing: .18em` encima de absolutamente cada H2**
  (`globals.css:152-156`), unas 20 veces en el sitio. Es el marcador más reconocible de todos.
- **Tres listas numeradas distintas**: tarjetas de intención `01–04` (`pages.tsx:123`), proceso
  `1–4` (`pages.tsx:185`) y columnas de Invertir `01–03`. Dos de ellas en la misma página.
- **Ritmo de sección invariable**: eyebrow → H2 → lede → rejilla de 3 o 4. Diez veces seguidas.
- **Bandas de fondo alternadas** paper/ivory/forest/sand/paper/forest-deep, el recurso de
  "variar el fondo para que parezca diseñado".

**4. La voz del copy tiene cadencia de modelo de lenguaje.**
"Distintas decisiones. Una guía clara." · "Escuchar. Seleccionar. Explicar. Acompañar." ·
"Menos ruido; propiedades relevantes y disponibles." Tríadas y cuartetos staccato separados por
puntos. Es correcto en español pero suena a máquina, y aparece en cada encabezado.

**5. Cero capa de confianza.** Sin equipo, sin caras, sin trayectoria, sin credenciales, sin
casos. Para una decisión de USD 350 000–2 950 000 tomada muchas veces desde el extranjero, es el
mayor bloqueador de conversión del sitio. El propio `CONTENIDO.md:76-87` lo reconoce.

**6. La página de Contacto no muestra teléfono, correo ni WhatsApp en el cuerpo** — solo un
formulario (`pages.tsx:460-465`). Los datos existen en `site.ts:14-19` pero solo aparecen en el
pie y en el menú móvil.

**7. No hay acceso permanente a WhatsApp.** La `.contact-bar` fija existe **únicamente en la
ficha de propiedad** (`globals.css:632-644`). En el home, el listado y las 5 páginas de info, el
visitante debe llegar al pie o abrir el menú.

**8. Los leads pueden perderse.** `LEADS_WEBHOOK_URL` es el único destino
(`api/leads/route.ts:41-62`). Sin esa variable la API responde `ok` y el lead **no se guarda en
ninguna parte** salvo que el usuario pulse el enlace de WhatsApp de la pantalla de éxito.

### Nueva dirección visual: liderada por tipografía, no por fotografía

La restricción de 1024 px **no permite** la dirección habitual del sector (hero a sangre completa,
fotos gigantes). Forzarla produce imagen blanda y estirada — que es justo el aspecto "barato" que
hay que evitar.

La dirección propuesta convierte la restricción en criterio: **galería de arquitectura, no portal
inmobiliario.** La fotografía nunca se estira; vive siempre dentro de marcos disciplinados donde
1024 px sobra. El peso lo cargan la tipografía, el aire y las reglas finas.

Referencia de tono: catálogo de estudio de arquitectura o libro de fotografía — no Sotheby's, no
Airbnb, no portal de listados. Cálido y aspiracional por composición y por lenguaje, no por
saturación de color ni por clichés tropicales.

Consecuencia directa: **desaparecen todas las secciones cuyo único trabajo es mostrar una foto
decorativa grande**, porque no existe la foto que las justifique. Es una eliminación motivada por
un límite real, no por acortar la página.

---

## B. Inventario del sitio

### Home (10 secciones actuales)

| Sección | Estado actual | Problema | Acción | Prioridad |
|---|---|---|---|---|
| 1. Hero partido | `pages.tsx:52-74` — 48/52, foto `casa-rise-1.jpg`, H1 + lede + 2 CTAs | El titular *"Propiedades que conectan con la Costa Rica que quiere vivir"* no dice qué vende, dónde ni en qué rango. La zona (Guanacaste/San Carlos) no aparece. El scrim de 4 paradas ensucia la foto | **Mejorar** — titular concreto con zona y operación, una sola acción primaria | Alta |
| 2. Banda de búsqueda | `pages.tsx:76-78` | Sección de página completa dedicada a 3 selects; empuja las propiedades por debajo del pliegue | **Combinar** con el hero | Alta |
| 3. Intro editorial | `pages.tsx:80-89` | Cero información. Ocupa una pantalla entre el hero y las propiedades. Su CTA "Conocer DreamUp" duplica *Nosotros* del menú | **Eliminar** | Alta |
| 4. Destacadas (3) | `pages.tsx:91-106` | Bien construida, pero es la cuarta sección: el producto aparece tras dos pantallas de texto | **Conservar y subir** a posición 2 | Alta |
| 5. Intención `01–04` | `pages.tsx:108-130` | 3 de sus 4 destinos ya están en el menú. Es un segundo menú disfrazado de contenido, a 320 px de alto × 4 | **Eliminar** | Alta |
| 6. Destinos (3) | `pages.tsx:132-152` | Funciona. Enlaza a `?region=`, buen uso del filtro | **Conservar y mejorar** — absorber el mensaje de Lifestyle | Media |
| 7. Lifestyle | `pages.tsx:154-164` | Media pantalla de foto decorativa de 1024 px estirada a ~960 px + un párrafo que repite lo que ya dice Destinos. CTA lleva a una página que repite las mismas 3 tarjetas | **Eliminar** | Alta |
| 8. Proceso `1–4` | `pages.tsx:166-188` | Describe lo que hace cualquier agente inmobiliario. Segunda lista numerada de la misma página. Sin CTA | **Mover** a *Vender*, con contenido real | Media |
| 9. Banda internacional | `pages.tsx:190-201` | Cuarto CTA de WhatsApp del home. Su contenido real (bilingüe, recorridos remotos) es argumento de confianza sin respaldo visible | **Combinar** con la nueva sección de equipo | Media |
| 10. Formulario | `pages.tsx:203-205` | Correcto. Falta que junto a él estén teléfono, correo y WhatsApp visibles | **Mejorar** | Alta |
| — | *ausente* | Sin equipo, sin caras, sin trayectoria, sin credenciales | **Añadir** sección de confianza | Crítica |

### Resto de rutas

| Página | Estado actual | Problema | Acción | Prioridad |
|---|---|---|---|---|
| **Listado** `/es/propiedades` | Hero + `PropertyExplorer` con 9 filtros | 9 filtros para 8 propiedades. `hotel` y `land` devuelven siempre cero. `intent` se filtra y genera chip pero **no tiene control de UI** (`property-explorer.tsx`). Única página sin cierre ni CTA | **Mejorar** — reducir filtros al inventario real, exponer `intent`, añadir cierre | Alta |
| **Ficha** `/es/propiedad/[slug]` | 7 bloques + aside sticky + similares + barra fija | Datos clave muestran **solo 3** (dorm./baños/tipo); `area`, `lotArea`, `yearBuilt`, `parking` vacíos en las 8 propiedades. Amenidades y "La zona" **nunca se renderizan**. Sin asesor asignado, sin mapa | **Mejorar** — depende de datos (§Insumos) | Alta |
| **Nosotros** `/es/nosotros` | Hero + un párrafo + formulario | La página más importante para la confianza y **casi vacía**. Su foto es `lumin-house-1.jpg`, reutilizada del portafolio | **Mejorar** — es la de mayor retorno del sitio | Crítica |
| **Vender** `/es/vender` | Hero + formulario, **sin sección intermedia** | Página más delgada del sitio. El propietario no ve proceso, valoración ni razón para elegir DreamUp | **Mejorar** — recibe el proceso 1–4 del home con contenido real | Alta |
| **Invertir** `/es/invertir` | Hero + 3 columnas `01–03` + formulario | Tercera lista numerada del sitio. Contenido genérico y prudente sin dato verificable | **Combinar** con Nosotros o reescribir con contexto real de CR | Media |
| **Destinos** `/es/destinos` | Hero + **las mismas 3 tarjetas del home** + formulario | Duplicación literal. No añade nada sobre ninguna zona | **Eliminar del menú** — mantener ruta con redirect | Media |
| **Contacto** `/es/contacto` | Hero + formulario | **No muestra teléfono, correo ni WhatsApp en el cuerpo** | **Mejorar** — es un fallo de conversión directo | Crítica |
| **Favoritos** `/es/favoritos` | Hero + grid desde localStorage | Parpadeo garantizado: el snapshot de servidor es `"[]"`, siempre pinta vacío primero. En ≤760 px el contador desaparece del header (`globals.css`) | **Mejorar** | Baja |
| **Privacidad** | Borrador operativo con nota de aviso | Bloqueante legal para publicar | **Revisión externa** | Alta (bloqueante) |
| **Header** | 5 enlaces + idioma + corazón + Contacto | `.locale-switch` ≈ 40×34 px y `.menu-toggle` 42×42 px quedan bajo el objetivo táctil de 44 px. Menú móvil **sin trampa de foco** | **Mejorar** | Media |
| **Footer** | 4 columnas, correcto | Nada relevante | **Conservar** | — |

---

## C. Elementos que se eliminan o simplifican

Cada entrada indica por qué no es necesaria y qué ocupa su lugar.

| # | Elemento | Ubicación | Por qué se retira | Qué lo sustituye |
|---|---|---|---|---|
| 1 | **Eyebrow en mayúsculas espaciadas sobre cada H2** | `globals.css:152-157`, ~20 usos en `pages.tsx` | Es el marcador visual más reconocible de página generada. Repetido 20 veces no jerarquiza: se convierte en ruido de fondo | Se conservan **3** en todo el sitio, en las secciones que de verdad necesitan una etiqueta de categoría. El resto se elimina y el H2 sube. Es el cambio individual de mayor efecto sobre "no parecer plantilla" |
| 2 | **Sección Intro editorial** | `pages.tsx:80-89` | No aporta ningún dato para decidir. Consume una pantalla completa entre el hero y el producto. Su CTA duplica el enlace *Nosotros* del menú | Nada. Las propiedades suben a esa posición. Decir quién es DreamUp lo hace mucho mejor la sección de equipo con nombres y caras |
| 3 | **Tarjetas de intención `01–04`** | `pages.tsx:108-130` | Sus destinos son Propiedades, Invertir, Propiedades?intent=luxury y Vender: **tres de los cuatro ya están en el menú principal**. Es navegación duplicada ocupando 320 px × 4, y aporta la numeración `01-04` que delata la plantilla | El único destino no duplicado (`?intent=luxury`) pasa a ser un **filtro de intención visible en el listado** — donde hoy la lógica existe pero no tiene control de UI |
| 4 | **Sección Lifestyle** | `pages.tsx:154-164`, CSS `globals.css:386-394` | Dos razones independientes: (a) su párrafo repite el mensaje de Destinos —"el lugar importa"—, y (b) exige una foto a media pantalla (~960 px en desktop ancho) que **no existe en calidad suficiente**. Además su `.eyebrow--dark` sobre `--sand` da **3.15:1** y falla AA | Su mensaje se absorbe en el encabezado de Destinos, que ya lo dice mejor con producto real detrás |
| 5 | **Proceso `1–4`** | `pages.tsx:166-188` | "Conocemos su objetivo / Curamos opciones / Revisamos juntos / Coordinamos la visita" describe lo que hace cualquier agente. No diferencia, no informa, no tiene CTA. Es la **segunda lista numerada de la misma página** | Se **mueve a Vender** con contenido real de proceso de venta (valoración, fotografía, posicionamiento, comprador objetivo), donde el propietario sí necesita saberlo antes de entregar su propiedad |
| 6 | **Banda internacional** | `pages.tsx:190-201` | Es el **cuarto CTA de WhatsApp del home**. Su afirmación de valor ("bilingüe", "recorridos remotos") no tiene respaldo visible: nadie firma esa promesa | Se **absorbe en la sección de equipo**, donde cada asesor lista sus idiomas. La promesa pasa de afirmación a evidencia |
| 7 | **Banda de búsqueda como sección propia** | `pages.tsx:76-78` | Una sección de página completa para 3 selects. Empuja el producto por debajo del pliegue | Se **integra en el hero** como entrada única de búsqueda |
| 8 | **Página Destinos** | `pages.tsx:436-441, 484-498` | Repite **literalmente** las 3 tarjetas del home sin añadir una sola línea sobre ninguna zona | Sale del menú (4 enlaces en lugar de 5). La ruta se conserva con redirect a `/propiedades` para no romper enlaces ni sitemap. Se puede reactivar cuando exista contenido real por zona |
| 9 | **Filtros `hotel` y `land`** | `search-bar.tsx:49-51`, `property-explorer.tsx:155-158` | Ninguna de las 8 propiedades usa esos tipos: **siempre devuelven cero resultados**. Un filtro que nunca funciona destruye la confianza en todos los demás | El selector de tipo se genera **desde el inventario real**, no desde el catálogo de tipos. Si mañana entra un hotel, la opción aparece sola |
| 10 | **Filtros de 9 a 5** | `property-explorer.tsx` | Búsqueda + zona + tipo + dormitorios + desde + hasta + intención + orden + vendidas, para 8 propiedades. La rejilla de filtros pesa visualmente más que los resultados | Se conservan **búsqueda, zona, precio, dormitorios y orden**; intención pasa a chips visibles. "Incluir vendidas" se degrada a enlace de texto |
| 11 | **Token `--sand` como fondo de sección** | `globals.css:15, 389-391` | Solo lo usa Lifestyle, que se elimina. Es además el fondo con peor contraste del sitio | Se conserva el token para acentos pequeños; deja de ser color de superficie |
| 12 | **Tokens muertos** | `globals.css:20, 35, 57` | `--ocean`, `--text-xl` y `--shadow-3` están declarados y **nunca se consumen**. `--ocean` incluso aparece reescrito a mano como literal en `globals.css:652` | Se eliminan o se conectan. Limpieza, sin efecto visual |
| 13 | **Scrim del hero de 4 paradas** | `globals.css:247-252` | Dos gradientes superpuestos con 5 paradas de color ensucian la única foto buena del sitio | Un solo gradiente direccional, más suave |

**No se elimina** (evaluado y descartado): la propiedad vendida `DUP-SOLD-001` — es la única
evidencia de operación cerrada que tiene el sitio, y con la capa de confianza pasa de estorbo a
activo; el sistema de favoritos; ni ningún filtro que sí devuelva resultados.

---

## D. Nueva estructura del inicio

**De 10 secciones a 6.** Orden exacto:

### 1 · Hero con búsqueda integrada
- **Objetivo:** en 3 segundos, que quede claro qué se vende, dónde y qué hacer.
- **Contenido:** titular que nombra **la operación y la zona explícitamente** (el actual no
  menciona ni Guanacaste ni San Carlos ni que son propiedades en venta); una línea de apoyo con
  el rango real del portafolio; buscador de 2 campos (zona + presupuesto — el tipo se elimina por
  el punto C-9); una acción primaria y una secundaria.
- **Composición:** se **mantiene el hero partido** — es la decisión correcta dada la restricción
  de 1024 px, y está bien razonada en `globals.css:225-226`. Se reduce el scrim a un gradiente,
  se sube el peso del titular y el buscador entra como fila inferior de la columna de texto.
- **CTA:** primaria **Ver propiedades** (sólida). Secundaria **WhatsApp** (contorno claro).
- **Móvil:** foto arriba con altura acotada (55 vh, no pantalla completa), texto debajo, buscador
  colapsado a un botón que abre los filtros del listado. Botones a ancho completo. **Se corrige**
  el orden invertido actual (`globals.css:707`), que hoy hace que el visitante móvil vea foto y
  titular pero el buscador quede fuera de pantalla.

### 2 · Portafolio destacado
- **Objetivo:** mostrar producto antes que discurso. Sube de la posición 4 a la 2.
- **Contenido:** las 3 propiedades `featured`, con enlace a inventario completo.
- **Composición:** rejilla de 3 sobre fondo neutro, tarjeta rediseñada (§F). Con solo 3 tarjetas
  vale la pena **variar la escala**: primera a doble ancho, dos a un tercio — rompe la rejilla
  regular de 3 iguales que es marca de plantilla y aprovecha la foto de mejor calidad.
- **CTA:** enlace de texto **Ver las 7 propiedades disponibles** — el número concreto es una
  señal de transparencia y evita prometer un catálogo que no hay.
- **Móvil:** una columna, misma tarjeta.

### 3 · Zonas
- **Objetivo:** orientar a quien no conoce Costa Rica.
- **Contenido:** Guanacaste, La Fortuna, San Carlos. **Cada tarjeta muestra cuántas propiedades
  tiene**, dato que hoy se oculta y que ancla la expectativa antes del clic.
- **Composición:** se conserva la rejilla `1.25fr 1fr 1fr` (funciona bien). Se reduce el alto de
  500 px a ~420 px para que la foto de 1024 px no se estire, y se absorbe aquí el mensaje de
  Lifestyle en el encabezado.
- **CTA:** ninguno de sección — cada tarjeta es su propio CTA al listado filtrado.
- **Móvil:** una columna, 260 px de alto.

### 4 · Equipo y trayectoria ← **sección nueva, la de mayor retorno**
- **Objetivo:** resolver el bloqueador nº 1 de conversión. Poner cara, nombre e idiomas.
- **Contenido:** foto, nombre, cargo, **idiomas** y contacto directo de cada asesor; una línea de
  trayectoria y credenciales verificables. **Absorbe** aquí la promesa bilingüe/internacional que
  hoy flota sin firma en la banda internacional.
- **Composición:** retratos en formato contenido y consistente (no fotos grandes: la restricción
  de resolución aplica igual), con la nota de trayectoria como bloque tipográfico al lado.
- **CTA:** contacto directo por asesor. Sin CTA de sección.
- **Móvil:** carrusel horizontal con scroll-snap, o una columna si son 2–3 personas.
- **Depende de:** insumo bloqueante nº 2.

### 5 · Para propietarios
- **Objetivo:** captar el lado vendedor, que hoy solo existe como tarjeta `04` y una página vacía.
- **Contenido:** proposición breve + el proceso de venta real (rescatado del proceso genérico
  eliminado del home, reescrito con contenido de valoración/fotografía/posicionamiento).
- **Composición:** banda de contraste — el único cambio de fondo fuerte que queda en el home, en
  lugar de las 6 alternancias actuales.
- **CTA:** **Valorar mi propiedad** → `/vender`.
- **Móvil:** apilado, CTA a ancho completo.

### 6 · Contacto
- **Objetivo:** cerrar sin fricción, por el canal que prefiera el visitante.
- **Contenido:** formulario existente (`lead-form.tsx`, se conserva completo: honeypot,
  validación, consentimiento) **junto a los datos de contacto visibles**: teléfono, correo,
  WhatsApp y horario. Hoy no lo están ni aquí ni en la página de Contacto.
- **Composición:** dos columnas — formulario a la izquierda, contacto directo a la derecha.
- **CTA:** **Enviar consulta** (primaria) + WhatsApp (secundaria).
- **Móvil:** contacto directo **arriba** del formulario. Quien viene de móvil pulsa antes que escribe.

### Jerarquía de llamados a la acción

El home pasa de **7 CTAs compitiendo** (2 hero + buscador + intro + destacadas + lifestyle +
internacional + formulario) a una jerarquía de tres niveles:

| Nivel | Acción | Dónde aparece |
|---|---|---|
| **Primaria** | Ver propiedades / la propiedad | Hero, portafolio, cada tarjeta |
| **Secundaria** | WhatsApp | Hero, botón flotante persistente, cierre. **No en cada sección** |
| **Terciaria** | Formulario | Solo en el cierre |

Se añade un **botón flotante de WhatsApp** en todo el sitio (hoy solo existe la barra fija en la
ficha de propiedad). Eso permite **quitar** los CTAs de WhatsApp intermedios sin perder acceso —
la acción está siempre a un toque, sin repetirse en cada banda.

---

## E. Dirección visual

> **Los valores hex de marca están pendientes** (§Insumos). Lo que sigue define el **sistema de
> roles y las reglas que debe cumplir cualquier paleta**. Cuando lleguen logo y colores oficiales
> se sustituyen los valores; el sistema no cambia.

### Paleta — sistema de roles

| Rol | Función | Regla | Valor propuesto (provisional) |
|---|---|---|---|
| **Superficie base** | Fondo de todas las páginas | **Blanco casi puro.** El crema actual `#fffdf8`/`#f6f2ea` apaga la fotografía y es parte de la firma crema+terracota | `#ffffff` |
| **Superficie alterna** | Bandas de sección | Gris neutro muy leve, **sin amarillo** | `#f4f3f1` |
| **Tinta** | Texto | ≥ 12:1 sobre base | `#14181a` |
| **Tinta secundaria** | Texto de apoyo | ≥ 4.5:1 en todos los tamaños. El `--muted` actual ya cumple (6.9:1) | conservar `#4d5c57` o equivalente de marca |
| **Marca profunda** | **Color de acción**: botones, enlaces, estados activos | **Debe dar ≥ 4.5:1 con texto blanco.** El verde `--forest-deep #0d2924` actual da 12.4:1 | color primario del cliente |
| **Acento cálido** | **Dosis mínima**: badges, corazón de favorito, subrayados | Nunca fondo de botón ni de sección | derivado del logo |
| **Línea** | Reglas y bordes de campo | **≥ 3:1 con su fondo** (WCAG 1.4.11). El `--line-strong` actual da ≈1.5:1 y falla | `rgba(20,24,26,.32)` |

**Tres correcciones de contraste obligatorias, independientes de la marca:**

1. Blanco sobre `--terracotta #c7653d` = **3.92:1** → falla AA. Afecta al botón primario del hero,
   del formulario, de la barra de contacto y de los estados vacíos. Se resuelve moviendo la acción
   al color de marca profundo.
2. `--terracotta-deep` sobre `--sand` = **3.15:1** → falla AA. Se resuelve al eliminar Lifestyle.
3. Bordes de campo `--line-strong` sobre ivory ≈ **1.5:1** → falla 1.4.11. El campo es blanco
   sobre ivory (1.12:1), así que el borde es la única señal de dónde escribir.

**Regla de fondos:** de 6 alternancias a **3 superficies** — base, alterna y una única banda de
contraste (Para propietarios). El pie mantiene el fondo oscuro.

### Tipografía

Fraunces + Inter salen. No por calidad, sino por saturación: son el par por defecto del look
"editorial cálido" generado.

| Rol | Propuesta | Por qué |
|---|---|---|
| **Display** (H1, H2, títulos de propiedad) | **Newsreader** o **Instrument Serif** | Newsreader tiene tamaño óptico real y textura de publicación, no de plantilla. Instrument Serif es más afilado si el logo pide contraste alto |
| **Interfaz** (cuerpo, botones, datos, filtros) | **Archivo** o **Instrument Sans** | Grotescas neutras con buenos números tabulares — importa para precios y metrajes. Inter es la elección más genérica posible |

Ambas están en `next/font/google`: **el mecanismo de carga actual no cambia**
(`layout.tsx:2,10-20`), solo los nombres. Sin coste de rendimiento.

**Ajustes de escala:**
- El `h1` global llega a 84 px (`5.25rem`) mientras el botón está en 13.76 px: el salto es
  excesivo. Se comprime el techo a ~64 px y se sube el texto de interfaz a 15 px.
- **Los tokens `--text-xs` (12.48 px) y los badges (10.24 px) no escalan en móvil**: el body baja
  a 15 px (`globals.css:724`) pero los tokens son `rem` sobre raíz de 16 px. Resultado: badges de
  10 px y ubicaciones de 12.5 px en teléfono. Se sube el mínimo a 12 px para datos y 11 px para badges.
- Se eliminan los pesos no canónicos dispersos (620/650/680/720/730/740/750) y se fijan **tres**:
  400 display, 400/500 cuerpo, 600 acciones. Hoy hay siete pesos distintos sin sistema.

### Estilo fotográfico

Regla única y no negociable, derivada del límite de 1024 px:

> **Ninguna imagen se muestra a más de ~640 px de ancho renderizado en desktop.**

- Tarjeta de propiedad: 4:3 a ~400 px → 2.5× de densidad disponible. Se conserva.
- Tarjeta de zona: alto de 500 → **420 px**, para que el recorte no exija más píxeles de los que hay.
- Hero: se mantiene partido al 52 % → ~660 px en shell de 1280. En el límite; se acepta porque
  es una sola imagen y la mejor del set.
- **Heroes de páginas de info: se eliminan.** Hoy Nosotros, Invertir y Contacto reutilizan fotos
  del portafolio a media pantalla con un lavado de color encima (`globals.css:647-657`) — se ve
  exactamente como lo que es: relleno. Se sustituyen por un encabezado tipográfico limpio.
- Tratamiento: sin filtros de color de marca sobre foto. Recorte consistente, sombra sutil o
  ninguna, esquinas de 6 px (el `--radius-md` actual está bien).

### Espaciado

La escala actual (4/8/12/16/24/32/44/60/80/110) es correcta y **se conserva**. Dos ajustes:

- `--shell` de 1280 → **1200 px**. Con 3 tarjetas por fila, 1280 fuerza tarjetas anchas que
  exigen más resolución de la disponible.
- `.section-pad` de `clamp(64px, 8vw, 118px)` → `clamp(72px, 7vw, 104px)`. Con 6 secciones en vez
  de 10, el aire por sección puede ser algo menor sin que la página se sienta apretada.

### Tarjetas y botones

**Tarjeta de propiedad** (`property-card.tsx`, `globals.css:290-322`):
- Se elimina el borde + sombra + `translateY(-4px)` + escala de imagen `1.04` simultáneos. Cuatro
  efectos de hover a la vez es exceso de plantilla. Queda: **la imagen escala, nada más**.
- **Dos correcciones funcionales reales:** (a) `.property-card__tags` tiene `z-index:2` sin
  `pointer-events:none`, así que **un clic sobre el badge "Disponible" no navega**; (b) el enlace
  superpuesto cubre solo la imagen — clicar el cuerpo de la tarjeta no hace nada.
- Precio con números tabulares y peso alto: es el dato que más se compara.

**Botones:**
- `min-height` 50 → **48 px**, y **44 px mínimo garantizado en todos los objetivos táctiles**.
  Hoy `.locale-switch` mide ≈40×34, `.filter-chip` 34 y `.icon-button` 42.
- Se conservan las variantes existentes (`--dark`, `--light`, `--ghost-light`, `--outline`): el
  sistema está bien, cambia el color base.
- `translateY(-2px)` en hover: se conserva solo en botones, se retira de las tarjetas.

### Animación

`reveal.tsx` está bien hecho (IntersectionObserver propio, `prefers-reduced-motion` por partida
doble, `unobserve` tras revelar). **Se conserva el mecanismo**, se reduce el uso:

- Hoy `data-reveal` marca casi todas las secciones. Se limita a **portafolio y equipo**.
- `.stagger` solo escalona 4 hijos (`globals.css:772-774`); del quinto en adelante todos entran
  con delay 0. Con 3 destacadas no se nota, pero en similares y en el listado sí. Se corrige con
  `nth-child` genérico o se retira el escalonado.
- Se retiran las transiciones largas de imagen (0.7 s en zonas, 0.6 s en galería): a esa duración
  el movimiento se percibe como lentitud, no como elegancia. Máximo 0.3 s.

### Menú y pie

**Header:** de 5 enlaces a **4** (sale Destinos, §C-8). El comportamiento transparente→sólido tras
40 px (`site-header.tsx:32-37`) es correcto y se conserva. Correcciones:
- Objetivos táctiles a 44 px.
- **Trampa de foco en el menú móvil** — el lightbox la tiene, el menú no: con el panel abierto,
  tabular sale al contenido de fondo, que sigue visible detrás.
- El contador de favoritos **desaparece por completo en ≤760 px** (`globals.css`) aunque Favoritos
  sigue en el menú móvil. Se reubica en lugar de ocultarse.

**Pie:** se conserva la estructura de 4 columnas. Se añade el horario de atención (dato de
confianza que hoy no aparece en ninguna parte del sitio).

---

## F. Mejoras por página

### Inicio
Reestructura completa según §D. Archivos: `pages.tsx:40-209`, `globals.css` secciones 5–6.

### Listado de propiedades
- **Filtros de 9 a 5**: búsqueda, zona, precio, dormitorios, orden. `intent` pasa a chips
  visibles arriba (Vivienda / Lujo / Inversión) — la lógica ya existe y hoy solo llega por
  deep-link, sin control de UI.
- **Opciones generadas desde el inventario real**, no desde el catálogo de tipos: elimina de raíz
  los filtros que devuelven cero.
- El bloque sticky de filtros (`globals.css:464-469`) es visualmente pesado para 8 resultados:
  una fila en lugar de una rejilla de 7 columnas.
- **Añadir cierre**: es la única página sin CTA. Un bloque discreto de contacto al final.
- Archivos: `property-explorer.tsx`, `pages.tsx:213-231`.

### Detalle de propiedad
Es la página que más consulta genera y hoy tiene **tres datos** (dormitorios, baños, tipo).
- Con los datos técnicos (§Insumos nº 1) los datos clave pasan de 3 a 7 y **se activan solas** dos
  secciones ya construidas y hoy invisibles: **Amenidades** (`pages.tsx:348-357`) y **La zona**
  (`pages.tsx:359-374`). Sin datos nuevos, esta página no puede mejorar sustancialmente.
- **Asignar asesor**: el campo `agentId` existe (`content.ts:43`) y no se usa. El aside sticky hoy
  muestra el contacto genérico de la empresa. Poner cara y nombre en el punto exacto de decisión
  es la mejora de conversión más directa del sitio.
- **Mapa o referencia de ubicación**: hoy la ubicación es texto plano. Un mapa estático (imagen,
  sin JS de terceros) preserva el rendimiento y responde la primera pregunta del comprador
  internacional. Requiere confirmar la política de ubicación exacta.
- La barra fija de contacto funciona bien y se conserva.
- Archivos: `pages.tsx:290-427`, `content.ts`.

### Nosotros — máxima prioridad
De hero decorativo + un párrafo a la página que sostiene la confianza de todo el sitio: equipo con
fotos, nombres, cargos e idiomas; trayectoria y credenciales; cómo trabaja DreamUp con contenido
real. **Se elimina el hero de foto reutilizada** y se sustituye por encabezado tipográfico.
Archivos: `pages.tsx:454-459, 508-514`, datos nuevos en `content.ts`.

### Vender
De hero + formulario a una página con argumento: qué hace DreamUp por el propietario, el proceso
de venta (recibido del home con contenido real), qué necesita el propietario para empezar.
Archivos: `pages.tsx:448-453`.

### Servicios
**No existe** esta ruta. La función la cumplen hoy Invertir + Vender + Nosotros. **Recomendación:
no crearla.** Con 8 propiedades y sin equipo publicado, añadir una página más diluye. Si el
cliente la quiere, la vía correcta es reforzar Vender y Nosotros primero.

### Contacto — corrección crítica
Añadir teléfono, correo, WhatsApp y horario **visibles en el cuerpo**. Hoy la página de contacto
del sitio no muestra ningún dato de contacto. Archivos: `pages.tsx:460-465`.

### Invertir
Reescribir con contexto verificable o fusionar con Nosotros. Se retira la numeración `01–03`
(tercera lista numerada del sitio). Archivos: `pages.tsx:442-447, 500-506`.

### Destinos
Sale del menú; ruta con redirect a `/propiedades`. Archivos: `content.ts:413-436`,
`site-header.tsx:59-65`, `sitemap.ts`, `metadata.ts`.

### Favoritos
Corregir el parpadeo de hidratación (hoy siempre pinta vacío primero) y devolver el contador al
header móvil. Archivos: `favorites-grid.tsx`, `use-favorites.ts`, `globals.css`.

---

## G. Plan de implementación

### Fase 0 · Insumos bloqueantes
Sin trabajo de código. Reunir los materiales de §Insumos. **Las fases 2 y 3 no pueden completarse
sin ellos.**

### Fase 1 · Cambios rápidos de alto impacto
*Sin dependencias. Todo se puede hacer hoy y ya mejora el sitio.*

| Tarea | Archivos | Riesgo |
|---|---|---|
| Corregir los 3 fallos de contraste (§E) | `globals.css:8-26` | Bajo |
| Datos de contacto visibles en Contacto y en el cierre del home | `pages.tsx:460-465, 203-205` | Ninguno |
| Botón flotante de WhatsApp en todo el sitio | componente nuevo + `pages.tsx:26-36` | Bajo — cuidar que no tape la barra fija de la ficha |
| Retirar los eyebrows (dejar 3) | `pages.tsx` (~20 usos), `globals.css:152-157` | Bajo |
| Cambio de par tipográfico | `layout.tsx:2,10-20` | Bajo — revisar altura de línea en titulares |
| Filtros generados desde el inventario | `search-bar.tsx:49-51`, `property-explorer.tsx:155-158` | Bajo |
| Objetivos táctiles a 44 px + trampa de foco en menú móvil | `globals.css`, `site-header.tsx` | Bajo |
| `pointer-events` en badges + enlace en todo el cuerpo de la tarjeta | `property-card.tsx`, `globals.css:304` | Bajo |
| Configurar `LEADS_WEBHOOK_URL` | variable de entorno | **Alto si se omite: los leads se pierden** |

### Fase 2 · Reestructura del home y componentes principales
*Depende de: Fase 1 (tokens) + insumo nº 2 (equipo) para la sección 4.*

| Tarea | Archivos | Riesgo |
|---|---|---|
| Home de 10 a 6 secciones | `pages.tsx:40-209` | Medio — retirar también el CSS huérfano |
| Buscador integrado en el hero | `pages.tsx:52-78`, `search-bar.tsx`, `globals.css:224-277` | Medio — es la zona con más CSS específico |
| **Sección de equipo (nueva)** | componente + datos en `content.ts` | Medio — modelo de datos nuevo |
| Tarjeta de propiedad rediseñada | `property-card.tsx`, `globals.css:290-322` | Bajo — se usa en 4 sitios, verificar los 4 |
| Nosotros y Vender con contenido real | `pages.tsx:448-459` | Bajo |
| Destinos fuera del menú + redirect | `content.ts:413-436`, `site-header.tsx`, `sitemap.ts` | **Medio — tocar `routeSlugs` afecta rutas, sitemap, hreflang y metadata a la vez** |
| Sistema de fondos de 6 a 3 | `globals.css` secciones 5–6 | Bajo |

### Fase 3 · Fichas, listado y datos
*Depende de: insumo nº 1 (datos técnicos) e insumo nº 2 (asesores).*

| Tarea | Archivos | Riesgo |
|---|---|---|
| Cargar datos técnicos → activa Amenidades y La zona | `content.ts:14-44` | Bajo — el render ya está escrito y probado |
| Asignar asesor a cada propiedad | `content.ts:43`, `pages.tsx:385-392` | Bajo |
| Filtros de 9 a 5 + chips de intención | `property-explorer.tsx` | Medio — **la URL es la fuente de verdad: verificar que los deep-links existentes siguen resolviendo** |
| Cierre de contacto en el listado | `pages.tsx:213-231` | Ninguno |
| Mapa estático en la ficha | `pages.tsx`, imágenes nuevas | Bajo — sin JS de terceros |

### Fase 4 · Responsive, rendimiento y accesibilidad
*Depende de: fases 2 y 3 completas.*

| Tarea | Archivos | Riesgo |
|---|---|---|
| Corregir el orden invertido del hero móvil | `globals.css:707-721` | Bajo |
| Escalado tipográfico móvil (badges de 10 px, datos de 12.5 px) | `globals.css:28-37, 722-766` | Bajo |
| Revisar los 4 breakpoints tras la reestructura | `globals.css:680-766` | Medio — es donde más se acumula deuda |
| Reducir `data-reveal` y corregir `.stagger` | `pages.tsx`, `globals.css:769-785` | Bajo |
| Limpiar CSS huérfano y tokens muertos | `globals.css` | Bajo — con 785 líneas y 6 secciones eliminadas quedará bastante |
| Auditoría final de contraste y foco | todo | Bajo |
| Revisión legal de Privacidad | contenido | **Bloqueante para publicar** |

---

## H. Priorización final

### Imprescindible antes de lanzar

| Recomendación | Impacto | Esfuerzo |
|---|---|---|
| `LEADS_WEBHOOK_URL` configurada | **Alto** | Bajo |
| Datos de contacto visibles en Contacto | **Alto** | Bajo |
| Corregir el contraste del botón primario (falla AA) | **Alto** | Bajo |
| Botón flotante de WhatsApp | **Alto** | Bajo |
| Eliminar los filtros que devuelven cero | **Alto** | Bajo |
| Sección de equipo con caras y nombres | **Alto** | Medio |
| Home de 10 a 6 secciones | **Alto** | Medio |
| Datos técnicos de las 8 propiedades | **Alto** | Bajo (es carga de datos) |
| Revisión legal de Privacidad | **Alto** | Externo |

### Alto impacto, después del lanzamiento

| Recomendación | Impacto | Esfuerzo |
|---|---|---|
| Cambio de paleta y tipografía | **Alto** | Medio |
| Retirar los eyebrows | **Alto** | Bajo |
| Asesor asignado en cada ficha | **Alto** | Bajo |
| Buscador integrado en el hero | Medio | Medio |
| Nosotros y Vender con contenido | **Alto** | Medio |
| Tarjeta de propiedad rediseñada | Medio | Bajo |

### Segunda etapa

| Recomendación | Impacto | Esfuerzo |
|---|---|---|
| Mapa estático en la ficha | Medio | Bajo |
| Filtros de 9 a 5 con chips de intención | Medio | Medio |
| Destinos fuera del menú | Medio | Medio |
| Página de zona con contenido real | Medio | **Alto** (requiere redacción) |
| Corregir parpadeo de Favoritos | Bajo | Bajo |
| Limpieza de CSS y tokens muertos | Bajo | Bajo |
| Fotografía profesional nueva | **Alto** | **Alto** (externo) — desbloquearía una dirección visual distinta y mejor |

---

## Insumos bloqueantes

| # | Insumo | Bloquea | Sin él |
|---|---|---|---|
| 1 | **Logo y colores oficiales del cliente** (archivo o hex) | §E completa, fase 1–2 | El sistema de roles está definido pero los valores serían inventados |
| 2 | **Equipo**: foto, nombre, cargo, idiomas, teléfono directo | Home §4, Nosotros, asesor en ficha | La sección de mayor retorno no se puede construir |
| 3 | **Trayectoria y credenciales verificables** | Nosotros, home §4 | No se inventará ninguna cifra |
| 4 | **Datos técnicos** de las 8 propiedades (`area`, `lotArea`, `yearBuilt`, `parking`, `amenities`, `neighborhood`, `distances`) | Fase 3 | La ficha se queda en 3 datos y 2 secciones ya construidas siguen invisibles |
| 5 | **`LEADS_WEBHOOK_URL`** | Lanzamiento | Los leads del formulario se pierden |
| 6 | **Confirmar `gerencia@duphomes.com`** vs. el dominio `dreamupproperties.com` (`site.ts:18`) | Pie, contacto, privacidad | Riesgo de publicar un correo incorrecto |
| 7 | **Confirmar inventario**: ¿siguen disponibles y a ese precio las 7 propiedades? ¿Se mantiene publicada la vendida? | Lanzamiento | Riesgo comercial |

---

## Verificación

Sin pruebas automatizadas en el proyecto. Al implementar cada fase:

1. `npm run dev` → recorrer las 20 rutas estáticas en **es** y **en**.
2. `npm run build` — con `dynamicParams = false`, cualquier ruta que se rompa al tocar
   `routeSlugs` **falla en build**, no en producción. Es la red de seguridad principal.
3. `npm run typecheck` y `npm run lint`.
4. Responsive en **375 / 768 / 1280 / 1920** — los 4 breakpoints son todos `max-width`, así que
   el orden de verificación importa.
5. Navegación completa por teclado: menú móvil (trampa de foco nueva), lightbox, filtros, formulario.
6. Contraste de cada par color/fondo nuevo contra 4.5:1 (texto) y 3:1 (bordes de campo).
7. Enviar el formulario con `LEADS_WEBHOOK_URL` configurada y confirmar que el lead llega.
8. Verificar que los deep-links de filtro existentes (`?region=`, `?intent=luxury`, `?max=`)
   siguen resolviendo tras tocar `property-explorer.tsx`.
