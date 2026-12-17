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
   - `<div class="masonry">` mood board: wrap each `<Screen frame="none" />` in `<div style="--rows:N">`. Tiles fill column by column; each column's N must add up to 12 (4 columns). Photos are cropped to fit
   - `<Quote who="Role">...</Quote>`
   - `<Metrics items={[{ value: '92%', label: '...' }]} />`
   - `<Palette colors={[{ name: 'Navy', hex: '#221952', use: '...' }]} />` shows each color with its 80/60/40/20% tints
   - `<Persona name="..." role="..." quote="..." goals={['...']} frustrations={['...']} pays="..." />` a persona card (put two in a `<Grid cols={2}>`)
   - `<ArtCard src="..." label="alt" title="..." caption="..." />` a same-ratio card for an illustration (pass several src for a 2 x 2 kit). SVG art is inlined: its colorful shapes start slightly out of place and settle once when scrolled into view (outlines stay still)
   - `<TypeScale styles={[{ name, family, size, weight, lineHeight, sample, use }]} fontsHref="..." />` a typography scale
   - `<UserStory title="..." area="..." who="..." want="..." so="..." done={['...']} />` a feature card written as a user story (put several in a `<Grid cols={2}>`)
   - `<Sitemap root="..." rootNote="/path" branches={[{ name, note, color, items: [{ label, note, kind: 'section'|'inline'|'dialog'|'page' }] }]} />` a sitemap tree
   - `<UserFlow title="Before" tone="old|new" steps={[{ label, kind: 'start'|'step'|'decision'|'dialog'|'end', note, flag }]} />` a user flow (old is gray, new uses brand colors)
   - `<Slideshow label="..." slides={[{ src, label, caption, flag: { title, note, box: [left, top, width, height] } }]} />` a slideshow with thumbnails and a full-size lightbox (arrow keys, Esc). `flag` marks a problem screen; `box` draws a red ring on it in percent
   - `<Legend groups={[{ title: 'Colors', items: [{ label: 'Links', color: '#82D6FF', shape: 'bar' }] }]} />` a simple one-row key. Labels are a word or two (shape: box|pill|bar|line, border: solid|dashed|heavy). Sitemap and UserFlow draw their own; add one above any set of color-coded cards
   - `<Playground src="/playground/<brand>" title="..." />` a live component playground in a frame (desktop only). Playground pages live in `src/pages/playground/`, their React code in `src/playground/<brand>/`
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
