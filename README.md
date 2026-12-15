# Schaufensterwerk (web local, sin publicar)

Estático, URLs limpias (carpeta/index.html, hrefs absolutos con barra final): `/`, `/leistungen/`, `/was-wir-pruefen/`, `/vorgehen/`, `/betreuung/`, `/beispiele/`, `/faq/`, `/kontakt/`, `/impressum/`, `/datenschutz/` + `404.html` en la raíz. `style.css`, fuentes locales, sin recursos externos. Único JS: `form.js` (formulario de Kontakt -> mailto, sin cookies ni servicios). `sitemap.xml`, `robots.txt`, canonical por página. Capturas en `capturas/` (1280 y 375 de todas, 768 de portada y beispiele).

## Decisiones de diseño
- Sistema propio, distinto de Elektro (Alegreya/Archivo, óxido) y Gasthaus (Newsreader/Work Sans, vino): **Hanken Grotesk** (titulares y texto, peso 500, tracking cerrado) + **Source Serif 4** (entradillas y numerales en cursiva). Ambas OFL, con LICENSE en `fonts/`.
- Paleta fría de un solo matiz: papel gris verdoso `#ECEEE9`, tinta `#12161A`, un acento ultramar `#2336C8` (botones, números, rótulo del escaparate, "werk" del wordmark). Una sección oscura por página como máximo.
- Motivo: alzado de escaparate con cotas en línea fina (SVG inline). Aparece 2 veces: portada (con un marco de página dentro del cristal) y 404 (escaparate vacío, "Hier ist nichts ausgestellt").
- Rejilla de 12 columnas, composición asimétrica (4/8, 5/7), texto en 62ch, filetes de 1 px en vez de tarjetas, números en cursiva serif en vez de iconos. Microinteracciones: subrayado que engrosa, botón que se invierte, menú que atenúa los demás.
- Textos: sin precios, sin KI/AI, sin "unser Team", sin cifras ni referencias, sin "DSGVO-konform", sin guiones largos ni comillas.
- Dirección postal solo en Impressum y Datenschutz (no en pie, portada ni contacto).

## Ampliación (14/12/2026, 2.ª ronda: web «rica e institucional»)
- Páginas nuevas: Was wir prüfen (15 puntos en 6 grupos A a F, casillas dibujadas como SVG de fondo, leyenda de 3 estados), Betreuung (4 tareas con icono de línea + tabla «Wem gehört was» + Technische Standards), Beispiele (4 mockups CSS, laptop + móvil, negocios ficticios rotulados), FAQ (10 preguntas), Kontakt con formulario. Portada y Leistungen ampliadas (Eckdaten, teaser de la prueba, 5 pasos con regla de medir, franja de ejemplos, banda de estándares, extracto de FAQ, sectores con plano de página dibujado).
- Composición: secciones alternan claro / medio / oscuro / ultramar (bloque de cierre de contacto en cada página). Pie oscuro con navegación completa y dirección postal solo en pie y Impressum.
- Sin JS salvo `form.js`; sin degradados decorativos (la regla de medir usa líneas repetidas); sin sombras.
- Mockups: `Musterhaus Tischlerei`, `Restaurant Beispielhof`, `Zahnarztpraxis Mustermann`, `Papeterie Musterfeld`; direcciones «Musterstraße», 00000 Musterstadt; sin precios; aviso «Beispielentwurf, fiktiver Betrieb» en cada uno y banda visible en /beispiele/.
- Herramientas fuera del repo: `/home/timhe/negocios/abzug/crawl_schaufensterwerk.py` (crawler stdlib; se prueba con `python3 -m http.server`). `LINKS.txt` (resultado) está en `.gitignore`: NO publicar. Última pasada: 11 páginas, 299 enlaces/recursos internos, 35 anclas, 0 rotos.
- Todos los CTA de Anfrage usan mailto con asunto y cuerpo prellenado (Name, Betrieb, Website-Adresse, Telefon).

