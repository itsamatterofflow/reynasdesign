# reynasdesign: how to work in this repo

Reyna Perez's portfolio. Astro static site, deployed to GitHub Pages on every push to `main`.
Work is organized by **brand** (a client, company or product family), and each brand has a
**journey** of projects in the order they were built: brand, then system, then products.

## Commands

- `npm run dev` runs the site at http://localhost:4321
- `npm run build` must pass before you push
- `BASE_PATH=/reynasdesign/ npm run build` checks the GitHub Pages paths

## Where things go

| What | Where |
| --- | --- |
| A brand | `src/content/brands/<brand>.md` |
| A case study | `src/content/projects/<project-id>.mdx` |
| Its screens | `public/brands/<brand>/<project-short-name>/` |
| The visual style | `src/styles/global.css` (all tokens at the top) |

Schemas live in `src/content.config.ts`. Read it before adding fields.

## Adding a case study

1. Pick the brand, or add a brand file if it's new.
2. Add `src/content/projects/<brand>-<name>.mdx` with the frontmatter from the schema.
   - `type` is one of Branding, Marketing, Design System, Product, Development.
   - `order` is its place in the brand's journey.
   - `builtOn` lists project ids it reuses (for example a product built on the design system).
   - `status: planned` shows it on the brand page as "Coming soon" with no page yet.
3. Save real screens as JPEG (quality about 82, max 1440px wide) in the brand's folder.
4. Use these components in the body. They are already available in every .mdx file:
   - `<Screen src="/brands/..." label="..." caption="..." frame="browser|phone|none" />`
     A missing `src` shows a labeled placeholder, never a broken image.
   - `<Grid cols={2|3|4}>...</Grid>` for side-by-side screens or `<div class="card">` cards
   - `<Quote who="Role">...</Quote>`
   - `<Metrics items={[{ value: '92%', label: '...' }]} />`
5. Run `npm run build`.

## Writing rules (Reyna's voice)

- First person, plain words, short sentences. 12th grade reading level or lower.
- Lead with the reason behind each decision, not just what was done.
- No em dashes. Use a period, comma or colon instead.
- Section order that works: goal, research, findings, competitors, design (before and after), testing, results, next.
- Never make up metrics and present them as real. If a number is missing, leave it out or ask.

## Data rules

- Vitech screens and data are always made up. Label placeholders "(made-up data)".
- Keep real customer names and private numbers out of every screen.

## Accessibility

Alt text on every image (the `label` prop), visible focus, WCAG AA contrast, works at 375px.
