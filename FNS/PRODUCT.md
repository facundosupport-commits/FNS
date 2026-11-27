# PRODUCT.md — FNS

> Contexto de producto para Impeccable. Todo sale del contenido actual del sitio y del README.
> Lo marcado con **(confirmar)** es una suposición razonable: corregilo si no es así.

## Qué es
FNS es una marca personal de diseño y desarrollo de soluciones digitales: páginas web, tiendas online, sistemas de gestión y automatizaciones con IA.

## Superficie
Landing comercial de una sola página (HTML, CSS y JS estático, sin build ni frameworks), publicada en GitHub Pages y lista para Cloudflare Pages.
**Modo: Persuade.** El visitante decide si pide un presupuesto; el diseño es parte del producto que se vende.

## Para quién
Emprendimientos, comercios y empresas que necesitan presencia digital, ventas online o herramientas para ordenar su operación. **(confirmar)** Principalmente clientes de Argentina, por el idioma (es-AR) y el contacto por WhatsApp.

## Objetivo de la página
Que el visitante envíe una consulta, ya sea por el formulario (Formspree) o por WhatsApp. Todos los botones principales llevan a `#contacto`.

## Servicios
1. Páginas web institucionales (sitios, landing pages, páginas para profesionales)
2. Tiendas online y catálogos (carrito, medios de pago, WhatsApp)
3. Sistemas de gestión y paneles (inventario, pedidos, sistemas a medida)
4. Integraciones y automatizaciones con IA

## Voz y tono
- Español rioplatense, trato de vos ("Tenés una idea", "Contame", "Escribinos").
- Directo, concreto, sin jerga técnica en los titulares.
- **FNS habla como una sola persona**: primera persona del singular ("Diseño", "Escucho", "Contame"). Nunca "nosotros".
- Los textos ya están en singular ("Diseño", "Escucho", "Contame"). Las invitaciones conjuntas ("Hablemos", "Hagámosla realidad") se mantienen: incluyen al cliente.

## Reglas de contenido (no negociables)
- No inventar clientes, testimonios ni métricas. Los proyectos de la sección Proyectos son **conceptos de diseño** y deben seguir etiquetados como "PROYECTO CONCEPTUAL" hasta que haya trabajos reales ("PROYECTO REAL").
- Los datos de contacto viven solo en `js/config.js`.
- Redes (Instagram, LinkedIn) y correo están vacíos: no mostrar enlaces falsos.

## Restricciones técnicas
- Sin React, Next.js ni dependencias de build.
- Sin GSAP: las animaciones usan CSS e IntersectionObserver, para mantenerlo liviano.
- Debe funcionar con doble clic en `index.html`.
- Respetar `prefers-reduced-motion`.

## Principios de diseño
- Oscuro, tecnológico y sobrio: transmite oficio de desarrollo, no plantilla genérica.
- La web es la mejor muestra de lo que FNS vende: debe ser rápida, accesible y pulida en celular.
- El movimiento acompaña (entradas, parallax suave), nunca estorba la lectura ni el contacto.

## Decisiones confirmadas
- **Dominio:** no hay dominio propio por ahora; el sitio se sirve desde https://facundosupport-commits.github.io/FNS/. Las etiquetas `og:url` y `og:image` usan esa URL y hay que actualizarlas si se suma un dominio.
- **Imagen para compartir:** `assets/images/og.png` (1200×630), con el logo sobre el fondo oscuro y la bajada "Diseño y desarrollo de soluciones digitales".
- **Proyectos reales:** llegarán en unas semanas. Hasta entonces los conceptuales se quedan, con su etiqueta "PROYECTO CONCEPTUAL". El dueño los reemplazará después, así que no hay que tocar esa sección ni inventar contenido.
- **Voz:** una sola persona (singular).
