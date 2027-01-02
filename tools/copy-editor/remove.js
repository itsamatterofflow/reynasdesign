// Takes a grabbed element out of its content file.
// A "piece" is anything in a file that can go on its own: a component, a paragraph, an item in a list, an optional field.
// The right piece has the element's words and pictures in it, and none from the rest of the page.
import fs from 'node:fs';
import { CONTENT, list, filesFor, findAll, closest } from './index.js';

// Optional in the schema, but the page needs them
const NEEDED = new Set(['cover', 'coverLabel']);
const removed = []; // for undo, newest last

const optionalProp = (component, name) => {
  const file = `src/components/${component}.astro`;
  return fs.existsSync(file) && new RegExp(`\\b${name}\\?:`).test(fs.readFileSync(file, 'utf8'));
};
const optionalField = (name) =>
  !NEEDED.has(name) && new RegExp(`^\\s*${name}: .*\\.(optional\\(\\)|default\\([^)]*\\)),?\\s*(//.*)?$`, 'm').test(fs.readFileSync('src/content.config.ts', 'utf8'));

// `only` marks a piece that is the only thing in its parent, so the parent goes too. `canEmpty` is for a parent
// that still works with nothing in it, like a section with a title.
// `how` is what goes with it: its comma, the space before it, or its whole line.
async function piecesIn(file, source) {
  const { mdxToMdast, markdownToMdast } = await import('satteri');
  const pieces = [];
  const tree = (file.endsWith('.mdx') ? mdxToMdast : markdownToMdast)(source, { features: { frontmatter: true } });
  for (const node of tree.children) {
    if (node.type === 'yaml') pieces.push(...(await yamlPieces(source)));
    else await visit(node, false);
  }
  return pieces;

  async function visit(node, only, canEmpty) {
    const [start, end] = [node.position.start.offset, node.position.end.offset];
    if (!['text', 'break'].includes(node.type)) pieces.push({ start, end, only, canEmpty, how: 'line' });
    if (node.type.startsWith('mdxJsx') && node.name) pieces.push(...(await propPieces(source, node, start, end)));
    for (const child of node.children ?? []) await visit(child, node.children.length === 1, node.type.startsWith('mdxJsx'));
  }
}

// Items and optional props written in a component's tag
async function propPieces(source, node, start, end) {
  const { parseExpression } = await import('@babel/parser');
  const inside = node.children?.[0]?.position.start.offset;
  const tag = inside ? `${source.slice(start, inside).trimEnd()}</${node.name}>` : source.slice(start, end);
  const pieces = [];
  const visit = (n, parent) => {
    if (!n || typeof n.type !== 'string') return;
    const add = (piece, how, only = false) => pieces.push({ start: start + piece.start, end: start + piece.end, how, only });
    if (n.type === 'JSXAttribute' && optionalProp(node.name, n.name.name)) add(n, 'space');
    if (n.type === 'ObjectProperty' && optionalProp(node.name, n.key.name ?? n.key.value)) add(n, 'comma');
    // A list inside a list is a table row, where every cell has to stay
    if (n.type === 'ArrayExpression' && parent.type !== 'ArrayExpression') n.elements.forEach((item) => item && add(item, 'comma', n.elements.length === 1));
    for (const value of Object.values(n)) [value].flat().forEach((child) => child && typeof child === 'object' && visit(child, n));
  };
  visit(parseExpression(tag, { plugins: ['jsx'] }), {});
  return pieces;
}

async function yamlPieces(source) {
  const { parseDocument, visit } = await import('yaml');
  const from = source.indexOf('\n') + 1;
  const pieces = [];
  const end = (node) => from + source.slice(from, from + node.range[1]).trimEnd().length;
  visit(parseDocument(source.slice(from, source.indexOf('\n---', 3))), {
    Seq(_, seq) {
      for (const item of seq.items) {
        const start = from + item.range[0];
        pieces.push({ start: seq.flow ? start : source.lastIndexOf('-', start - 1), end: end(item), how: seq.flow ? 'comma' : 'line', only: seq.items.length === 1 });
      }
    },
    Pair(_, pair, path) {
      if (pair.value?.range && optionalField(pair.key.value)) pieces.push({ start: from + pair.key.range[0], end: end(pair.value), how: path.at(-1).flow ? 'comma' : 'line', only: false });
    },
  });
  return pieces;
}

function cut(source, { start, end, how }) {
  const before = source.slice(0, start);
  const after = source.slice(end);
  const lead = before.match(/[ \t]*$/)[0];
  const ownLine = /(^|\n)$/.test(before.slice(0, before.length - lead.length));
  if (how === 'space') return before.trimEnd() + after;
  if (how === 'comma') {
    const comma = after.match(/^\s*,[ \t]*/);
    if (!comma) return before.replace(/,\s*$/, '') + after;
    const rest = after.slice(comma[0].length);
    return ownLine && rest.startsWith('\n') ? before.slice(0, before.length - lead.length) + rest.slice(1) : before + rest;
  }
  if (ownLine && /^[ \t]*(\n|$)/.test(after)) {
    const top = before.slice(0, before.length - lead.length);
    const rest = after.replace(/^[ \t]*(\n|$)/, '');
    return top + (/\n\n$/.test(top) ? rest.replace(/^\n/, '') : rest);
  }
  return before + (/\s$/.test(before) ? after.replace(/^ /, '') : after);
}