## Compromisos de negocio implícitos en el texto: TIM DEBE CONFIRMAR
1. Propiedad: la web terminada es del cliente; textos e imágenes suyos; al terminar la Betreuung recibe la web con todo el contenido (FAQ, Betreuung).
2. Dominio: siempre a nombre del cliente (registrado con él como titular o transferido a él) y sigue siendo suyo al cancelar.
3. Cancelación: Laufzeit y Kündigungsfrist de la Betreuung por escrito antes de empezar.
4. Presupuesto: Angebot escrito previo con Umfang, Zeitplan y Kosten (también de la Betreuung). Se dice que el borrador «verpflichtet zu nichts»; NO se dice que sea gratis: decidir si el borrador es gratuito.
5. Plazos orientativos: análisis en pocos días laborables, borrador normalmente en una semana tras recibir el material, publicación pocos días tras la aprobación; respuesta «zeitnah».
6. Hosting «en Alemania» para las webs de clientes. OJO: ESTA web está en GitHub Pages (EE. UU.); no se afirma nada sobre ella, pero confirmar proveedor alemán real antes de vender.
7. Cambios «auf Zuruf» incluidos en la Betreuung (pequeños); no hay CMS de autoservicio en la oferta estándar (FAQ lo dice); cambios grandes se hablan antes.
8. Updates y «feste Ansprechperson» (Tim); sin Hotline ni sistema de tickets.
9. Estándares técnicos descritos como principios de diseño, no como garantías legales; «barrierearm», no «barrierefrei»; la afirmación «keine Dienste von Dritten, die Cookies setzen, keine externen Schriften» debe cumplirse en cada web entregada.
10. La Prüfliste (15 puntos) y la Auswertung de 3 estados es el entregable de la Analyse: hay que producirla de verdad. No es asesoría legal (RDG).

## Tiempo
Inicio `date +%s` en scratchpad (t0); 1.ª ronda ~350 s. Ampliación: ver cifra al final de este fichero.

## Autocrítica (ampliación)
Ronda 1: casillas y mockups OK pero los mockups de laptop recortaban contenido y el aviso del mockup de Einzelhandel heredaba colores de las teselas; `ol` mostraba números por defecto; cabecera de Prüfen desordenada por la figura; textos oscuros con contraste bajo en `.small`; «E-Mail» partido en dos líneas (guion no separable). Corregido.
Ronda 2 (lista negra): sin filas de 3 tarjetas con icono (iconos en lista con filetes alternando lado), sin degradados decorativos, sin sombras, sin «Willkommen», sin cifras de clientes; grep de KI/AI, «DSGVO-konform», guiones largos, comillas y precios: 0 resultados en las páginas nuevas.

## Sigue flojo
- Sin fotografía real; los mockups usan mucho texto pequeño y, en móvil, son casi ilegibles (son miniaturas).
- La portada y algunas páginas siguen siendo largas y de texto; para «empresa consolidada» faltan pruebas reales (clientes, casos), que NO se inventan.
- Sin probar en Safari/Firefox; contraste revisado a ojo y por valores.
- `details` del FAQ en portada: el contenido cerrado no aparece en las capturas.
- Plano de página de cada sector es genérico; el texto de sectores no está revisado por un profesional de cada rama.
- Afirmaciones de Datenschutz/Impressum de la 1.ª ronda siguen sin verificar (lista original abajo).

## Afirmaciones a confirmar o verificar por Tim (NO verificadas)
Datenschutz:
1. Que GitHub Inc. esté certificado en el EU-US Data Privacy Framework y que ofrezca SCC; la frase está redactada con condicional.
2. La dirección de GitHub (88 Colin P. Kelly Jr. Street, San Francisco) viene del encargo; comprobarla en su aviso legal.
3. Que GitHub Pages registre IP, hora, página y navegador (descripción genérica, no contrastada con su documentación).
4. Brevo (Sendinblue SAS, París), Google Ireland Limited y Forward Email como encargados: comprobar que hay contrato de encargo (Art. 28) con cada uno. Forward Email no tiene ubicación indicada; verificar dónde está.
5. Plazos de conservación (hasta fin de conversación / hasta oposición) y la lista de bloqueo mínima: decide Tim que sea así de verdad.
6. Que la AEPD sea la autoridad competente (titular en España; correcto salvo que se determine otra) y su dirección C/ Jorge Juan 6, 28001 Madrid.
7. Riesgo aparte: el correo frío B2B en Alemania está limitado por el § 7 UWG; la base Art. 6.1.f RGPD no lo resuelve. Consultar con la gestoría o un abogado.
Impressum:
8. Marcados con comentario `A CONFIRMAR` (alta/epígrafe pendiente de gestoría): bloque del titular con Handelsname y USt-IdNr. Revisar también si procede indicar teléfono y la ausencia de registro mercantil.
Web:
9. Compromisos implícitos en el texto: que el borrador se muestre en una dirección privada, que se hable de Domain/Zeitplan/Kosten antes de empezar, que Laufzeit y Kündigung se pacten por escrito, que haya "eine feste Ansprechperson".
10. Los textos de Analyse mencionan comprobar Pflichtangaben; se aclara que no es asesoría legal (RDG/UWG).

Tiempo total de la ampliación: ~16 min (date +%s inicio/fin).
