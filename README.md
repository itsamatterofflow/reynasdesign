# reynasdesign

Reyna Perez's design portfolio, organized by brand. Each brand page tells the whole story,
from the logo to the design system to the products built on it.

Live site: https://itsamatterofflow.github.io/reynasdesign/

## Run it

```bash
npm install
npm run dev
```

## Add a case study

Open this repo in Claude Code and say something like:

> Add a case study for the Slink dashboard. Use the screens in my slink-prototype repo.

Claude follows the rules in `CLAUDE.md`. To do it by hand, copy any file in
`src/content/projects/` and `src/content/process/`, change the words, and drop screens into `public/brands/<brand>/`.

## Change the look

Colors, fonts and spacing are at the top of `src/styles/global.css`. Change `--primary` and the
loud color changes on every page except the landing page.
