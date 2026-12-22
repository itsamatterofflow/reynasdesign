// Two collections: brands (a client, company or product family) and projects (one case study each).
// To add a case study, add one .mdx file to src/content/projects and its screens to
// public/brands/<brand>/<project>/. See CLAUDE.md.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const brands = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/brands' }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    order: z.number(), // position on the home page
    relationship: z.string(), // e.g. "Agency client", "In-house"
    years: z.string().optional(),
    myRole: z.string(),
    logo: z.string().optional(), // path under public/, e.g. /brands/slink/logo.svg
    accent: z.string().default('#111111'), // used sparingly on the brand page
    hidden: z.boolean().default(false), // true keeps the files but leaves the brand and its projects off the site
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    headline: z.string(), // the one-line hook under the title
    brand: z.string(), // brand file name, e.g. "slink"
    type: z.enum(['Branding', 'Marketing', 'Design System', 'Product', 'Development']),
    order: z.number(), // position in the brand's journey
    status: z.enum(['published', 'planned']).default('published'),
    hidden: z.boolean().default(false), // true keeps the file but leaves this project off the site
    summary: z.string(),
    // three-line summary at the top of the page: the problem, what I did, the result
    tldr: z.object({ problem: z.string(), did: z.string(), result: z.string() }).optional(),
    role: z.string().optional(),
    timeline: z.string().optional(),
    team: z.string().optional(),
    tools: z.array(z.string()).default([]),
    cover: z.string().optional(),
    coverLabel: z.string().optional(),
    coverFrame: z.enum(['browser', 'phone', 'none']).optional(), // 'none' for a banner that isn't a screen
    demo: z.string().optional(), // live prototype URL: shown in place of the cover on desktop
    demoTips: z.array(z.string()).default([]), // short things to try, shown above the demo
    process: z.array(z.string()).default([]),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    builtOn: z.array(z.string()).default([]), // other project ids this one depends on
    featured: z.number().optional(), // position in the home page "Start here" row (1 to 3)
  }),
});

export const collections = { brands, projects };
