import type { Lang } from './index';

/**
 * Interface copy for every language. English is the source of truth: add a key to `en`
 * first, then translate it in `es`. TypeScript fails the build if a language misses a key.
 */
const es: UI = {
  meta: {
    title: 'Silician Labs — Apps móviles, web apps y sitios',
    description:
      'Estudio de software con base en Montevideo, Uruguay, que trabaja con clientes de cualquier lugar. Diseñamos, programamos y publicamos apps para iOS y Android, aplicaciones web y sitios.',
  },
  skipLink: 'Saltar al contenido',
  header: {
    tagline: 'Estudio de software',
    navLabel: 'Principal',
    menu: 'MENÚ',
    languageLabel: 'Idioma',
    badge: 'Clientes en cualquier lugar, trabajo remoto',
    links: {
      services: 'Servicios',
      projects: 'Proyectos',
      howWeWork: 'Cómo trabajamos',
      contact: 'Contacto',
    },
  },
  hero: {
    title: 'Tu app, dibujada, construida y publicada.',
    desc: 'Diseñamos, programamos y publicamos apps para iOS y Android, aplicaciones web y sitios para clientes de cualquier lugar, y las mantenemos después del lanzamiento.',
    pickLegend: '¿Qué dibujamos?',
    pickOptions: ['Una app', 'Una aplicación web', 'Un sitio'],
    pickSubmit: 'Empezar el proyecto',
    drawingLabel: 'Dibujo técnico del proyecto elegido, con anotaciones',
    dims: { scroll: 'scroll', fold: 'pliegue' },
    notes: {
      scope: 'alcance acordado por escrito',
      versions: 'cada entrega, una versión que abrís',
      owner: 'publicada a tu nombre',
      after: 'actualizada después del lanzamiento',
    },
  },
  services: {
    title: 'Servicios',
    columns: { item: 'Pieza', description: 'Qué es' },
    items: [
      {
        title: 'Apps móviles',
        description:
          'Apps para iOS y Android con un solo código, publicadas en App Store y Google Play.',
      },
      {
        title: 'Aplicaciones web',
        description:
          'Paneles de gestión, sistemas de reservas y herramientas internas que se usan desde el navegador.',
      },
      {
        title: 'Sitios y landings',
        description: 'Páginas rápidas que se ven bien en el celular y son fáciles de actualizar.',
      },
    ],
  },
  projects: {
    title: 'Proyectos propios',
    empty: 'Nuestras primeras apps están en camino.',
    screenshotAlt: 'Captura de',
    screenshotPlaceholder: 'Captura próximamente',
    platformsLabel: 'Plataformas',
    viewApp: 'Ver la app',
    previous: 'Proyecto anterior',
    next: 'Proyecto siguiente',
    status: {
      'IN DEVELOPMENT': 'EN DESARROLLO',
      'IN TESTING': 'EN PRUEBAS',
      PUBLISHED: 'PUBLICADA',
      'COMING SOON': 'PRÓXIMAMENTE',
    },
    onAppStore: 'en el App Store',
    onGooglePlay: 'en Google Play',
    websiteOf: 'Sitio web de',
  },
  howWeWork: {
    title: 'Cómo trabajamos',
    principles: [
      {
        title: 'Alcance por escrito',
        text: 'Antes de programar acordamos qué se construye, en qué plazo y a qué precio. Si algo cambia, se conversa antes.',
      },
      {
        title: 'Avances que podés probar',
        text: 'Cada entrega es una versión que abrís en tu celular o navegador, no un informe.',
      },
      {
        title: 'Todo queda a tu nombre',
        text: 'El código, el dominio y las cuentas de App Store y Google Play son tuyos.',
      },
      {
        title: 'Después del lanzamiento',
        text: 'Corregimos errores y actualizamos cuando cambian iOS, Android o las librerías.',
      },
    ],
  },
  contact: {
    title: '¿Tenés un proyecto en mente?',
    intro:
      'Contanos qué necesitás (una app, una web o una página) y te mandamos una propuesta con alcance, plazos y presupuesto.',
    takeover:
      '¿Ya tenés algo empezado? También tomamos apps y sitios en curso: revisamos el código, te decimos en qué estado está y seguimos desde ahí.',
    noscriptBefore: 'El formulario necesita JavaScript. Escribinos a',
    form: {
      name: 'Nombre (obligatorio)',
      email: 'Email (obligatorio)',
      need: '¿Qué necesitás?',
      needOptions: ['App móvil', 'Aplicación web', 'Sitio o landing', 'Continuar un proyecto existente', 'Todavía no sé'],
      message: 'Contanos el proyecto (obligatorio)',
      submit: 'Enviar',
      sending: 'Enviando…',
      ok: 'Mensaje recibido. Te respondemos por email.',
      errorBefore: 'No se pudo enviar. Probá de nuevo o escribinos a',
      fallbackBefore: 'Escribinos a',
      fallbackAfter: 'y te respondemos a la brevedad.',
      subject: 'Nuevo contacto desde silician-labs',
    },
  },
  footer: {
    location: 'Montevideo, Uruguay',
    drawnBy: 'Dibujado por',
    contact: 'Contacto',
    revision: 'Revisión',
    sheet: 'Hoja 1 de 1',
  },
};

