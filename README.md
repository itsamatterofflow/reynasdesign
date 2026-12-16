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
`src/content/projects/`, change the frontmatter, and drop screens into `public/brands/<brand>/`.

## Change the look

The current style is a plain wireframe placeholder. Every visual choice lives in
`src/styles/global.css`, so a new design style can replace that one file.
