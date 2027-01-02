// The "edit copy" button and the field you type in. Saving happens in index.js.
// Grabbing an element to remove it or comment on it is in grab.js.
import { setupGrab } from './grab.js';

const host = document.createElement('copy-editor');
const ui = host.attachShadow({ mode: 'open' });
ui.innerHTML = `
  <style>
    :host { all: initial; }
    * { box-sizing: border-box; font: 500 14px/1.4 system-ui, sans-serif; }
    .bar { position: fixed; left: 16px; bottom: 16px; z-index: 99999; display: flex; gap: 10px; align-items: center; max-width: calc(100vw - 32px); }
    button { cursor: pointer; border: 1px solid #111; border-radius: 8px; background: #fff; color: #111; padding: 9px 14px; }
    button[aria-pressed='true'] { background: #111; color: #fff; }
    button:focus-visible { outline: 3px solid #2563eb; outline-offset: 2px; }
    [role='status'] { background: #111; color: #fff; border-radius: 8px; padding: 9px 14px; }
    [role='status']:empty { display: none; }
    .box { position: fixed; z-index: 99998; pointer-events: none; outline: 2px dashed #2563eb; outline-offset: 3px; border-radius: 2px; }
    dialog { border: 1px solid #111; border-radius: 12px; padding: 20px; width: min(600px, 92vw); max-height: 80vh; color: #111; background: #fff; }
    dialog p { margin: 0 0 14px; }
    dialog button { display: block; width: 100%; margin-top: 8px; text-align: left; overflow-wrap: anywhere; }
    dialog small { display: block; font-size: 12px; color: #555; }
  </style>
  <div class="bar"><button type="button" aria-pressed="false">Edit copy</button><button type="button" class="mode" aria-pressed="false" hidden>Grab elements</button><span role="status"></span></div>
  <div class="box" hidden></div>
  <dialog aria-label="Which one?"></dialog>`;
document.body.append(host);

const toggle = ui.querySelector('button');
const modeButton = ui.querySelector('.mode');
const status = ui.querySelector('[role=status]');
const box = ui.querySelector('.box');
const dialog = ui.querySelector('dialog');
const skip = 'script, style, noscript, textarea, svg, astro-island, copy-editor, astro-dev-toolbar';
const clean = (s) => s.replace(/\s+/g, ' ').trim();
const help = 'Click any text. Enter saves, Esc cancels. Option-click to use links and tabs.';
let on = false;
let grabbing = false; // true while clicks pick elements, not words
let busy = 0; // above 0 while a field is open or saving

function setOn(value) {
  on = value;
  sessionStorage.setItem('edit-copy', on ? '1' : '');
  toggle.setAttribute('aria-pressed', on);
  toggle.textContent = on ? 'Done editing' : 'Edit copy';
  modeButton.hidden = !on;
  setGrabbing(on && !!sessionStorage.getItem('edit-grab'));
}
function setGrabbing(value) {
  grabbing = value;
  if (on) sessionStorage.setItem('edit-grab', grabbing ? '1' : '');
  modeButton.setAttribute('aria-pressed', grabbing);
  status.textContent = !on ? '' : grabbing ? grab.help : help;
  box.hidden = true;
  grab.set(on, grabbing);
}
const grab = setupGrab({ ui, status, textNodes, clean, send, say, setBusy: (n) => (busy += n) });
toggle.onclick = () => setOn(!on);
modeButton.onclick = () => setGrabbing(!grabbing);
setOn(!!sessionStorage.getItem('edit-copy'));

// Keep the last message after the page reloads with the saved words
const last = JSON.parse(sessionStorage.getItem('edit-copy-said') || '{}');
if (on && Date.now() - last.at < 5000) status.textContent = last.text;

// A save reloads the page. Wait if the next text is already being edited.
import.meta.hot?.on('vite:beforeFullReload', async () => {
  while (busy) await new Promise((r) => setTimeout(r, 100));
});

function textNodes(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    const n = walker.currentNode;
    if (/[\p{L}\p{N}]/u.test(n.data) && !n.parentElement.closest(skip)) nodes.push(n);
  }
  return nodes;
}
function rangeOf(node) {
  const range = document.createRange();
  range.selectNodeContents(node);
  return range;
}
function textAt(e) {
  if (!(e.target instanceof Element) || e.target.closest(skip)) return;
  return textNodes(e.target).find((n) =>
    [...rangeOf(n).getClientRects()].some((r) => e.clientX >= r.left - 3 && e.clientX <= r.right + 3 && e.clientY >= r.top && e.clientY <= r.bottom),
  );
}

