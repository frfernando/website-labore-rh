import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// 1. Coleção de Serviços Oferecidos
const services = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/services' }),
  schema: z.object({
    title: z.string().min(3),
    description: z.string().min(10),
    icon: z.string().default('sparkles'),
    order: z.number().default(0),
    featured: z.boolean().default(false),
    benefits: z.array(z.string()).min(1),
    ctaText: z.string().default('Saiba Mais'),
  }),
});

// 2. Coleção de Depoimentos & Prova Social Real
const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/testimonials' }),
  schema: z.object({
    author: z.string().min(2),
    role: z.string().min(2),
    company: z.string().min(2),
    avatar: z.string().optional(),
    rating: z.number().min(1).max(5).default(5),
    verified: z.boolean().default(true),
    highlight: z.string().optional(),
  }),
});

// 3. Coleção de Blog / Artigos
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(5),
    description: z.string().min(10),
    pubDate: z.date(),
    updatedDate: z.date().optional(),
    author: z.string().default('Labore RH & Engenharia'),
    heroImage: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// 4. Coleção de FAQ
const faq = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/faq' }),
  schema: z.object({
    question: z.string().min(5),
    order: z.number().default(0),
    category: z.string().default('Geral'),
  }),
});

export const collections = {
  services,
  testimonials,
  blog,
  faq,
};
