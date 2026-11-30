import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const text = z.string().trim().min(1);
const imageFile = z.string().regex(/^[a-z0-9-]+\.(jpg|jpeg|png|webp|svg|gif)$/);
const stillFile = z.string().regex(/^[a-z0-9-]+\.(jpg|jpeg|png|webp|svg)$/);
const videoFile = z.string().regex(/^[a-z0-9-]+\.(mp4|webm)$/);

const image = z.object({
  file: imageFile,
  alt: z.string().trim(),
  still: stillFile.optional(),
});
const media = z.discriminatedUnion('type', [
  image.extend({
    type: z.literal('image'),
    caption: text.optional(),
    frame: z.enum(['featured', 'presentation']).optional(),
  }),
  z.object({
    type: z.literal('video'),
    file: videoFile,
    label: text,
    poster: stillFile.optional(),
    caption: text.optional(),
    autoplay: z.boolean().default(true),
    loop: z.boolean().default(true),
    muted: z.boolean().default(true),
    controls: z.boolean().default(true),
  }),
]);
const findings = z.object({
  findings: z.array(z.object({
    label: text,
    value: text,
    description: text,
    scale: z.number().positive().optional(),
    bars: z.array(z.object({
      label: text,
      value: z.number().min(0),
      display: text,
    })).default([]),
  })).min(1),
  source: text.optional(),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*/index.md' }),
  schema: z.object({
    title: text,
    detailTitle: text.optional(),
    detailSubtitle: text.optional(),
    slug,
    category: z.enum(['research', 'design']),
    year: z.union([z.number().int(), text]).optional(),
    institution: text.optional(),
    keywords: z.array(text).default([]),
    filterTopics: z.array(text).default([]),
    tools: z.array(text).default([]),
    cover: image.extend({ treatment: z.literal('diagram').optional() }).optional(),
    linkedinVideo: z.object({
      source: z.string().url(),
      url: z.string().url(),
    }).optional(),
    featured: z.boolean().default(false),
    order: z.number().int().default(100),
    description: text.optional(),
    contribution: text.optional(),
    collaborators: z.array(text).default([]),
    credits: z.array(text).default([]),
    media: z.array(z.union([findings, z.object({
      columns: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(1),
      slideshow: z.boolean().optional(),
      slideshowTitle: text.optional(),
      takeaway: text.optional(),
      items: z.array(media).min(1),
    }).refine(({ slideshow, items }) =>
      !slideshow || (items.length > 1 && items.every((item) => item.type === 'image')), {
        path: ['items'],
        message: 'A slideshow needs at least two images.',
      })])).default([]),
  }).refine(({ featured, cover }) => !featured || Boolean(cover), {
    path: ['cover'],
    message: 'A featured project needs a cover image.',
  }),
});

export const collections = { projects };