// Where each word or picture is in a file
function placesOf(file, source, { texts, media }) {
  const places = new Map();
  for (const t of new Set(texts)) places.set(t, findAll([file], t).map((s) => s.start));
  for (const m of new Set(media)) {
    const found = [];
    for (let at = source.indexOf(m); at >= 0; at = source.indexOf(m, at + 1)) if (!/[\w./?&=-]/.test(source[at + m.length] ?? '')) found.push(at);
    places.set(m, found);
  }
  return places;
}

export async function remove({ inside, outside, before = [], after = [], pick, ...where }) {
  const files = filesFor(where, list(CONTENT, /\.mdx?$/));
  const mine = new Set([...inside.texts, ...inside.media]);
  const elsewhere = new Set([...outside.texts, ...outside.media]);
  const count = (list, t) => list.filter((x) => x === t).length;
  const onPage = (t) => [inside, outside].reduce((sum, { texts, media }) => sum + count(texts, t) + count(media, t), 0);
  let found = [];
  let tooBig = false;
  for (const file of files) {
    const source = fs.readFileSync(file, 'utf8');
    const own = placesOf(file, source, inside);
    const others = [...placesOf(file, source, outside)].filter(([t]) => !mine.has(t));
    const has = (piece, at) => at.some((n) => n >= piece.start && n < piece.end);
    const pieces = await piecesIn(file, source);
    const fits = pieces.flatMap((piece) => {
      const missing = [...own].filter(([, at]) => at.length && !has(piece, at));
      const here = [...own].filter(([, at]) => has(piece, at));
      // Words that are missing here are fine if the rest of the page has them too, like a label on every card
      if (!here.length || missing.some(([t]) => !elsewhere.has(t))) return [];
      // The rest of the page needs these words, and there's no other spot they could come from
      const taken = others.some(([t, at]) => has(piece, at) && at.filter((n) => !has(piece, [n])).length < count(outside.texts, t) + count(outside.media, t));
      if (taken) {
        tooBig = true;
        return [];
      }
      // Words the page shows more often than the file has them also come from a component, so this could be the wrong spot.
      // A picture can show twice, big and small, from the same spot.
      const sure = here.some(([t, at]) => inside.media.includes(t) || onPage(t) <= at.length);
      return [{ ...piece, count: here.length, sure, file, source }];
    });
    const most = Math.max(...fits.map((f) => f.count));
    const best = fits.filter((f) => f.count === most);
    const holds = (a, b) => a !== b && a.start <= b.start && a.end >= b.end && a.end - a.start > b.end - b.start;
    for (let piece of best.filter((a) => !best.some((b) => holds(a, b)))) {
      // Take the parent too if it would be left empty
      while (piece?.only) {
        const parent = best.filter((b) => holds(b, piece)).sort((a, b) => a.end - a.start - (b.end - b.start))[0];
        if (!parent && piece.canEmpty) break;
        piece = parent;
      }
      if (!piece) continue;
      const line = source.slice(0, piece.start).split('\n').length;
      const id = `${file}:${piece.start}:${piece.end}`;
      if (!found.some((f) => f.id === id)) found.push({ ...piece, id, line });
    }
  }
  if (!found.length)
    return { error: tooBig ? 'This can’t go without what’s around it. Try Bigger, or leave Claude a comment.' : 'I can’t remove this one by itself. Leave Claude a comment and it can.' };

  const spot = pick ? found.find((f) => f.id === pick) : found.length === 1 ? found[0].sure && found[0] : closest(found, before, after);
  if (!spot)
    return {
      ask: found.length > 1 ? 'I found this in more than one spot. Which one should go?' : 'I’m not sure this is the right spot. Remove this?',
      choices: found.map(({ id, file, line, source, start }) => ({ id, where: `${file.replace('src/', '')}:${line}`, preview: source.slice(start, start + 140) })),
    };
  const result = cut(spot.source, spot);
  fs.writeFileSync(spot.file, result);
  removed.push({ file: spot.file, was: spot.source, now: result });
  return { removed: `${spot.file.replace('src/', '')}:${spot.line}`, undos: removed.length };
}

export function undo() {
  const last = removed.pop();
  if (!last) return { error: 'Nothing to undo.', undos: 0 };
  if (fs.readFileSync(last.file, 'utf8') !== last.now) {
    removed.push(last);
    return { error: 'That file changed after the removal, so I didn’t undo it.', undos: removed.length };
  }
  fs.writeFileSync(last.file, last.was);
  return { undone: last.file.replace('src/', ''), undos: removed.length };
}
