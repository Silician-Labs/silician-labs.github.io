# Silician Labs — sitio web

Landing de Silician Labs: estudio de software (apps móviles, aplicaciones web y sitios).
Estética retro de escritorio de los 90 con `#007FFF` como primario.

## Stack

- [Astro 7](https://astro.build): HTML estático, sin JS salvo en las islas.
- React 19 solo para el formulario de contacto (`client:visible`).
- CSS plano con variables. Los tokens de marca están en `src/styles/global.css`.
- Fuentes autoalojadas con `@fontsource` (Space Grotesk + IBM Plex Mono, subset latin).

## Requisitos

- Node **22.23.4 o superior** (lo exige Astro 7). El proyecto fija `v22.24.0` en `.nvmrc`.

## Comandos

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # genera dist/
npm run preview   # sirve dist/ localmente
```

## Estructura

```
src/
├── styles/global.css        # tokens (colores, fuentes, bordes, sombras) + .btn, .tag
├── layouts/Base.astro       # <head>, SEO y Open Graph
├── pages/index.astro        # arma la página
├── components/
│   ├── Window.astro         # ventana retro reutilizable (barra + contenido)
│   ├── Header.astro         # barra de título + menú
│   ├── Hero.astro
│   ├── Device.astro         # ilustración SVG del hero
│   ├── Services.astro       # lee src/data/services.ts
│   ├── Projects.astro       # lee la colección "projects"
│   ├── HowWeWork.astro
│   ├── Contact.astro
│   ├── ContactForm.tsx      # isla React → Web3Forms
│   └── Footer.astro
├── data/services.ts
├── content.config.ts        # esquema de la colección "projects"
└── content/projects/*.md    # una app por archivo
```

## Agregar o editar una app del portfolio

Creá o editá un `.md` en `src/content/projects/`:

```md
---
code: EXP-04
name: Padel UY
status: EN PRUEBAS          # EN DESARROLLO | EN PRUEBAS | PUBLICADA | PRÓXIMAMENTE
platforms: ["iOS", "Android"]
summary: Encontrá y sumate a partidos de pádel en Uruguay.
order: 4
screenshot: ./capturas/padel-uy.png   # opcional, ruta relativa al .md
links:
  googlePlay: https://play.google.com/store/apps/details?id=...
draft: false               # true = no se publica
---
```

Si falta un campo o tiene un valor inválido, el build falla con un error claro (zod).

## Formulario de contacto

1. Creá una clave gratis en [web3forms.com](https://web3forms.com) con el email donde querés recibir los mensajes.
2. Copiá `.env.example` a `.env` y completá `PUBLIC_WEB3FORMS_KEY`.
3. En GitHub, cargá la misma clave como variable del repositorio `PUBLIC_WEB3FORMS_KEY`
   (Settings > Secrets and variables > Actions > Variables). El workflow de deploy la lee de ahí.

## Pendientes

- [x] Dominio en `astro.config.mjs` (`site`): `https://silician-labs.github.io`.
- [x] Email en `src/components/Contact.astro`: `silicianlabs@gmail.com`.
- [ ] Clave de Web3Forms (ver "Formulario de contacto").
- [ ] Nombre, descripción y capturas de cada app en `src/content/projects/`.
- [ ] Imagen Open Graph (`public/og.png`, 1200×630) y su `<meta property="og:image">` en `Base.astro`.

## Deploy

Se publica en GitHub Pages, en https://silician-labs.github.io, con el workflow
`.github/workflows/deploy.yml` (acción oficial `withastro/action`). Cada push a `main`
compila y despliega el sitio. En Settings > Pages, la fuente tiene que ser **GitHub Actions**.
