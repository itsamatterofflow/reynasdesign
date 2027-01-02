// Edit the site's words in the browser, with `npm run dev` only. Never part of the live site.
// client.js turns clicked text into a field. This file finds that text in the source and saves it.
// grab.js is the part where you grab an element. remove.js takes it out of the source, comments.js keeps notes for Claude.
import fs from 'node:fs';
import path from 'node:path';
import { remove, undo } from './remove.js';
import { listComments, addComment, deleteComment } from './comments.js';

export const CONTENT = 'src/content';
const CODE = ['src/pages', 'src/components', 'src/layouts'];
// Settings, not words. Changing one could break a page.
const SETTINGS = new Set('id src href image cover photo logo thumb brand type alsoType order icon ratio min height width demo builtOn fonts project accent replaces class'.split(' '));

export const list = (dir, ext) =>
  fs.readdirSync(dir, { recursive: true }).filter((f) => ext.test(f)).map((f) => path.join(dir, f));

// The files a text most likely comes from. `link` is the link it sits in, which can show another project's words.
// `top` is the top of a project page: its words are in the short page's file, even on the long page.
export function filesFor({ page, link, top }, all) {
  const fileOf = (p) => {
    const [, kind, id] = p?.match(/\/(work|brands)\/([^/]+)/) ?? [];
    return kind && `${kind === 'work' ? 'projects' : 'brands'}/${id}.`;
  };
  let own = fileOf(page) ?? 'pages/';
  if (page.includes('/resume')) own = 'resume.';
  if (page.includes('/process') && !top) own = own.replace('projects/', 'process/');
  return all.filter((f) => [own, fileOf(link)].some((name) => name && f.includes(name)));
}

// Matches text as the page shows it, even if the file has other quote marks, escapes or line breaks.
function pattern(text) {
  const source = [...text.replace(/\s+/g, ' ')].map((c) => {
    if (c === ' ') return '\\s+';
    if ("'’‘".includes(c)) return "(?:''|\\\\?['’‘])";
    if ('"“”'.includes(c)) return '(?:&quot;|\\\\?["“”])';
    if (c === '…') return '(?:…|\\.\\.\\.)';
    if (c === '—' || c === '–') return '(?:[—–]|-{2,3})';
    if (c === '&') return '&(?:amp;)?';
    if (c === '<') return '(?:&lt;|\\\\?<)';
    if (c === '{') return '(?:&#123;|\\\\?\\{)';
    return /[\p{L}\p{N}]/u.test(c) ? c : '\\\\?' + c.replace(/[.*+?^$}()|[\]\\/]/g, '\\$&');
  });
  return new RegExp(source.join(''), 'gu');
}

