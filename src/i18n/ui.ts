import type { Lang } from './index';

/**
 * Interface copy for every language. English is the source of truth: add a key to `en`
 * first, then translate it in `es`. TypeScript fails the build if a language misses a key.
 */
const es: UI = {
  meta: {
    title: 'Silician Labs — Apps móviles, web apps y sitios',
    description:
      'Estudio de software de Montevideo. Diseñamos, programamos y publicamos apps para iOS y Android, aplicaciones web y sitios.',
  },
  skipLink: 'Saltar al contenido',
  header: {
    tagline: 'Est. 2026 // Estudio de software',
    navLabel: 'Principal',
    menu: 'MENÚ',
    languageLabel: 'Idioma',
    badge: '[ APPS · WEB · SITIOS ]',
    links: {
      services: 'Servicios',
      projects: 'Proyectos',
      howWeWork: 'Cómo trabajamos',
      contact: 'Contacto',
    },
  },
  hero: {
    file: 'inicio.exe',
    kicker: 'MONTEVIDEO, URUGUAY',
    lead: 'Apps móviles, aplicaciones web y sitios. De la idea a producción.',
    desc: 'Un estudio de software de Montevideo. Diseñamos, programamos y publicamos apps para iOS y Android, aplicaciones web y páginas, y las mantenemos después del lanzamiento.',
    ctaPrimary: '[ Contanos tu proyecto ]',
    ctaSecondary: '[ Ver servicios ]',
  },
  services: {
    title: 'SERVICIOS',
    items: [
      {
        file: 'movil.app',
        title: 'Apps móviles',
        description:
          'Apps para iOS y Android con un solo código, publicadas en App Store y Google Play.',
        stack: 'React Native · Expo',
      },
      {
        file: 'web.app',
        title: 'Aplicaciones web',
        description:
          'Paneles de gestión, sistemas de reservas y herramientas internas que se usan desde el navegador.',
        stack: 'React · Python',
      },
      {
        file: 'sitio.html',
        title: 'Sitios y landings',
        description: 'Páginas rápidas que se ven bien en el celular y son fáciles de actualizar.',
        stack: 'Astro · React · HTML/CSS',
      },
    ],
  },
  projects: {
    title: 'PROYECTOS PROPIOS (LABS)',
    empty: 'Nuestras primeras apps están en camino.',
    screenshotAlt: 'Captura de',
    screenshotPlaceholder: 'Captura de la app',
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
    title: 'CÓMO TRABAJAMOS',
    principles: [
      {
        title: 'ALCANCE POR ESCRITO',
        text: 'Antes de programar acordamos qué se construye, en qué plazo y a qué precio. Si algo cambia, se conversa antes.',
      },
      {
        title: 'AVANCES QUE PODÉS PROBAR',
        text: 'Cada entrega es una versión que abrís en tu celular o navegador, no un informe.',
      },
      {
        title: 'TODO QUEDA A TU NOMBRE',
        text: 'El código, el dominio y las cuentas de App Store y Google Play son tuyos.',
      },
      {
        title: 'DESPUÉS DEL LANZAMIENTO',
        text: 'Corregimos errores y actualizamos cuando cambian iOS, Android o las librerías.',
      },
    ],
  },
  contact: {
    file: 'contacto.exe',
    title: '¿Tenés un proyecto en mente?',
    intro:
      'Contanos qué necesitás (una app, una web o una página) y te mandamos una propuesta con alcance, plazos y presupuesto.',
    noscriptBefore: 'El formulario necesita JavaScript. Escribinos a',
    form: {
      name: 'Nombre (obligatorio)',
      email: 'Email (obligatorio)',
      need: '¿Qué necesitás?',
      needOptions: ['App móvil', 'Aplicación web', 'Sitio o landing', 'Todavía no sé'],
      message: 'Contanos el proyecto (obligatorio)',
      submit: '[ Enviar ]',
      sending: '[ Enviando… ]',
      ok: '> Mensaje recibido. Te respondemos por email.',
      errorBefore: '> No se pudo enviar. Probá de nuevo o escribinos a',
      fallbackBefore: 'Escribinos a',
      fallbackAfter: 'y te respondemos a la brevedad.',
      subject: 'Nuevo contacto desde silician-labs',
    },
  },
  footer: {
    location: 'MONTEVIDEO, URUGUAY',
    status: 'SISTEMA OK',
  },
};

