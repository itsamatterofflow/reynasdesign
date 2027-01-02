# The portfolio design system

Read this before adding or changing a case study. To see every component with a real example,
run `npm run dev` and open http://localhost:4321/design-system.

## How it fits together

| Piece | Where |
| --- | --- |
| Tokens (color, font, spacing) | top of `src/styles/global.css` |
| Components | `src/components/*.astro` |
| The list case studies can use | `src/components/mdx.ts` |
| An example of every component | `docs/case-study-template.mdx`, which is also what `/design-system` shows |
| Drawings (wireframes, storyboards) | `src/drawings/<project>/*.svg` |
| Demos built into a page | `src/demos/` |
| The old look | `src/legacy/`. Don't build new pages with it. See CLAUDE.md. |

## The look

- Big Archivo headlines, white pages, light gray bands and thin gray frames. No large black areas.
- One loud color, `--primary`. Change it in `global.css` and the whole site follows, including
  the text on it.
- A brand's own colors only go where they show the brand: Swatches, TokenFlow, ThemeRows, TypeRows,
  SlinkLogo, demos and screenshots.

## Two pages for each project

| Page | File | What it's for |
| --- | --- | --- |
| Short, `/work/<id>/` | `src/content/projects/<id>.mdx` | The problem, the main decisions and the finished work. A few minutes to read. |
| Long, `/work/<id>/process/` | `src/content/process/<id>.mdx` | Everything: research, competitors, flows, wireframes, testing, what's next. |

Both open with the same top (`<Hero>`), which comes from the `page` fields in the short file. Don't
write it in the body. The links between the two pages are automatic.

Section order for the long page. Skip what you don't have: goal, research, findings, competitors,
structure and flows, design (wireframes, then before and after), testing, results, next. In a design
system project, how the system is organized comes right before color, type and spacing.

## Section headlines

A headline names what's in the section, in plain words: "the problem", "who it's for", "choosing the
button". No teasers and no slogans. Someone who only reads the headlines should know what each
section holds. Lowercase.

## Writing a page

Put parts inside a `<Section title="...">`. Indent components, keep paragraphs at the left edge, and
leave a blank line around paragraphs:

```mdx
<Section title="the problem">

People had to sign up before they could try it.

  <Decision problem="..." other="..." mine="..." />
</Section>
```

`<Band>` runs edge to edge, so it goes outside a `<Section>`. To title one, put a `<Section title="..." />`
with nothing in it right before.

## Components

The full list of props is at the top of each file in `src/components/`.

### Page structure
- `<Section title id>` a headline and what goes under it. `id` lets another page link to it.
- `<Band title stacked>` a gray band across the page.
- `<Split title flip wide>` text beside a picture. Put a `<Frame slot="picture">` inside. `flip` puts the picture on the left. `wide` gives it more room than the text.
- `<Button label href primary wide small newTab />` a link as a button. `newTab` opens it in a new tab. Every button on the site uses it.
- `<Note>` small print under a picture or demo.

### Decisions and findings
- `<Decision problem other mine mineTitle />` the problem, the option I didn't pick, what I designed. The team decided what to build, so the last column is about how it was designed.
- `<Points items={[{ title, text }]} min big cards />` short points in columns. `big` is for rules or principles: two columns of bigger type. `cards` puts each one in a gray box, for example test tasks and what happened.
- `<Rows items={[{ title, text, aside }]} big />` a list with labels on the left.
- `<Steps lists={[{ title, steps, bullets }]} small />` numbered steps in boxes, for example before and after.
- `<BigPairs items={[{ title, text }]} stacked />` big lines with short answers. In a Band.
- `<UserStory stories={[{ title, area, who, want, so, done }]} min />` features as user stories, with when each one is done.
- `<Quotes items={[{ text, who }]} big small />` real quotes only. `small` puts them side by side. In a Band.
- `<Results items={[{ value, title, text }]} />` what testing showed, with real counts. In a Band.
- `<BigNumbers items={[{ value, text }]} />` two real numbers, very large.

### People and competitors
- `<People items={[{ name, role, quote, about, wants, dislikes, pays }]} />` the people a project is for, a gray card each. Only `name`, `role` and `wants` are needed.
- `<Ratings criteria rows={[{ name, us, scores: [{ score: 1|2|3, note }] }]} caption small first />` products scored out of three. `us` marks mine.
- `<PositionMap ends={{ top, bottom, left, right }} items={[{ name, x, y, us }]} />` brands on two scales. x goes left to right and y goes top to bottom, 0 to 100.
- `<ToolNotes title items={[{ name, good, short }]} />` notes on each competitor, folded until opened.

