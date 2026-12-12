# Pendientes

Lo que falta para que la web de Silician Labs esté completa. Marcar cada ítem al terminarlo.

## Antes de publicar la primera app

- [x] **Política de privacidad de Commander Finder.** `src/pages/apps/commander-finder/privacy.astro`
      (inglés, https://silicianlabs.com/apps/commander-finder/privacy/) y su versión en
      español en `src/pages/es/apps/commander-finder/privacy.astro`.
- [ ] **Página de soporte de Commander Finder.** App Store Connect pide una URL de soporte.
      Crear `src/pages/apps/commander-finder/support.astro` y su versión en
      `src/pages/es/apps/commander-finder/support.astro`.
- [ ] **Páginas de privacidad y soporte para cada app nueva.** Por cada app, crear
      `src/pages/apps/<slug>/privacy.astro` y `support.astro`, con su versión en `src/pages/es/`,
      con los datos que recolecta esa app, los servicios con los que los comparte y cómo pedir
      el borrado de la cuenta. Estas URLs quedan registradas en las tiendas: no moverlas después
      de publicarlas.
- [ ] **Apps reales en `src/content/projects/`.** Las tres entradas actuales son plantillas con
      `draft: true`. Completar nombre, descripción, plataformas, capturas y links, y pasar
      `draft` a `false`.

## Contacto

- [x] **Clave de Web3Forms.** Crear la clave en [web3forms.com](https://web3forms.com) con
      `silicianlabs@gmail.com` y cargarla en GitHub como variable del repositorio
      `PUBLIC_WEB3FORMS_KEY` (Settings > Secrets and variables > Actions > Variables).
      Mientras falte, la web muestra el email en lugar del formulario.
- [ ] **Mejorar el aviso sin clave.** Hoy el estado sin clave de `ContactForm.tsx` es una
      línea de texto suelta dentro de la caja del formulario, y se ve vacío. Darle un título
      ("Escribinos"), un texto corto y un botón grande con el email en el estilo retro de la web.

## SEO y redes

- [ ] **Imagen para compartir.** Crear `public/og.png` (1200×630) y agregar en
      `src/layouts/Base.astro` las etiquetas `og:image`, `og:image:width`, `og:image:height`,
      `og:image:alt` y `twitter:image`, y pasar `twitter:card` a `summary_large_image`.
- [ ] **Ícono para iOS.** Agregar `public/apple-touch-icon.png` (180×180) y su
      `<link rel="apple-touch-icon">` en `Base.astro`.

## Mejoras opcionales

- [ ] **Precargar fuentes.** Precargar los `woff2` de Space Grotesk 700 e IBM Plex Mono 400, o
      pasar a la Fonts API de Astro, para evitar el salto del título al cargar.
- [ ] **Formulario sin React.** Reemplazar la isla de React por un formulario de Astro con un
      `<script>` que haga el mismo `fetch`. Ahorra unos 55 KB de JavaScript.

## Dominio propio: `silicianlabs.com`

Decidido: se compra en Porkbun ($11.81/año, renueva al mismo precio, privacidad WHOIS gratis).
Solo el dominio: sin el pack con `.net`, sin hosting y sin email pago.

- [x] **Comprar `silicianlabs.com` en Porkbun** con renovación automática activada.
- [x] **DNS para GitHub Pages** en Porkbun: cuatro registros `A` del dominio raíz a
      `185.199.108.153`, `185.199.109.153`, `185.199.110.153` y `185.199.111.153`, y un `CNAME`
      de `www` a `silician-labs.github.io`.
- [x] **Verificar el dominio en la org** Silician-Labs (Organization settings > Pages > Add a
      domain), con el registro `TXT` que indica GitHub.
- [x] **Configurar el dominio en el repo** (Settings > Pages > Custom domain) y activar
      "Enforce HTTPS" cuando aparezca (puede tardar hasta 24 horas).
- [x] **Actualizar el sitio:** `site` en `astro.config.mjs` y el `Sitemap` de `public/robots.txt`.
- [x] **Reenvío de email** en Porkbun: `hello@silicianlabs.com` y `support@silicianlabs.com` (inglés como idioma oficial) →
      `silicianlabs@gmail.com`. Es solo para recibir: las respuestas se mandan desde
      `silicianlabs@gmail.com`.
- [ ] **Actualizar las URLs cargadas en las tiendas** (privacy policy y soporte de cada app).
