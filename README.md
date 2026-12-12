# Silician Labs — sitio web

Landing de Silician Labs: estudio de software (apps móviles, aplicaciones web y sitios).
Diseño "engineering pad": papel cuadriculado y dibujo técnico en birome azul, con `#007FFF` como
primario (ver [DESIGN.md](DESIGN.md)).

## Stack

- [Astro 7](https://astro.build): HTML estático, sin JS salvo en las islas.
- React 19 solo para el formulario de contacto (`client:idle`).
- CSS plano con variables. Los tokens de marca están en `src/styles/global.css`.
- Fuentes autoalojadas con `@fontsource` (Barlow Semi Condensed, Barlow y Architects Daughter,
  subset latin).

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
├── styles/global.css        # tokens (colores, papel, fuentes, líneas) + .btn, .hand
├── i18n/
│   ├── index.ts             # idiomas, idioma por defecto y helpers de rutas
│   └── ui.ts                # todos los textos de la interfaz, en inglés y en español
├── layouts/
│   ├── Base.astro           # <head>, SEO, Open Graph y hreflang
│   └── Page.astro           # la hoja: borde de dibujo, header, main y footer
├── pages/
│   ├── index.astro          # home en inglés (/)
│   ├── apps/commander-finder/privacy.astro   # política de privacidad en inglés
│   └── es/                  # las mismas páginas en español (/es/...)
├── components/
│   ├── HomePage.astro       # arma la home (la usan / y /es/)
│   ├── LegalDocument.astro  # hoja con tipografía para textos legales
│   ├── Header.astro         # rótulo superior: marca, menú y selector de idioma
│   ├── Hero.astro           # título, dibujos SVG (app, web app, sitio) y selector
│   ├── Services.astro       # lista de piezas (tabla)
│   ├── Projects.astro       # lee la colección "projects"
│   ├── HowWeWork.astro      # notas generales, numeradas como las del dibujo
│   ├── Contact.astro
│   ├── ContactForm.tsx      # isla React → Web3Forms
│   └── Footer.astro         # cuadro de rótulo
├── content.config.ts        # esquema de la colección "projects"
└── content/projects/*.md    # una app por archivo
```

## Idiomas

El sitio está en inglés (idioma por defecto, sin prefijo en la URL) y en español (bajo `/es/`),
con el i18n nativo de Astro (`i18n` en `astro.config.mjs`).

- **Textos de la interfaz:** están en `src/i18n/ui.ts`. Agregá cada texto nuevo primero en `en`
  y después en `es`. Si falta una traducción, `npm run check` falla.
- **Páginas nuevas:** creá la versión en inglés en `src/pages/` y la versión en español en la
  misma ruta dentro de `src/pages/es/`. Cada página tiene que existir en los dos idiomas, porque
  el selector de idioma y las etiquetas `hreflang` enlazan siempre a la otra versión.
- **Textos largos** (como las políticas de privacidad): van escritos directamente en cada página,
  uno por idioma.

## Agregar o editar una app del portfolio

Creá o editá un `.md` en `src/content/projects/`. `name` y `summary` van en inglés; `name_es` y
`summary_es` son opcionales y, si faltan, la versión en español usa el texto en inglés:

```md
---
code: EXP-04
name: Padel UY
status: IN TESTING          # IN DEVELOPMENT | IN TESTING | PUBLISHED | COMING SOON
platforms: ["iOS", "Android"]
summary: Find and join padel games in Uruguay.
summary_es: Encontrá y sumate a partidos de pádel en Uruguay.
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

## Diseño

El sistema visual ("engineering pad": papel cuadriculado, dibujo técnico en birome azul) está
documentado en [DESIGN.md](DESIGN.md), y lo que el producto es y para quién, en
[PRODUCT.md](PRODUCT.md). Se trabajó con [Impeccable](https://github.com/pbakaus/impeccable),
instalado en `.claude/skills/impeccable/`. El azul `#007fff` es fijo.

## Pendientes

Ver [PENDING.md](PENDING.md).

## Deploy

Se publica en GitHub Pages, en https://silicianlabs.com (dominio propio; https://silician-labs.github.io redirige ahí), con el workflow
`.github/workflows/deploy.yml` (acción oficial `withastro/action`). Cada push a `main`
compila y despliega el sitio. En Settings > Pages, la fuente tiene que ser **GitHub Actions**.

El repositorio tiene que ser **público**: con el plan gratis de GitHub, Pages no funciona en
repos privados (si se hace privado, el sitio da 404). No hay nada sensible en el repo: la clave
de Web3Forms es pública por diseño y termina igual en el HTML.

## Infraestructura

| Qué | Dónde | Detalle |
|---|---|---|
| Dominio | Porkbun | `silicianlabs.com`, renovación automática, WHOIS privado |
| DNS | Porkbun | `ALIAS` raíz y `CNAME www` → `silician-labs.github.io`; `MX` y SPF de Porkbun para el reenvío de email |
| Verificación del dominio | GitHub, org Silician-Labs > Settings > Pages | Registro `TXT` `_github-pages-challenge-Silician-Labs` en Porkbun. No borrarlo |
| Hosting | GitHub Pages | Repo `Silician-Labs/silician-labs.github.io`, fuente GitHub Actions, HTTPS forzado |
| Email | Porkbun, reenvío gratis | `hello@silicianlabs.com` y `support@silicianlabs.com` → `silicianlabs@gmail.com`. Solo recibe: se responde desde Gmail |
| Formulario | Web3Forms | Form "Silician Labs Contact"; clave en la variable `PUBLIC_WEB3FORMS_KEY` del repo |

Las casillas pagas de Porkbun (Email Hosting) no se usan.

## URLs para las tiendas

Estas URLs quedan cargadas en Google Play y App Store Connect: no moverlas.

| App | Privacy policy | Soporte |
|---|---|---|
| Commander Finder | https://silicianlabs.com/apps/commander-finder/privacy/ | Pendiente (ver PENDING.md) |

Email de contacto para las fichas: `support@silicianlabs.com`.