const en = {
  meta: {
    title: 'Silician Labs — Mobile apps, web apps and websites',
    description:
      'Software studio from Montevideo, Uruguay. We design, build and publish iOS and Android apps, web applications and websites.',
  },
  skipLink: 'Skip to content',
  header: {
    tagline: 'Est. 2026 // Software studio',
    navLabel: 'Main',
    menu: 'MENU',
    languageLabel: 'Language',
    badge: '[ APPS · WEB · SITES ]',
    links: {
      services: 'Services',
      projects: 'Projects',
      howWeWork: 'How we work',
      contact: 'Contact',
    },
  },
  hero: {
    file: 'home.exe',
    kicker: 'MONTEVIDEO, URUGUAY',
    lead: 'Mobile apps, web applications and websites. From idea to production.',
    desc: 'A software studio from Montevideo. We design, build and publish iOS and Android apps, web applications and websites, and we keep them running after launch.',
    ctaPrimary: '[ Tell us about your project ]',
    ctaSecondary: '[ See services ]',
  },
  services: {
    title: 'SERVICES',
    items: [
      {
        file: 'mobile.app',
        title: 'Mobile apps',
        description:
          'iOS and Android apps from a single codebase, published on the App Store and Google Play.',
        stack: 'React Native · Expo',
      },
      {
        file: 'web.app',
        title: 'Web applications',
        description:
          'Dashboards, booking systems and internal tools that run in the browser.',
        stack: 'React · Python',
      },
      {
        file: 'site.html',
        title: 'Websites and landing pages',
        description: 'Fast pages that look good on a phone and are easy to update.',
        stack: 'Astro · React · HTML/CSS',
      },
    ],
  },
  projects: {
    title: 'OUR OWN PROJECTS (LABS)',
    empty: 'Our first apps are on their way.',
    screenshotAlt: 'Screenshot of',
    screenshotPlaceholder: 'App screenshot',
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
    title: 'HOW WE WORK',
    principles: [
      {
        title: 'SCOPE IN WRITING',
        text: 'Before writing code we agree on what gets built, by when and for how much. If something changes, we talk about it first.',
      },
      {
        title: 'PROGRESS YOU CAN TRY',
        text: 'Every delivery is a version you open on your phone or browser, not a report.',
      },
      {
        title: 'EVERYTHING IS IN YOUR NAME',
        text: 'The code, the domain and the App Store and Google Play accounts belong to you.',
      },
      {
        title: 'AFTER LAUNCH',
        text: 'We fix bugs and update the app when iOS, Android or its libraries change.',
      },
    ],
  },
  contact: {
    file: 'contact.exe',
    title: 'Have a project in mind?',
    intro:
      'Tell us what you need (an app, a web application or a website) and we will send you a proposal with scope, timeline and budget.',
    noscriptBefore: 'The form needs JavaScript. Email us at',
    form: {
      name: 'Name (required)',
      email: 'Email (required)',
      need: 'What do you need?',
      needOptions: ['Mobile app', 'Web application', 'Website or landing page', 'Not sure yet'],
      message: 'Tell us about the project (required)',
      submit: '[ Send ]',
      sending: '[ Sending… ]',
      ok: '> Message received. We will reply by email.',
      errorBefore: '> The message could not be sent. Try again or email us at',
      fallbackBefore: 'Email us at',
      fallbackAfter: 'and we will get back to you shortly.',
      subject: 'New contact from silician-labs',
    },
  },
  footer: {
    location: 'MONTEVIDEO, URUGUAY',
    status: 'SYSTEM OK',
  },
};

export type UI = typeof en;

const ui: Record<Lang, UI> = { en, es };

export function useTranslations(lang: Lang): UI {
  return ui[lang];
}

export type ContactFormStrings = UI['contact']['form'];
