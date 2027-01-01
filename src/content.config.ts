// brands: a client, company or product family.
// projects: one case study each. The file is the short page, and its `page` fields are the top of both pages.
// process: the long page of a project. Same file name as the project.
// pages: the words on pages that aren't a brand or a project, like the landing page.
// Screens go in public/brands/<brand>/<project>/. See CLAUDE.md.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const button = z.object({ label: z.string(), href: z.string() });
// The top of a brand or project page
const hero = {
  name: z.string(), // the giant word, e.g. "landing page"
  line: z.string(), // one sentence under it
  facts: z.array(z.object({ label: z.string(), value: z.string(), brand: z.boolean().default(false), mark: z.boolean().default(false) })), // brand: true adds a link to the brand after the value. mark: true highlights it
  stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]), // real numbers only
  note: z.string().optional(), // small print under the buttons
};

const brands = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/brands' }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    order: z.number(), // position on the home page
    workOrder: z.array(z.string()).default([]), // project ids in the order they show on /work/, if it isn't the journey order
    relationship: z.string(), // e.g. "Agency client", "In-house"
    years: z.string().optional(),
    myRole: z.string(),
    logo: z.string().optional(), // path under public/, e.g. /brands/slink/logo.svg
    accent: z.string().default('#111111'), // used sparingly on the brand page
    hidden: z.boolean().default(false), // true keeps the files but leaves the brand and its projects off the site
    cover: z.string().optional(),
    coverLabel: z.string().optional(),
    page: z
      .object({
        ...hero,
        wide: z.boolean().default(false), // a 16:9 picture that sits higher
        buttons: z.array(button),
        more: z
          .array(z.object({ name: z.string(), blurb: z.string(), href: z.string(), image: z.string(), imageLabel: z.string() }))
          .default([]), // work that's part of another project's page, listed after the projects
        quote: z.object({ text: z.string(), who: z.string(), after: z.string() }).optional(), // a real quote
      })
      .optional(),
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
    fonts: z.string().optional(), // extra Google Fonts for samples in the brand's own type, e.g. "Poppins:wght@700"
    // The row on the landing page
    home: z
      .object({ order: z.number(), name: z.string(), role: z.string(), status: z.string(), image: z.string(), href: z.string().optional() }) // href: where the row goes, if the project has no page yet
      .optional(),
    replaces: z.string().optional(), // a new version waiting for Reyna's OK. Only shows with `npm run dev`. See CLAUDE.md.
    // The new design. A project without it still shows in the old look.
    page: z
      .object({
        ...hero,
        short: z.string(), // the name in lists and in "next in ..."
        full: z.string().optional(), // the name on /work/, where it needs more words
        alsoType: z.string().optional(), // a second `type` for the filters on /work/
        blurb: z.string(), // one sentence on the brand page
        thumb: z.string().optional(), // picture on the brand page, if it isn't the cover
        thumbLabel: z.string().optional(),
        button, // the primary button. The second one links the short and long pages.
        next: z.object({ cue: z.string().optional(), brand: z.string().optional(), project: z.string().optional() }).optional(), // changes the words over the next project. brand or project: sends people there instead
        whole: z.string(), // what the long page adds, under "want the whole story?"
      })
      .optional(),
  }),
});

const process = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/process' }),
  schema: z.object({}),
});

const pages = defineCollection({
  loader: glob({ pattern: 'home.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    headline: z.string(),
    facts: z.array(z.object({ label: z.string(), value: z.string() })),
    projects: z.string(), // the heading over the project rows
  }),
});

// The words on the About page
const about = defineCollection({
  loader: glob({ pattern: 'about.md', base: './src/content/pages' }),
  schema: z.object({
    name: z.string(),
    line: z.string(),
    photo: z.string(),
    photoLabel: z.string(),
    teaching: z.object({ title: z.string(), text: z.string() }),
    skills: z.array(z.object({ title: z.string(), text: z.string() })),
    jobsTitle: z.string(),
    jobs: z.array(z.object({ place: z.string(), role: z.string(), years: z.string() })),
    where: z.string(),
  }),
});

export const collections = { brands, projects, process, pages, about };
