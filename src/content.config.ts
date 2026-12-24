import { existsSync } from 'node:fs';
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// A link is a web address, a page on this site, or a file in public/.
// A missing file stops the build, so a dead download never goes live.
const link = z.object({
  label: z.string(),
  href: z.string().refine(
    (h) => /^https?:\/\//.test(h) || (h.startsWith('/') && (h.endsWith('/') || existsSync(`public${h}`))),
    { message: 'Use a full https:// address, a page like "/", or a file that exists in public/' },
  ),
});

const entries = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/entries' }),
  schema: ({ image }) => {
    // Everything except the title is optional. What you leave out does not appear.
    const text = {
      meta: z.string().optional(),
      summary: z.string().optional(),
      role: z.string().optional(),
      bullets: z.array(z.string()).optional(),
      links: z.array(link).optional(),
    };
    return z.object({
      title: z.string(),
      ...text,
      image: z.object({ src: image(), alt: z.string(), caption: z.string().optional() }).optional(),
      advisor: z.object({ name: z.string(), href: z.url().optional() }).optional(),
      demo: z.literal('attribution').optional(),
      section: z.enum(['thesis', 'projects', 'experience']),
      pages: z.array(z.enum(['research', 'engineering'])).nonempty(),
      order: z.number(),
      // Replaces any of the fields above on the engineering page only.
      engineering: z.object({ title: z.string().optional(), ...text }).strict().optional(),
    }).strict();
  },
});

export const collections = { entries };
