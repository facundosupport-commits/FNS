# DESIGN.md — FNS

> Documentación del sistema visual **tal como está hoy**, tomada de `css/styles.css` e `index.html`.
> Si cambia el CSS, actualizá este archivo.

## Mundo visual
Interfaz oscura de estilo "dev studio": fondo casi negro azulado, superficies apiladas con bordes finos, un acento violeta-azul en degradé y un resplandor violeta detrás del hero. Los mockups de ventanas (hero y proyectos) son compuestos con CSS, sin imágenes.

## Color (variables en `:root`)
| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#0b0c10` | Fondo de página, fondo de tarjetas de proyecto e inputs |
| `--s1` | `#12141b` | Secciones `.alt`, formulario, base de tarjetas |
| `--s2` | `#1a1d27` | Tarjetas, ventanas del hero, mockups |
| `--tx` | `#f4f5f8` | Texto principal |
| `--mu` | `#a3a9bd` | Texto secundario, navegación |
| `--ac` | `#6d4aff` | Acento primario (violeta) |
| `--ac2` | `#4f8cff` | Acento secundario (azul), segundo extremo del degradé |
| `--hi` | `#b3a3ff` | Eyebrows, números, enlaces de tarjeta, foco |
| `--ln` | `#262a38` | Bordes y divisores |

Degradé de marca: `linear-gradient(135deg, --ac, --ac2)` en botones, barras y logo.
Semánticos puntuales: verde `#1f9d57` (botón WhatsApp), `#5ee59a` (éxito), `#ff6b7a` / `#ff8a96` (error), `#3ddc84` (punto "pedido nuevo").
El mockup de cafetería usa marrones (`#c98b4a` → `#7a4a22`) como excepción deliberada.

## Tipografía
- **Títulos:** Bricolage Grotesque (pesos 500, 700 y 800; eje óptico 12–96), `line-height:1.05`, `letter-spacing:-.025em`.
- **Cuerpo:** DM Sans (400, 500, 700), `line-height:1.6`.
- Escala fluida:
  - `h1`: `clamp(2.6rem, 6.4vw, 5.2rem)`, peso 800
  - `h2`: `clamp(1.9rem, 4vw, 3.1rem)`, peso 700, máx. 20ch
  - `h3`: 1.25rem, peso 700
  - `.lead`: 1.12rem, color `--mu`, máx. 56ch
- Eyebrow: 0.78rem, peso 700, mayúsculas, `letter-spacing:.14em`, color `--hi`.
- Fuentes cargadas desde Google Fonts con `display=swap`.

## Layout y espaciado
- Contenedor `.wrap`: `min(1160px, 100% - 40px)`, centrado.
- Secciones `.sec`: padding vertical `clamp(70px, 10vw, 130px)`; `.alt` alterna fondo `--s1` con bordes arriba y abajo.
- Header fijo de 68px; `scroll-padding-top:72px`.
- Hero: grilla `1.1fr / .9fr`, alto `100svh`.
- Servicios: grilla de 6 columnas con composición asimétrica (4+2 / 2+4); en ≤900px pasa a 2 columnas y en ≤560px a 1.
- Proyectos: `auto-fit, minmax(250px, 1fr)`. Proceso: 4 columnas, luego 2 y luego 1.
- Breakpoints: 900px, 760px (aparece el menú hamburguesa), 560px.
- Radios: 12px (botones), 14–20px (tarjetas, formulario), 99px (píldoras).

## Componentes
- **Botón `.btn`:** degradé de marca, radio 12px, alto mínimo 48px (`.btn-sm` 40px). Variantes `.ghost` (borde `--ln`) y `.wa` (verde). Hover (solo con puntero fino): sube 2px con sombra violeta. `:active` escala a .97.
- **Header:** transparente arriba; al pasar 24px de scroll toma fondo semitransparente con `backdrop-filter:blur(14px)` y borde inferior.
- **Tarjeta de servicio `.card`:** degradé `--s2→--s1`, borde `--ln`, radio 20px, mini visualización `.viz` con barras, número, título, descripción, píldoras de ítems y enlace "Consultar →" que preselecciona el servicio en el formulario.
- **Tarjeta de proyecto `.p`:** mockup CSS + etiqueta `.tag` ("PROYECTO CONCEPTUAL"), título y descripción corta.
- **Proceso `.steps`:** 4 pasos con círculos numerados sobre una línea que se rellena con el scroll (`--p`).
- **Diferenciales `.dif`:** lista de 6 ítems con un rombo en degradé como viñeta.
- **Formulario:** grilla de 2 columnas, inputs de 48px de alto, foco con borde `--ac` y halo violeta, errores en línea (`small`) con `aria-invalid`, campo trampa `_gotcha` oculto, estado de envío en `role="status"`.
- **Logo:** monograma "FNS" en trazo cuadrado, con la "N" en degradé (`assets/logo/fns.svg`, también usado como `favicon.svg`).

## Movimiento
- Curva de salida compartida: `--eo: cubic-bezier(.23, 1, .32, 1)`.
- **Hero:** el título entra palabra por palabra (`rise`, 800ms, escalonado 70ms); los mockups flotan en bucle (`float`, 7s) y reaccionan al puntero (parallax de ~14px, solo con `hover:hover` y `pointer:fine`); las barras y líneas de código crecen al cargar.
- **Revelado en scroll:** `[data-r]` entra con fade y 16px de desplazamiento vía IntersectionObserver, con retraso escalonado de 60ms (ciclo de 4).
- **Hover:** tarjetas suben 4px y cambian el borde a `--ac`.
- **`prefers-reduced-motion`:** apaga animaciones y parallax, y deja las transiciones en 0.15s.

## Accesibilidad ya presente
Enlace "Saltar al contenido", `:focus-visible` con contorno `--hi`, objetivos táctiles de 44–48px, `aria-expanded` en el menú, `aria-live` en el estado del formulario, `lang="es-AR"`.

## Decisiones a mantener
- Sin imágenes raster: los visuales son CSS y SVG.
- Un solo acento (violeta → azul); no sumar más colores de marca.
- Contenido y datos de contacto fuera del CSS/JS de presentación (`js/config.js`).
