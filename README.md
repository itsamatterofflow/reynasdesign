# reynasdesign

Reyna Perez's design portfolio, organized by brand. Each brand page tells the whole story,
from the logo to the design system to the products built on it.

Live site: https://itsamatterofflow.github.io/reynasdesign/

## Run it

```bash
npm install
npm run dev
```

To change words, click **Edit copy** in the bottom left corner, then click any text. Enter saves it to the
content file. Push to put it live. The button only shows with `npm run dev`. Its code is in `tools/copy-editor/`.

To remove something or leave Claude a comment, click **Grab elements** while editing, then click any part of the
page. **Remove** takes it out of the content file, and **Undo** brings it back. Comments show as numbered pins. Tell
Claude Code "do my comments" when you're ready.

## Add a case study

Open this repo in Claude Code and say something like:

> Add a case study for the Slink dashboard. Use the screens in my slink-prototype repo.

Claude follows the rules in `CLAUDE.md`. To do it by hand, copy any file in
`src/content/projects/` and `src/content/process/`, change the words, and drop screens into `public/brands/<brand>/`.

## Change the look

Colors, fonts and spacing are at the top of `src/styles/global.css`. Change `--primary` and the
loud color changes on every page.