document.addEventListener('mousemove', (e) => {
  const node = on && !grabbing && !busy && textAt(e);
  box.hidden = !node;
  if (!node) return;
  const r = rangeOf(node).getBoundingClientRect();
  Object.assign(box.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
});
document.addEventListener('scroll', () => (box.hidden = true), true);

document.addEventListener(
  'click',
  (e) => {
    if (!on || grabbing || !(e.target instanceof Element) || e.target.closest('copy-editor, astro-dev-toolbar, astro-island')) return;
    const link = e.target.closest('a');
    if (e.altKey) {
      // The browser would download the link
      if (link) {
        e.preventDefault();
        location.href = link.href;
      }
      return;
    }
    const field = e.target.closest('copy-field');
    const node = !field && textAt(e);
    if (link || field || node) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (node) edit(node, link, e);
  },
  true,
);

function edit(node, link, e) {
  const all = textNodes(document.body);
  const at = all.indexOf(node);
  const old = clean(node.data);
  const details = {
    page: location.pathname,
    link: link?.getAttribute('href'),
    top: !!node.parentElement.closest('.page-top'),
    old,
    before: all.slice(Math.max(0, at - 3), at).map((n) => clean(n.data)),
    after: all.slice(at + 1, at + 4).map((n) => clean(n.data)),
  };
  const [, lead, trail] = node.data.match(/^(\s*)[^]*?(\s*)$/);
  const caret = document.caretRangeFromPoint?.(e.clientX, e.clientY);
  const offset = caret?.startContainer === node ? caret.startOffset : node.length;

  const field = document.createElement('copy-field');
  field.contentEditable = 'plaintext-only';
  field.style.cssText = 'outline: 2px solid #2563eb; outline-offset: 3px; border-radius: 2px; cursor: text; user-select: text; -webkit-user-select: text;';
  node.replaceWith(field);
  field.append(node);
  busy++;
  box.hidden = true;
  field.focus();
  getSelection().collapse(node, offset);

  let cancelled = false;
  field.addEventListener('keydown', (k) => {
    k.stopPropagation();
    if (k.isComposing) return;
    if (k.key === 'Escape') cancelled = true;
    if (k.key === 'Enter') k.preventDefault();
    if (k.key === 'Escape' || k.key === 'Enter') field.blur();
  });
  field.addEventListener(
    'blur',
    async () => {
      const text = clean(field.textContent);
      const show = (t) => (shown.data = lead + t + trail);
      const shown = document.createTextNode('');
      show(cancelled || !text ? old : text);
      field.replaceWith(shown);
      try {
        if (cancelled || text === old) return;
        if (!text) return void (status.textContent = 'Text can’t be empty, so nothing was saved.');
        const result = await send({ ...details, text });
        if (!result.saved) show(old);
        if (result.saved) say(`Saved to ${result.saved}`);
        else status.textContent = result.error ?? 'Cancelled. Nothing was saved.';
      } catch {
        show(old);
        status.textContent = 'Not saved. Is npm run dev still running?';
      } finally {
        busy--;
      }
    },
    { once: true },
  );
}

// Shows a message that stays when the page reloads
function say(text) {
  status.textContent = text;
  sessionStorage.setItem('edit-copy-said', JSON.stringify({ text, at: Date.now() }));
}

async function send(details) {
  const response = await fetch('/__copy', { method: 'POST', body: JSON.stringify(details) });
  const result = await response.json();
  if (!result.choices) return result;
  const pick = await choose(result);
  return pick ? send({ ...details, pick }) : {};
}

// The same words are in more than one spot, or they're in the site's code
function choose({ choices, ask: question }) {
  const ask = document.createElement('p');
  ask.textContent = question ?? (choices.length > 1 ? 'I found these words in more than one spot. Which one should change?' : 'These words are in the site’s code. Change them here?');
  const buttons = choices.map(({ id, where, preview }) => {
    const b = document.createElement('button');
    const small = document.createElement('small');
    small.textContent = where;
    b.append(preview, small);
    b.onclick = () => dialog.close(id);
    return b;
  });
  const cancel = document.createElement('button');
  cancel.textContent = 'Cancel';
  cancel.onclick = () => dialog.close('');
  dialog.replaceChildren(ask, ...buttons, cancel);
  dialog.returnValue = '';
  dialog.showModal();
  return new Promise((done) => dialog.addEventListener('close', () => done(dialog.returnValue), { once: true }));
}
