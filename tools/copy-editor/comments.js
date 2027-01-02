// Comments for Claude, kept in comments.json next to this file. CLAUDE.md says how Claude uses them.
import fs from 'node:fs';
import { CONTENT, list, filesFor, findAll } from './index.js';

const FILE = 'tools/copy-editor/comments.json';
const read = () => (fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : []);
const write = (comments) => fs.writeFileSync(FILE, JSON.stringify(comments, null, 2) + '\n');

export const listComments = () => ({ comments: read() });

export function addComment({ note, page, element, text, selector, texts, link, top }) {
  const files = filesFor({ page, link, top }, list(CONTENT, /\.mdx?$/));
  // Long texts first: a short one, like a label, can be in many spots
  const spot = texts.sort((a, b) => b.length - a.length).slice(0, 10).map((t) => findAll(files, t)[0]).find(Boolean);
  const comment = { id: Date.now(), page, note, element, text, source: spot && `${spot.file}:${spot.line}`, selector };
  write([...read(), comment]);
  return { comments: read() };
}

export function deleteComment({ id }) {
  write(read().filter((c) => c.id !== id));
  return { comments: read() };
}
