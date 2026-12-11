export interface Service {
  file: string;
  title: string;
  description: string;
  stack: string;
}

export const services: Service[] = [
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
];