### Pictures
- `<Frame src label caption ratio whole center width scroll eager />` a picture in a gray frame. It crops to 16:10 from the top. `ratio="auto"` shows all of it, and `scroll={600}` shows a tall one in a window that scrolls.
- `<Frames columns min>` frames or drawings side by side.
- `<Gallery items={[{ src, label }]} />` many small pictures, like a mood board.
- `<ScreenTabs label pages={[{ name, stages: [{ name, src, label, note }] }]} ratio />` pages in tabs, each with a before and after switch. The last stage shows first. Add `startFirst` to open on the first one. A stage can be a live demo instead of a picture: `demo: { src, title, tip, note }`. With one page, only the switch shows.
- `<Slideshow label row slides={[{ src, label, caption, flag: { text, box } }]} />` a flow of screens, one at a time, that open full size. `row` shows them all side by side, for a short flow. `flag` puts a box on the problem: `[left, top, width, height]` in percent.
- `<Drawing name caption />` an SVG from `src/drawings`. In the file, `class="loud"` follows the primary color and `aria-label` is the alt text.
- `<Storyboard title text drawings steps />` an interaction, frame by frame, from drawings named `<drawings>-1`, `-2` and so on.

### Structure and flows
- `<Sitemap root note caption branches={[{ name, note, later, items: [{ label, note, kind, later }] }]} />` `kind` is `page`, `inline` or `popup`. `later="version two"` tags what isn't built yet.
- `<UserFlow title summary old perRow steps={[{ label, kind, note, flag, later }]} />` one person's steps. `kind` is `start`, `choice`, `popup` or `end`. With `old`, flags are problems. Without it, they're fixes. Use `perRow={6}` for a long flow.
- `<Journey lanes={[{ name, place }]} stages={[{ name, lane, steps, handoff }]} />` work that passes between people or apps. `lane` counts from 0.

### Demos
- `<LiveDemo src title tip note button />` a prototype in a frame. It loads when you scroll near it and doesn't take the keyboard or the scroll. Always give it a title.
- `<BuiltDemo name part title note />` a demo that runs inside the page, in a window you scroll. `name` is `slink`, `amber-site` or `appfit`. The parts are in `src/demos/`.

Every demo is the same size. Change `--demo-height` at the top of `global.css` to resize them all.

A demo stands in for product screenshots when there is one. Its note says it's a demo I made for my
portfolio, not the shipped product.

### Brand and system
- `<Swatches colors={[{ name, hex, use, text }]} blocks />` a brand's colors. `blocks` fills the page edge to edge, outside a Section.
- `<ThemeRows items={[{ token, light, dark, use }]} />` tokens with light and dark values.
- `<TypeRows items={[{ name, font, fallback, use, sample, weight, size }]} scale />` typefaces, or text styles with `scale`. Load the fonts with `fonts` in the project file.
- `<Scale items={[{ name, px }]} main />` spacing as bars.
- `<Atoms items={[{ title, text }]} flow />` Atomic Design in five drawings. Give five, smallest first. `flow` makes it one graphic with arrows.
- `<ContrastCards items={[{ result, background, color, text, note }]} />` color pairs shown on themselves.
- `<PairTester />` pick two of Vision's blues and see if small text passes.
- `<Tags items={[{ text, on }]} />` words from a product's buttons, shown large.
- `<TokenFlow font tokens={[{ from, name, hex, use, sample, fill }]} />` a color's way to the screen: the color, its token, a sample.
- `<TokenNames font roles versions tokens={[{ name, bg, on }]} />` click a token to take its name apart.
- `<ColorScale dark hues={[{ name, hex }]} pair={{ bg, text }} />` a scale from 200 to 000. Click two steps to check their contrast.
- `<IconLadder src label sizes dark caption />` an app icon at its real sizes, on light and dark.
- `<BrandMotion kind label caption />` brand motion drawn in code. `kind` is `logo`, `clouds`, `reveal` or `menu`. The props for each are in the file.
- `<SlinkLogo />` the Slink logo.

### Made by the page, not used in .mdx
`Hero`, `CaseStudy`, `SiteHeader` and `SiteFooter`. Every page on the site opens with `Hero`, uses the same header and
footer, and has lowercase headlines.

## Shared styles

Parts that look alike use the same class, so they stay alike. Use these before writing new CSS.

| Class | What it does |
| --- | --- |
| `.stack` | The space between parts in a Section, Band or Split. Parts don't set their own outside space. |
| `.headline` | The big headline of a section, band, brand or split. |
| `.boxes` | Gray boxes side by side: Steps, People, BigNumbers, ContrastCards, UserStory. |
| `.switch` | Two or more buttons where one is on: ScreenTabs, TokenNames. |
| `<mark>` | A highlighted word, like a status. |

A title with text under it is always an `h3` and a `p`. Any picture in a gray frame is a `<Frame>`.

## Adding a component

1. Only when a pattern shows up twice. Otherwise use what's here.
2. Build it in `src/components/`, with a usage comment at the top.
3. Put its styles in `src/styles/global.css`, using the tokens.
4. Add it to `src/components/mdx.ts`, this file and `docs/case-study-template.mdx`.
5. Check it at 1440px and 375px, with a keyboard, and run `npm run build`.

## Rules

- Alt text on every picture (`label`), visible focus, WCAG AA contrast, works at 375px.
- Anything that moves has a still version for reduced motion.
- No raw HTML patterns in `.mdx` files. Use a component.
- Never make up numbers, quotes or results.
- No placeholders on a published page. If a picture is missing, leave the part out.