// How the text is written at this spot, or nothing if it's only part of a longer text.
function kindOf(file, source, start, end) {
  const top = source.startsWith('---') ? source.indexOf('\n---', 3) : -1;
  const inTop = start < top;
  const code = file.endsWith('.astro');
  const before = source.slice(source.lastIndexOf('\n', start - 1) + 1, start);
  const after = source.slice(end).split('\n', 1)[0];
  if (SETTINGS.has(before.match(/([\w-]+)\s*[:=]\s*['"]?$/)?.[1])) return;

  const quote = before.at(-1);
  if (`'"\``.includes(quote || ' ') && after[0] === quote && !(quote === '`' && !/[[{(,:=]\s*`$/.test(before))) {
    if (inTop && code) return /[=?:[,]\s*.$/.test(before) ? `string${quote}` : undefined; // a default, like title = 'the problem'
    if (inTop) return quote === "'" ? 'yaml-single' : 'yaml-double';
    return before.at(-2) === '=' ? 'attribute' : `string${quote}`;
  }
  if (inTop && code) return;
  if (inTop) {
    const inline = /[{[]/.test(before);
    const starts = inline ? /[:[,]\s*$/ : /(:|^\s*-)\s+$/;
    const ends = inline ? /^\s*[,}\]]/ : /^\s*$/;
    return starts.test(before) && ends.test(after) ? (inline ? 'yaml-inline' : 'yaml') : undefined;
  }
  if (/(^|[>*_`[)}]|^\s*(#+|[-+]|\d+\.))\s*$/.test(before) && /^\s*($|[<*_`[\]{])/.test(after)) return code ? 'html' : 'markdown';
}

export function findAll(files, text) {
  return files.flatMap((file) => {
    const source = fs.readFileSync(file, 'utf8');
    return [...source.matchAll(pattern(text))].flatMap((m) => {
      const start = m.index;
      const end = start + m[0].length;
      const kind = kindOf(file, source, start, end);
      const line = source.slice(0, start).split('\n').length;
      return kind ? [{ id: `${file}:${start}`, file, start, end, kind, line, preview: source.split('\n')[line - 1].trim().slice(0, 140) }] : [];
    });
  });
}

// When the same words are in several spots, the right one sits near the same neighbors as on the page.
export function closest(spots, before, after) {
  const files = [...new Set(spots.map((s) => s.file))];
  const near = [...before.map((t) => [t, -1]), ...after.map((t) => [t, 1])].map(([t, side]) => [findAll(files, t), side]);
  const scored = spots
    .map((spot) => ({
      spot,
      score: near.reduce((sum, [found, side]) => {
        const gaps = found.filter((f) => f.file === spot.file && (f.start - spot.start) * side > 0).map((f) => Math.abs(f.line - spot.line));
        return gaps.length ? sum + 1 / (1 + Math.min(...gaps)) : sum;
      }, 0),
    }))
    .sort((a, b) => b.score - a.score);
  return scored[0].score > scored[1].score * 1.5 ? scored[0].spot : undefined;
}

function write(kind, text) {
  const t = text.replace(/(\p{L})'(?=\p{L})/gu, '$1’');
  const single = `'${t.replaceAll("'", "''")}'`;
  if (kind === 'yaml-single') return t.replaceAll("'", "''");
  if (kind === 'yaml-double') return t.replace(/["\\]/g, '\\$&');
  if (kind.startsWith('yaml')) {
    const plain = /^[\p{L}\d][^:#]*$/u.test(t) && /\p{L}/u.test(t) && !/^(true|false|null|yes|no|on|off)$/i.test(t);
    return plain && !(kind === 'yaml-inline' && /[,{}[\]]/.test(t)) ? t : single;
  }
  if (kind === 'attribute') return t.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
  if (kind.startsWith('string')) return t.replace(/\\/g, '\\\\').replaceAll(kind.at(-1), `\\${kind.at(-1)}`).replaceAll('${', '\\${');
  const html = (s) => s.replace(/&(?=#?\w+;)/g, '&amp;').replaceAll('<', '&lt;').replaceAll('{', '&#123;').replaceAll('}', '&#125;');
  if (kind === 'html') return html(t);
  return html(t.replace(/[\\*_`[\]]/g, '\\$&')).replace(/^(\d*)([#>+.-])(?=\s)/, '$1\\$2');
}

export function save({ old, text, before = [], after = [], pick, ...where }) {
  const all = list(CONTENT, /\.mdx?$/);
  const own = findAll(filesFor(where, all), old);
  // The same words can also be a label in a component, like "the problem"
  const shared = CODE.flatMap((dir) => findAll(list(dir, /\.astro$/), old));
  const spots = [...(own.length ? own : findAll(all, old)), ...shared];
  if (!spots.length) return { error: 'I can’t find these words in the content files, so nothing was saved.' };

  // Ask when it isn't clear. A project page shouldn't change another project's words without asking.
  const sure = !shared.length && (own.length || !where.page.includes('/work/'));
  let spot;
  if (pick) spot = spots.find((s) => s.id === pick);
  else if (sure) spot = spots.length === 1 ? spots[0] : closest(spots, before, after);
  if (!spot) return { choices: spots.map(({ id, file, line, preview }) => ({ id, where: `${file.replace('src/', '')}:${line}${file.endsWith('.astro') ? ', may show on other pages too' : ''}`, preview })) };

  const source = fs.readFileSync(spot.file, 'utf8');
  fs.writeFileSync(spot.file, source.slice(0, spot.start) + write(spot.kind, text) + source.slice(spot.end));
  return { saved: `${spot.file.replace('src/', '')}:${spot.line}` };
}

const actions = { save, remove, undo, listComments, addComment, deleteComment };

export default function copyEditor() {
  return {
    name: 'copy-editor',
    hooks: {
      'astro:config:setup': ({ command, injectScript }) => {
        if (command === 'dev') injectScript('page', `import '/tools/copy-editor/client.js';`);
      },
      'astro:server:setup': ({ server }) => {
        server.middlewares.use('/__copy', async (req, res) => {
          // Only the site itself may save, not another website open in the browser
          if (req.method !== 'POST' || req.headers['sec-fetch-site'] !== 'same-origin') return res.writeHead(403).end();
          let result;
          try {
            let body = '';
            for await (const chunk of req.setEncoding('utf8')) body += chunk;
            const { action = 'save', ...details } = JSON.parse(body);
            result = await actions[action](details);
          } catch (e) {
            result = { error: e.message };
          }
          res.setHeader('content-type', 'application/json');
          res.end(JSON.stringify(result));
        });
      },
    },
  };
}
