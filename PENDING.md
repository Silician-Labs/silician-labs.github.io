# Pendientes

Lo que falta para que la web de Silician Labs esté completa. Marcar cada ítem al terminarlo.

## Antes de publicar la primera app

- [ ] **Páginas de privacidad y soporte por app.** Google Play y App Store Connect piden una URL
      de política de privacidad y una de soporte para cada app. Crear una ruta por app (por
      ejemplo `src/pages/apps/<slug>/privacidad.astro` y `soporte.astro`) con los datos que
      recolecta esa app, los servicios con los que los comparte y cómo pedir el borrado de la
      cuenta. Estas URLs quedan registradas en las tiendas: no moverlas después de publicarlas.
- [ ] **Apps reales en `src/content/projects/`.** Las tres entradas actuales son plantillas con
      `draft: true`. Completar nombre, descripción, plataformas, capturas y links, y pasar
      `draft` a `false`.

## Contacto

- [ ] **Clave de Web3Forms.** Crear la clave en [web3forms.com](https://web3forms.com) con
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

## Más adelante

- [ ] **Dominio propio.** Comprarlo, configurarlo en GitHub Pages (Settings > Pages > Custom
      domain), actualizar `site` en `astro.config.mjs`, el `Sitemap` de `public/robots.txt` y
      las URLs cargadas en las tiendas.
