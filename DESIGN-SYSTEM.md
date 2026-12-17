# The portfolio design system

Read this before adding or changing a case study. The live version, with an example of every
component, is at `/design-system` (run `npm run dev` and open http://localhost:4321/design-system).

## How it fits together

| Piece | Where |
| --- | --- |
| Tokens (colors, fonts, sizes) | top of `src/styles/global.css` |
| Components | `src/components/*.astro` |
| The list case studies can use | `src/components/mdx.ts` |
| Live reference page | `src/pages/design-system.astro` |
| Copy-ready case study | `docs/case-study-template.mdx` |

Brand colors (like Slink's navy or AppFit's blue) only go where they show the brand itself: Palette,
TypeScale, ArtCard and screenshots. Planning pieces like UserStory, UserFlow, Sitemap and Card always
use the site's tokens.

## Page template

Use this section order and skip what you don't have: goal, research, findings, competitors,
requirements and structure, design (wireframes, then before and after), testing, results, next.

## Components

### Layout and media
- `<Grid cols={2|3|4}>` side by side screens or cards. Fewer columns on phones.
- `<Card title text />` or `<Card title items={[...]} />` one idea per card: goals, findings, principles, component lists. Content can also go inside.
- `<Screen src label caption frame="browser|phone|none" ratio scroll crop />` any image. A missing `src` shows a labeled placeholder.
- `<BeforeAfter before={{ src, label, caption }} after={{...}} frame ratio scroll />` old and new at the same size, tagged.
- `<Slideshow label slides={[{ src, label, caption, flag: { title, note, box: [left, top, width, height] } }]} />` a flow of many screens with a lightbox. `flag` marks a problem screen with a red ring.

### Data and proof
- `<Table caption>` wrap any markdown table (blank line before and after). Scrolls sideways on phones.
- `<Comparison caption criteria rows={[{ name, us, scores: [{ score: 1|2|3, note }] }]} />` competitive analysis.
- `<Metrics items={[{ value, label }]} />` real numbers only.
- `<Quote who>` a real quote.
- `<Credits items={[...]} />` credit other people's work.

### Research and planning
- `<Persona name role quote goals frustrations pays />` two in a `<Grid cols={2}>`.
- `<UserStory title area who want so done />` features as user stories, in the site style (no brand colors). `area` groups them.
- `<UserFlow title tone="old|new" summary steps={[{ label, kind: start|step|decision|dialog|end, note, flag }]} />` old is gray with problems, new is the site style with wins. No brand colors.
- `<Sitemap root rootNote branches={[{ name, note, items: [{ label, note, kind: section|inline|dialog|page }] }]} />` in the site style. No brand colors.
- `<Legend groups={[{ title, items: [{ label, color, shape: box|pill|bar|line, border: solid|dashed|heavy }] }]} />` a one-row key. Labels are a word or two.

### Brand and system
- `<Palette colors={[{ name, hex, use }]} />` with tints.
- `<TypeScale fontsHref color styles={[{ name, family, size, weight, lineHeight, sample, use, upper }]} />` `color` is the brand's text color for the samples.
- `<ArtCard src label title caption />` illustrations and ads in same-size cards. Several `src` make a 2 x 2 kit.
- `<Masonry tiles={[{ src, label, rows }]} />` mood board. Each column's `rows` add up to 12 (4 columns).
- `<RefBoard columns={[[{ src, label, caption }], ...]} />` captioned references in columns that end even.
- `<Playground src="/playground/<brand>" title caption />` live coded components. Desktop only.

## Adding a component

1. Only when a pattern shows up twice. Otherwise use what's here.
2. Build it in `src/components/`, with a usage comment at the top.
3. Put its styles in `src/styles/global.css`, using the tokens.
4. Add it to `src/components/mdx.ts`, this file, and the reference page.
5. Check it at 1440px and 375px, with a keyboard, and run `npm run build`.

## Rules

- Alt text on every image (`label`), visible focus, WCAG AA contrast, works at 375px.
- No raw HTML patterns in `.mdx` files. Use a component.
- Never make up metrics. Recreations say "(recreation)". Vitech data is always "(made-up data)".