const en = {
  meta: {
    title: 'Silician Labs — Mobile apps, web apps and websites',
    description:
      'Software studio based in Montevideo, Uruguay, working with clients anywhere. We design, build and publish iOS and Android apps, web applications and websites.',
  },
  skipLink: 'Skip to content',
  header: {
    tagline: 'Software studio',
    navLabel: 'Main',
    menu: 'MENU',
    languageLabel: 'Language',
    badge: 'Clients anywhere, working remotely',
    links: {
      services: 'Services',
      projects: 'Projects',
      howWeWork: 'How we work',
      contact: 'Contact',
    },
  },
  hero: {
    title: 'Your app, drawn, built and shipped.',
    desc: 'We design, build and publish iOS and Android apps, web applications and websites for clients anywhere, and we keep them running after launch.',
    pickLegend: 'What should we draw?',
    pickOptions: ['An app', 'A web app', 'A website'],
    pickSubmit: 'Start your project',
    drawingLabel: 'Technical drawing of the chosen project, with notes',
    dims: { scroll: 'scroll', fold: 'fold' },
    notes: {
      scope: 'scope agreed in writing',
      versions: 'every delivery: a version you open',
      owner: 'published in your name',
      after: 'kept up to date after launch',
    },
  },
  services: {
    title: 'Services',
    columns: { item: 'Item', description: 'What it is' },
    items: [
      {
        title: 'Mobile apps',
        description:
          'iOS and Android apps from a single codebase, published on the App Store and Google Play.',
      },
      {
        title: 'Web applications',
        description:
          'Dashboards, booking systems and internal tools that run in the browser.',
      },
      {
        title: 'Websites and landing pages',
        description: 'Fast pages that look good on a phone and are easy to update.',
      },
    ],
  },
  projects: {
    title: 'Our own projects',
    empty: 'Our first apps are on their way.',
    screenshotAlt: 'Screenshot of',
    screenshotPlaceholder: 'Screenshot coming soon',
    platformsLabel: 'Platforms',
    viewApp: 'See the app',
    previous: 'Previous project',
    next: 'Next project',
    status: {
      'IN DEVELOPMENT': 'IN DEVELOPMENT',
      'IN TESTING': 'IN TESTING',
      PUBLISHED: 'PUBLISHED',
      'COMING SOON': 'COMING SOON',
    },
    onAppStore: 'on the App Store',
    onGooglePlay: 'on Google Play',
    websiteOf: 'Website of',
  },
  howWeWork: {
    title: 'How we work',
    principles: [
      {
        title: 'Scope in writing',
        text: 'Before writing code we agree on what gets built, by when and for how much. If something changes, we talk about it first.',
      },
      {
        title: 'Progress you can try',
        text: 'Every delivery is a version you open on your phone or browser, not a report.',
      },
      {
        title: 'Everything is in your name',
        text: 'The code, the domain and the App Store and Google Play accounts belong to you.',
      },
      {
        title: 'After launch',
        text: 'We fix bugs and update the app when iOS, Android or its libraries change.',
      },
    ],
  },
  contact: {
    title: 'Have a project in mind?',
    intro:
      'Tell us what you need (an app, a web application or a website) and we will send you a proposal with scope, timeline and budget.',
    takeover:
      'Already have something started? We also take over existing apps and sites: we review the code, tell you what state it is in, and pick it up from there.',
    noscriptBefore: 'The form needs JavaScript. Email us at',
    form: {
      name: 'Name (required)',
      email: 'Email (required)',
      need: 'What do you need?',
      needOptions: ['Mobile app', 'Web application', 'Website or landing page', 'Continue an existing project', 'Not sure yet'],
      message: 'Tell us about the project (required)',
      submit: 'Send',
      sending: 'Sending…',
      ok: 'Message received. We will reply by email.',
      errorBefore: 'The message could not be sent. Try again or email us at',
      fallbackBefore: 'Email us at',
      fallbackAfter: 'and we will get back to you shortly.',
      subject: 'New contact from silician-labs',
    },
  },
  footer: {
    location: 'Montevideo, Uruguay',
    drawnBy: 'Drawn by',
    contact: 'Contact',
    revision: 'Revision',
    sheet: 'Sheet 1 of 1',
  },
};

export type UI = typeof en;

const ui: Record<Lang, UI> = { en, es };

export function useTranslations(lang: Lang): UI {
  return ui[lang];
}

export type ContactFormStrings = UI['contact']['form'];
