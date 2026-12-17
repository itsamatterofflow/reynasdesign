// Interactive playground for the Slink components (shown in the Slink brand case study on desktop).
// Pick a component, change its properties, see it live and copy its HTML and CSS.
// The components in ./components are copied from the Slink prototype repo.
import { useEffect, useRef, useState } from 'react';
import Button from './components/Button.jsx';
import TextField from './components/TextField.jsx';
import Checkbox from './components/Checkbox.jsx';
import Pill from './components/Pill.jsx';
import Accordion from './components/Accordion.jsx';
import Toast from './components/Toast.jsx';
import Dialog from './components/Dialog.jsx';
import { GoBackBurst, NumberStar } from './components/Starburst.jsx';
import Squiggle from './components/Squiggle.jsx';
import SlantBox from './components/SlantBox.jsx';
import { iconMap } from './utils/iconMap.js';
import tokensCss from './styles/tokens.css?raw';
import buttonCss from './components/Button.css?raw';
import textFieldCss from './components/TextField.css?raw';
import checkboxCss from './components/Checkbox.css?raw';
import pillCss from './components/Pill.css?raw';
import accordionCss from './components/Accordion.css?raw';
import toastCss from './components/Toast.css?raw';
import dialogCss from './components/Dialog.css?raw';
import starburstCss from './components/Starburst.css?raw';
import squiggleCss from './components/Squiggle.css?raw';
import slantBoxCss from './components/SlantBox.css?raw';
import './styles/tokens.css';
import './styles/base.css';
import './Playground.css';

// --- helpers to show the live HTML and the CSS it needs ----------------------------------
const CSS = {
  button: buttonCss, goback: starburstCss, textfield: textFieldCss, checkbox: checkboxCss, pill: pillCss,
  accordion: accordionCss, slantbox: slantBoxCss, toast: toastCss, dialog: dialogCss, squiggle: squiggleCss, numberstar: starburstCss,
};
const ICON_NAMES = Object.fromEntries(Object.entries(iconMap).map(([name, src]) => [src, name.replace(/ /g, '-')]));

