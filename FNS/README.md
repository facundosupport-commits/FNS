# FNS — Web comercial

Sitio estático (HTML + CSS + JS, sin build). Sin GSAP: las animaciones usan CSS e IntersectionObserver para mantenerlo liviano.

## Abrir localmente
Doble clic en `index.html`, o desde la carpeta: `python3 -m http.server 8000` y abrí http://localhost:8000.

## Subir a GitHub y publicar
1. Creá un repositorio en GitHub y subí todo el contenido de esta carpeta (en la raíz del repo).
2. **GitHub Pages:** Settings → Pages → Source: *Deploy from a branch* → rama `main`, carpeta `/ (root)`.
3. **Cloudflare Pages:** conectá el repo, sin comando de build y con directorio de salida `/`.

## Qué configurar (`js/config.js`)
- `formEndpoint`: ya apunta a tu Formspree. Confirmá en Formspree que el formulario esté asociado a tu correo y activado.
- `whatsapp`: cargado como `5492657637552` a partir de 2657-637552 (verificá que sea correcto).
- `instagram`, `linkedin`, `email`: vacíos; los enlaces se muestran en el footer cuando los completes.

## Personalizar
- Colores y tipografías: variables al inicio de `css/styles.css`.
- Proyectos reales: copiá un `<article class="p">` en la sección `#proyectos` y cambiá la etiqueta a "PROYECTO REAL". No inventes clientes ni métricas.
- Logo: `assets/logo/fns.svg` (también se usa como favicon). La imagen para compartir en redes es `assets/images/og.png` (1200×630). En `index.html`, las etiquetas `og:url` y `og:image` llevan la URL completa de GitHub Pages: si más adelante tenés dominio propio, cambialas ahí.
