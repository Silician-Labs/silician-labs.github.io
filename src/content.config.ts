import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Proyectos propios del laboratorio.
 * Cada app es un archivo .md en src/content/projects/.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      code: z.string(), // EXP-01, EXP-02…
      name: z.string(),
      status: z.enum(['EN DESARROLLO', 'EN PRUEBAS', 'PUBLICADA', 'PRÓXIMAMENTE']),
      platforms: z.array(z.enum(['iOS', 'Android', 'Web'])).min(1),
      summary: z.string(),
      order: z.number().default(99),
      screenshot: image().optional(),
      links: z
        .object({
          appStore: z.url().optional(),
          googlePlay: z.url().optional(),
          web: z.url().optional(),
        })
        .optional(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
