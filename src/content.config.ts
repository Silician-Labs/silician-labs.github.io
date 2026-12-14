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
      status: z.enum(['IN DEVELOPMENT', 'IN TESTING', 'PUBLISHED', 'COMING SOON']),
      platforms: z.array(z.enum(['iOS', 'Android', 'Web'])).min(1),
      summary: z.string(),
      // name/summary are English (default language). Optional Spanish copy for /es/;
      // falls back to the English text when missing.
      name_es: z.string().optional(),
      summary_es: z.string().optional(),
      order: z.number().default(99),
      screenshot: image().optional(),
      // Spanish screenshot for /es/; falls back to `screenshot` when missing.
      screenshot_es: image().optional(),
      // The app's own background color, used only behind its screenshot
      // ("the sheet frames, the project keeps its colors").
      mat: z
        .string()
        .regex(/^#[0-9a-fA-F]{6}$/)
        .optional(),
      // The app's page on this site, without the language prefix: "/apps/<slug>/".
      page: z
        .string()
        .regex(/^\/apps\/[a-z0-9-]+\/$/)
        .optional(),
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
