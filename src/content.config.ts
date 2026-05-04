import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const localeSchema = z.enum(['es', 'en']);

const site = defineCollection({
  loader: file('src/content/site/site.json'),
  schema: z.object({
    locale: localeSchema,
    tagline: z.string(),
    description: z.string(),
    whatsapp: z.object({
      number: z.string(),
      defaultMessage: z.string(),
    }),
    email: z.email(),
    socials: z.object({
      instagram: z.string().optional(),
      facebook: z.string().optional(),
      tiktok: z.string().optional(),
    }),
    location: z.object({
      town: z.string(),
      department: z.string(),
      country: z.string(),
      coordinates: z.object({ lat: z.number(), lng: z.number() }),
      mapEmbedSrc: z.string(),
    }),
  }),
});

const biography = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/biography' }),
  schema: z.object({
    locale: localeSchema,
    heading: z.string(),
    subheading: z.string().optional(),
    pullQuote: z.string().optional(),
    portrait: z.string().optional(),
  }),
});

const farm = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/farm' }),
  schema: z.object({
    locale: localeSchema,
    heading: z.string(),
    subheading: z.string().optional(),
    altitudeMasl: z.number().optional(),
    foundedYear: z.number().optional(),
    photos: z.array(z.string()).optional(),
  }),
});

const process = defineCollection({
  loader: glob({ pattern: '**/*.md', base: 'src/content/process' }),
  schema: z.object({
    locale: localeSchema,
    order: z.number(),
    title: z.string(),
    icon: z.string().optional(),
    photo: z.string().optional(),
  }),
});

const product = defineCollection({
  loader: glob({ pattern: '*.md', base: 'src/content/product' }),
  schema: z.object({
    locale: localeSchema,
    name: z.string(),
    weightGrams: z.number(),
    weightOunces: z.number(),
    grind: z.string(),
    roast: z.string(),
    origin: z.string(),
    profileNotes: z.array(z.string()),
    photo: z.string().optional(),
  }),
});

export const collections = { site, biography, farm, process, product };
