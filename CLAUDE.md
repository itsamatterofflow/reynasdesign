# reynasdesign: how to work in this repo

**Every code change follows `.claude/skills/focused-edits/SKILL.md`:** change only what the
current topic needs, edit instead of rewrite, rework only when necessary.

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
| A case study, short page | `src/content/projects/<project-id>.mdx` |
| Its long page, `/work/<project-id>/process/` | `src/content/process/<project-id>.mdx` |
| Words on the landing and About pages | `src/content/pages/home.md` and `about.md` |
| Its screens | `public/brands/<brand>/<project-short-name>/` |
| The visual style | `src/styles/global.css` (all tokens at the top) |
| The design system | `DESIGN-SYSTEM.md`, live at `/design-system` |
| Drawings and built-in demos | `src/drawings/` and `src/demos/` |
| The old look | `src/legacy/` |

Schemas live in `src/content.config.ts`. Read it before adding fields.

`src/legacy/` keeps the old look for hidden projects that haven't moved to the new one, like PrismLabs
and the Vitech brand. Don't use it for new work. Once those are moved or removed, delete the folder.

## Adding a case study

1. Pick the brand, or add a brand file if it's new.
2. Add `src/content/projects/<brand>-<name>.mdx` with the frontmatter from the schema.
   - `type` is one of Branding, Marketing, Design System, Product, Development.
   - `order` is its place in the brand's journey.
   - `builtOn` lists project ids it reuses (for example a product built on the design system).
   - `page` is the top of both pages: the giant name, one line, facts, buttons and numbers. A project
     or brand without it isn't in the new look.
   - `home` puts it on the landing page. On `/work/`, `page.full` changes its name,
     and `workOrder` in the brand file changes the order.
   - `status: planned` or `hidden: true` keeps it off the site.
3. Save real screens as JPEG (quality about 82, max 1440px wide) in the brand's folder.
4. Write the long page in `src/content/process/` with the same file name.
5. Build both bodies from the design system. Read `DESIGN-SYSTEM.md` first: it lists every component,
   the section order and the rules. `docs/case-study-template.mdx` is a copy-ready file, and
   `/design-system` on the dev server shows a live example of each component.
   - No raw HTML patterns in .mdx files. If something repeats, make it a component and add it to
     `src/components/mdx.ts`, `DESIGN-SYSTEM.md` and `docs/case-study-template.mdx`.
6. Run `npm run build`.

## Reyna's comments

Reyna leaves comments on the page with `npm run dev`. They're in `tools/copy-editor/comments.json`. When asked to do
them, read the file, make each `note` happen on its `page`, and delete its entry once it's done. `source` is where the
words are, and `element` and `text` say what was clicked. Leave an entry in place if you have a question about it.

## Trying a new version of a live page

Add the new version as its own project file with `replaces: <project-id>`, and its long page in
`src/content/process/`. It shows at `/work/<new-id>/` with `npm run dev`, but never on the live site.
To put it live, move its contents into the old files, take out `replaces` and delete the new ones.

## Writing rules (Reyna's voice)

- First person, plain words, short sentences. 12th grade reading level or lower.
- Lead with the reason behind each decision, not just what was done.
- Section headlines name what's in the section, like "the problem". No teasers or slogans. Lowercase.
- The team or PM decided what to build. Reyna decided how it was designed. Word credit that way.
- No em dashes. Use a period, comma or colon instead.
- Section order that works: goal, research, findings, competitors, design (before and after), testing, results, next.
- Never make up metrics and present them as real. If a number is missing, leave it out or ask.

## Data rules

- Keep real customer names and private numbers out of every screen.

## Accessibility

Alt text on every image (the `label` prop), visible focus, WCAG AA contrast, works at 375px.