// Only the tokens a component uses, so the CSS works when pasted on its own.
function cssFor(id) {
  const css = CSS[id] || '';
  const used = new Set([...css.matchAll(/var\((--[\w-]+)/g)].map((m) => m[1]));
  for (let added = true; added; ) {
    added = false;
    for (const line of tokensCss.split('\n')) {
      const m = line.match(/^\s*(--[\w-]+):\s*(.*);/);
      if (m && used.has(m[1])) for (const d of m[2].matchAll(/var\((--[\w-]+)/g)) if (!used.has(d[1])) { used.add(d[1]); added = true; }
    }
  }
  const vars = tokensCss.split('\n').filter((l) => { const m = l.match(/^\s*(--[\w-]+):/); return m && used.has(m[1]); }).map((l) => '  ' + l.trim().replace(/\s*\/\*.*\*\/\s*$/, ''));
  const assets = '/* Shapes and icons load from your own assets/ folder. */\n';
  const body = css.replace(/^\/\/.*$/gm, '').replace(/url\('\.\.\/assets\//g, "url('assets/").trim();
  return (vars.length ? `:root {\n${vars.join('\n')}\n}\n\n` : '') + (/url\(/.test(body) ? assets : '') + body;
}

// Pretty print the preview's HTML: one tag per line, indented.
const VOID = new Set(['img', 'input', 'br', 'hr', 'meta', 'link']);
function prettyHtml(html) {
  // drop the playground's own sizing wrapper; it isn't part of the component
  const wrap = html.match(/^<div class="pg-wrap"[^>]*>([\s\S]*)<\/div>$/);
  if (wrap) html = wrap[1];
  html = html
    .replace(/class="([^"]*?)\s+"/g, 'class="$1"')
    .replace(/src="(data:[^"]+|[^"]+\.svg)"/g, (m, src) => `src="assets/icons/${ICON_NAMES[src] || 'icon'}.svg"`)
    .replace(/ style=""/g, '')
    .replace(/>\s+</g, '><');
  const out = [];
  let depth = 0;
  for (const tok of html.split(/(<[^>]+>)/).filter((t) => t.trim())) {
    if (tok.startsWith('</')) { depth = Math.max(0, depth - 1); out.push('  '.repeat(depth) + tok); continue; }
    out.push('  '.repeat(depth) + tok.trim());
    if (tok.startsWith('<') && !tok.endsWith('/>') && !VOID.has(tok.slice(1).split(/[\s>]/)[0])) depth++;
  }
  // put short text back on the same line as its tags: <span>Text</span>
  const joined = [];
  for (let i = 0; i < out.length; i++) {
    const a = out[i], b = out[i + 1], c = out[i + 2];
    if (b !== undefined && /^\s*<[^/!][^>]*[^/]>$/.test(a) && b.trim().startsWith('</')) {
      joined.push(a + b.trim()); i += 1; // empty element: <span></span>
    } else if (b !== undefined && c !== undefined && /^\s*<[^/!][^>]*[^/]>$/.test(a) && !b.trim().startsWith('<') && c.trim().startsWith('</')) {
      joined.push(a + b.trim() + c.trim()); i += 2;
    } else joined.push(a);
  }
  return joined.join('\n');
}

const FAQ = [
  { id: 'what', question: 'What is a Slink?', answer: 'A short word link, like slink.com/shop, that points anywhere you want.' },
  { id: 'free', question: 'How long does a free Slink last?', answer: '30 days. Then keep it for $99 a year.' },
  { id: 'premium', question: 'What makes a Slink premium?', answer: 'Words with 4 characters or fewer, like slink.com/cafe. They cost $999 a year.' },
];

// --- the component registry ----------------------------------------------------------------
// controls: { key, label, type: 'select' | 'bool' | 'text' | 'number', options?, default }
const REGISTRY = [
  {
    group: 'Actions',
    items: [
      {
        id: 'button',
        name: 'Button',
        note: 'Primary is sky blue and means “click me.” Labels use Poppins in all caps.',
        controls: [
          { key: 'children', label: 'Label', type: 'text', default: 'Claim your Slink' },
          { key: 'variant', label: 'Variant', type: 'select', options: ['primary', 'secondary', 'tertiary'], default: 'primary' },
          { key: 'size', label: 'Size', type: 'select', options: ['md', 'sm'], default: 'md' },
          { key: 'disabled', label: 'Disabled', type: 'bool', default: false },
          { key: 'loading', label: 'Loading', type: 'bool', default: false },
        ],
        render: (p) => (
          <Button variant={p.variant} size={p.size} disabled={p.disabled} loading={p.loading}>
            {p.children}
          </Button>
        ),
      },
      {
        id: 'goback',
        name: 'Go back starburst',
        note: 'A playful back button from the sign-up flow.',
        controls: [{ key: 'children', label: 'Label', type: 'text', default: 'Go back' }],
        render: (p) => <GoBackBurst>{p.children}</GoBackBurst>,
      },
    ],
  },
  {
    group: 'Inputs',
    items: [
      {
        id: 'textfield',
        name: 'Text field',
        note: 'Errors and hints are linked to the input for screen readers.',
        controls: [
          { key: 'label', label: 'Label', type: 'text', default: 'What word would you like?' },
          { key: 'placeholder', label: 'Placeholder', type: 'text', default: 'Enter your keyword' },
          { key: 'prefix', label: 'Prefix', type: 'text', default: 'slink.com/' },
          { key: 'hint', label: 'Hint', type: 'text', default: '' },
          { key: 'error', label: 'Error', type: 'text', default: '' },
          { key: 'type', label: 'Type', type: 'select', options: ['text', 'email', 'password'], default: 'text' },
          { key: 'size', label: 'Size', type: 'select', options: ['md', 'sm'], default: 'md' },
          { key: 'hideLabel', label: 'Hide label', type: 'bool', default: false },
        ],
        render: (p) => (
          <div className="pg-wrap" style={{ width: 'min(480px, 100%)' }}>
            <TextField
              id="pg-field"
              label={p.label}
              placeholder={p.placeholder}
              prefix={p.prefix || undefined}
              hint={p.hint || undefined}
              error={p.error || undefined}
              type={p.type}
              size={p.size}
              hideLabel={p.hideLabel}
            />
          </div>
        ),
      },
      {
        id: 'checkbox',
        name: 'Checkbox',
        note: 'A round check that matches the brand shapes.',
        controls: [
          { key: 'children', label: 'Label', type: 'text', default: 'Yes, I want the premium Slink' },
          { key: 'checked', label: 'Checked', type: 'bool', default: true },
        ],
        render: (p, set) => (
          <Checkbox id="pg-check" checked={p.checked} onChange={(e) => set('checked', e.target.checked)}>
            {p.children}
          </Checkbox>
        ),
      },
    ],
  },
  {
    group: 'Content',
    items: [
      {
        id: 'pill',
        name: 'Pill',
        note: 'Used for slink.com examples. A little tilt makes it feel hand placed.',
        controls: [
          { key: 'children', label: 'Text', type: 'text', default: 'slink.com/shop' },
          { key: 'color', label: 'Color', type: 'select', options: ['yellow', 'sky', 'white'], default: 'yellow' },
          { key: 'size', label: 'Size', type: 'select', options: ['lg', 'sm'], default: 'lg' },
          { key: 'tilt', label: 'Tilt (deg)', type: 'number', min: -15, max: 15, default: -4 },
        ],
        render: (p) => (
          <Pill color={p.color} size={p.size} tilt={Number(p.tilt)}>
            {p.children}
          </Pill>
        ),
      },
      {
        id: 'accordion',
        name: 'Accordion',
        note: 'The landing page FAQ. One answer open at a time.',
        controls: [{ key: 'defaultOpen', label: 'Open first', type: 'select', options: ['none', ...FAQ.map((f) => f.id)], default: 'what' }],
        render: (p) => (
          <div className="pg-wrap" style={{ width: 'min(560px, 100%)' }}>
            <Accordion key={p.defaultOpen} items={FAQ} defaultOpen={p.defaultOpen === 'none' ? null : p.defaultOpen} />
          </div>
        ),
      },
      {
        id: 'slantbox',
        name: 'Slant box',
        note: 'The tilted purple box behind each “How to Slink” step.',
        controls: [
          { key: 'children', label: 'Text', type: 'text', default: 'Turn a long URL into something like slink.com/shop' },
          { key: 'tilt', label: 'Tilt (deg)', type: 'number', min: -10, max: 10, default: -2 },
        ],
        render: (p) => (
          <div className="pg-wrap" style={{ width: 'min(460px, 100%)' }}>
            <SlantBox tilt={Number(p.tilt)}>
              <p>{p.children}</p>
            </SlantBox>
          </div>
        ),
      },
    ],
  },
  {
    group: 'Feedback',
    items: [
      {
        id: 'toast',
        name: 'Toast',
        note: 'A short confirmation that hides itself. Screen readers hear it politely.',
        controls: [{ key: 'message', label: 'Message', type: 'text', default: 'Link copied' }],
        render: (p, set, state) => (
          <div className="pg-stack">
            <Button size="sm" onClick={() => state.setToast(p.message)}>
              Show toast
            </Button>
            <Toast message={state.toast} onDone={() => state.setToast('')} />
          </div>
        ),
      },
      {
        id: 'dialog',
        name: 'Dialog',
        note: 'Built on the native dialog element: it traps focus and closes with Esc.',
        controls: [
          { key: 'title', label: 'Title', type: 'text', default: 'Hey, that’s a Premium Slink!' },
          { key: 'body', label: 'Body', type: 'text', default: 'Words with 4 characters or fewer cost $999 a year.' },
        ],
        render: (p, set, state) => (
          <>
            <Button onClick={() => state.setDlg(true)}>Open dialog</Button>
            <Dialog open={state.dlg} onClose={() => state.setDlg(false)} labelledBy="pg-dlg">
              <div className="pg-dialog">
                <h2 id="pg-dlg">{p.title}</h2>
                <p>{p.body}</p>
                <Button variant="tertiary" size="sm" onClick={() => state.setDlg(false)}>
                  Close
                </Button>
              </div>
            </Dialog>
          </>
        ),
      },
    ],
  },
  {
    group: 'Brand pieces',
    items: [
      {
        id: 'squiggle',
        name: 'Squiggle',
        note: 'The “slinky” wave under headings and between sections.',
        controls: [
          { key: 'color', label: 'Color', type: 'select', options: ['var(--color-purple-deep)', 'var(--color-purple)', 'var(--color-pink)', 'var(--color-sky)'], default: 'var(--color-purple)' },
          { key: 'width', label: 'Width (px)', type: 'number', min: 80, max: 520, default: 227 },
        ],
        render: (p) => <Squiggle color={p.color} width={Number(p.width)} />,
      },
      {
        id: 'numberstar',
        name: 'Number star',
        note: 'Numbers the steps in “How to Slink.”',
        controls: [
          { key: 'n', label: 'Number', type: 'number', min: 1, max: 9, default: 1 },
          { key: 'size', label: 'Size (px)', type: 'number', min: 32, max: 96, default: 53 },
        ],
        render: (p) => <NumberStar n={Number(p.n)} size={Number(p.size)} />,
      },
    ],
  },
];

const ALL = REGISTRY.flatMap((g) => g.items);
const defaultsOf = (c) => Object.fromEntries(c.controls.map((k) => [k.key, k.default]));

export default function Playground() {
  const [activeId, setActiveId] = useState(ALL[0].id);
  const [values, setValues] = useState(() => Object.fromEntries(ALL.map((c) => [c.id, defaultsOf(c)])));
  const [toast, setToast] = useState('');
  const [dlg, setDlg] = useState(false);
  const [copied, setCopied] = useState(false);

  const active = ALL.find((c) => c.id === activeId);
  const props = values[activeId];
  const set = (key, v) => setValues((all) => ({ ...all, [activeId]: { ...all[activeId], [key]: v } }));
  const [lang, setLang] = useState('html');
  const [html, setHtml] = useState('');
  const stageRef = useRef(null);
  // Read the live preview after every change, so the HTML always matches what you see.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const read = () => setHtml(prettyHtml(el.innerHTML));
    read();
    const mo = new MutationObserver(read);
    mo.observe(el, { subtree: true, childList: true, attributes: true, characterData: true });
    return () => mo.disconnect();
  }, [activeId]);
  const code = lang === 'html' ? html : cssFor(activeId);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard can be blocked in a frame; the code is still selectable */
    }
  };

  return (
    <div className="pg">
      <nav className="pg__nav" aria-label="Slink components">
        {REGISTRY.map((g) => (
          <div key={g.group} className="pg__group">
            <p className="pg__group-name">{g.group}</p>
            <ul>
              {g.items.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    className={`pg__item ${c.id === activeId ? 'is-active' : ''}`}
                    aria-current={c.id === activeId ? 'true' : undefined}
                    onClick={() => setActiveId(c.id)}
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <main className="pg__main">
        <header className="pg__head">
          <h1>{active.name}</h1>
          <p>{active.note}</p>
        </header>
        <div className="pg__stage" ref={stageRef}>
          {active.render(props, set, { toast, setToast, dlg, setDlg })}
        </div>
        <div className="pg__code">
          <div className="pg__code-bar">
            <div className="pg__tabs" role="tablist" aria-label="Code">
              {['html', 'css'].map((l) => (
                <button key={l} type="button" role="tab" aria-selected={lang === l} className={lang === l ? 'is-active' : ''} onClick={() => setLang(l)}>
                  {l.toUpperCase()}
                </button>
              ))}
            </div>
            <button type="button" onClick={copy}>
              {copied ? 'Copied' : 'Copy code'}
            </button>
          </div>
          <pre>
            <code>{code}</code>
          </pre>
        </div>
      </main>

      <aside className="pg__props" aria-label="Properties">
        <div className="pg__props-head">
          <p className="pg__group-name">Properties</p>
          <button type="button" className="pg__reset" onClick={() => setValues((all) => ({ ...all, [activeId]: defaultsOf(active) }))}>
            Reset
          </button>
        </div>
        {active.controls.map((k) => {
          const id = `pg-${activeId}-${k.key}`;
          const v = props[k.key];
          if (k.type === 'bool')
            return (
              <label key={k.key} className="pg__ctl pg__ctl--bool" htmlFor={id}>
                <input id={id} type="checkbox" checked={v} onChange={(e) => set(k.key, e.target.checked)} />
                <span>{k.label}</span>
              </label>
            );
          return (
            <div key={k.key} className="pg__ctl">
              <label htmlFor={id}>
                {k.label} <code>{k.key}</code>
              </label>
              {k.type === 'select' ? (
                <select id={id} value={v} onChange={(e) => set(k.key, e.target.value)}>
                  {k.options.map((o) => (
                    <option key={o} value={o}>
                      {o.replace(/^var\(--color-(.*)\)$/, '$1')}
                    </option>
                  ))}
                </select>
              ) : k.type === 'number' ? (
                <div className="pg__range">
                  <input id={id} type="range" min={k.min} max={k.max} value={v} onChange={(e) => set(k.key, Number(e.target.value))} />
                  <output htmlFor={id}>{v}</output>
                </div>
              ) : (
                <input id={id} type="text" value={v} onChange={(e) => set(k.key, e.target.value)} />
              )}
            </div>
          );
        })}
      </aside>
    </div>
  );
}
