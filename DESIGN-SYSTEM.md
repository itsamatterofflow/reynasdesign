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
In a design system case study, a Methodology section (how the system is organized, like
`<AtomicLevels>`) comes right before the foundations (tokens, color, type, units).

Every published case study opens with a three-line summary under the title: problem, what I did,
result. Write it in the `tldr` frontmatter and the page shows it with `<Tldr>`. Don't add it in the
body. One sentence each, and the result only uses real outcomes.

## Components

### Layout and media
- `<Grid cols={2|3|4}>` side by side screens or cards. Fewer columns on phones.
- `<Card title text />` or `<Card title items={[...]} />` one idea per card: goals, findings, principles, component lists. Content can also go inside.
- `<Screen src label caption frame="browser|phone|none" ratio scroll crop />` any image. A missing `src` shows a labeled placeholder.
- `<BeforeAfter before={{ src, label, caption }} after={{...}} frame ratio scroll />` old and new at the same size, tagged.
- `<ScreenTabs label pages={[{ name, note, before: { src, label }, after: { src, label } }]} frame ratio />` several pages in tabs, each with a Wireframe / Final design switch. For more than two stages, give a page `stages: [{ name, src, label, note }]` instead of before and after (for example Wireframe, Mockup v1, Mockup v2). A stage's `note` shows while it is picked. The last stage shows first.
- `<Slideshow label slides={[{ src, label, caption, flag: { title, note, box: [left, top, width, height] } }]} />` a flow of many screens with a lightbox. `flag` marks a problem screen with a red ring.

### Data and proof
- `<Table caption>` wrap any markdown table (blank line before and after). Scrolls sideways on phones.
- `<PositionMap caption x={[left, right]} y={[bottom, top]} items={[{ name, x, y, us }]} />` a 2 x 2 competitor map. x and y run 0 to 100. `us` marks your product.
- `<Comparison caption criteria rows={[{ name, us, scores: [{ score: 1|2|3, note }] }]} />` competitive analysis.
- `<Metrics items={[{ value, label }]} />` real numbers only.
- `<Quote who>` a real quote.
- `<Credits items={[...]} />` credit other people's work.

### Research and planning
- `<Persona name role quote goals frustrations pays />` two in a `<Grid cols={2}>`.
- `<UserStory title area who want so done />` features as user stories, in the site style (no brand colors). `area` groups them.
- `<UserFlow title tone="old|new" summary current perRow steps={[{ label, kind: start|step|decision|dialog|end, note, flag, release }]} />` old is gray with problems, new is the site style with wins. No brand colors. Releases work like Sitemap: `current="v1"`, `release: 'v2'` on later steps. For more than about 7 steps, set `perRow={6}`: the flow wraps into rows that snake, with arrows that turn at each row end.
- `<Journey title summary lanes={[{ name, place }]} stages={[{ name, lane, steps: ['...'], handoff }]} />` a user journey when work passes between people or apps: a lane per person, a column per stage. `lane` is the lane's index, `handoff` marks the work moving to another lane. Use UserFlow for one person's steps. On phones it folds into one list.
- `<Sitemap root rootNote current branches={[{ name, note, release, items: [{ label, note, kind: section|inline|dialog|page, release }] }]} />` in the site style. No brand colors. For an MVP, set `current="v1"` and `release: 'v2'` on later items or whole branches: they show faded and tagged, and the key explains it.
- `<Legend groups={[{ title, items: [{ label, color, shape: box|pill|bar|line, border: solid|dashed|heavy }] }]} />` a one-row key. Labels are a word or two.

### Brand and system
- `<Palette colors={[{ name, hex, use }]} tints />` with tints. `tints={[]}` shows swatches only, for dark tokens.
- `<ColorScale dark hues={[{ name, hex }]} pair={{ bg, text }} />` a numbered 200 to 000 scale per hue, built from the pure hue (100). Click a step for the background, then the text: dots mark every step that passes, and a meter shows the contrast. `layout="sidebar"` puts the controls in a dark panel beside the scale.
- `<TokenFlow font tokens={[{ from, name, hex, use, sample, as }]} />` each color token traced from its primitive step to a live sample in the product. `as` is `fill` or `text`.
- `<TokenNames font roles={[{ name, note }]} versions={[{ name, note }]} tokens={[{ name, bg, on }]} />` how color token names are built: a grid of every token by role and version. Click one to see its name split into parts, each part explained, with its "on" text color and contrast.
- `<AtomicLevels levels={[{ name, examples }]} caption />` Atomic Design as five drawn panels, each built from the one before. Give five levels.
- `<SpacingScale base units={[{ name, px }]} near={[...]} far={[outer, inner]} />` spacing units as a staircase, then one example with large spaces outside and small spaces nested inside.
- `<TypeScale fontsHref color styles={[{ name, family, size, weight, lineHeight, sample, use, upper }]} />` `color` is the brand's text color for the samples.
- `<IconLadder src label sizes dark caption />` an app icon at true sizes on light and dark, to check it reads when small.
- `<BrandMotion kind label caption />` coded brand motion on the brand gradient (`sky` overrides it). `kind="logo"` takes `icon name tagline`, plus `wordmark` (an image) when the name uses a font the site can't load, `kind="clouds"` sways clouds along the bottom, `kind="reveal"` takes `text` and fills it in word by word. `kind="menu"` takes `prompt`, `button` and `items` and shows a cursor clicking the button in an ask box to open a menu, on a loop. Plays on scroll, has Replay, and shows the last frame for reduced motion.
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
- Never make up metrics. Recreations say "(recreation)".
