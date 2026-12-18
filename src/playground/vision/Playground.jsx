// Storybook-style docs for Vision, Vitech's design system (shown in the Vision case study on desktop).
// Foundations are doc pages. Each component has a Canvas tab (live, with controls and code)
// and a Docs tab (every state side by side, usage rules and props). Text comes from the
// Vitech UI Library in Figma; the components are rebuilt here with its tokens.
import { useState } from 'react';
import Button from './components/Button.jsx';
import Input from './components/Input.jsx';
import Dropdown from './components/Dropdown.jsx';
import Toggle from './components/Toggle.jsx';
import Tooltip from './components/Tooltip.jsx';
import Toast from './components/Toast.jsx';
import Dialog from './components/Dialog.jsx';
import Link from './components/Link.jsx';
import './styles/tokens.css';
import './components/components.css';
import './Playground.css';

const ITEMS = ['Dropdown Item 1', 'Dropdown Item 2', 'Dropdown Item 3'];

// ---- foundations ---------------------------------------------------------------------------
const COLORS = [
  { group: 'Primary', note: 'Zuken blue. Key actions like buttons, links and highlights.', swatches: [
    ['primary', '--primary', '#0798e8'], ['primary container', '--primary-container', '#097ab8'], ['primary variant', '--primary-variant', '#daf2ff'], ['primary outline', '--primary-outline', '#81d2ff'], ['on primary', '--on-primary', '#f2faff'],
  ] },
  { group: 'Surfaces', note: 'Grays for structure: backgrounds, borders and text.', swatches: [
    ['surface', '--surface', '#ffffff'], ['surface variant', '--surface-variant', '#fafafb'], ['surface container', '--surface-container', '#e6f7ff'], ['surface dim', '--surface-dim', '#ebedee'], ['outline variant', '--outline-variant', '#d9d9d9'], ['on surface variant', '--on-surface-variant', '#70797e'], ['on surface', '--on-surface', '#2b2e30'],
  ] },
  { group: 'Feedback', note: 'Draws attention to errors, warnings and state.', swatches: [
    ['red 100 (error)', '--red100', '#d31145'], ['yellow 100 (warning)', '--yellow100', '#ffd800'], ['gray 100 (disabled text)', '--gray100', '#99a5ac'],
  ] },
];

const TYPE = [
  ['heading lg', '--heading-lg', '20px, 700'],
  ['heading md', '--heading-md', '18px, 700'],
  ['heading sm', '--heading-sm', '16px, 600'],
  ['label lg', '--label-lg', '16px, 500'],
  ['label md', '--label-md', '14px, 500'],
  ['label sm', '--label-sm', '12px, 500'],
  ['body lg', '--body-lg', '16px, 400'],
  ['body md', '--body-md', '14px, 400, the default'],
  ['body sm', '--body-sm', '12px, 400'],
];

const UNITS = [['none', 0], ['xxxxs', 4], ['xxxs', 6], ['xxs', 8], ['xs', 10], ['sm', 12], ['md', 16], ['lg', 20], ['xl', 24], ['xxl', 28], ['xxxl', 32], ['xxxxl', 36]];

function ColorDoc() {
  return (
    <>
      <p>
        Two layers of names. <b>Base tokens</b> are raw values named by how they look, like blue 100. <b>Semantic tokens</b> are
        named by job, like primary or surface. Components only use semantic tokens, so a theme can swap the values without
        touching a component.
      </p>
      <p>
        Every role comes in a set: the <b>base</b> (highest contrast background), a <b>variant</b> (alternate background), a{' '}
        <b>container</b> (hover), the <b>inverse</b>, and <b>on</b> (text and icons that sit on it).
      </p>
      {COLORS.map((g) => (
        <section key={g.group} className="doc__block">
          <h3>{g.group}</h3>
          <p className="doc__muted">{g.note}</p>
          <div className="doc__swatches">
            {g.swatches.map(([name, v, hex]) => (
              <figure key={v} className="doc__swatch">
                <span style={{ background: `var(${v})` }} />
                <figcaption>
                  <b>{name}</b>
                  <code>{hex}</code>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
      <section className="doc__block">
        <h3>Surface hierarchy</h3>
        <p className="doc__muted">Surfaces nest. Each layer steps one shade so panels read apart without heavy borders.</p>
        <div className="doc__nest" style={{ background: 'var(--surface)' }}>
          surface
          <div style={{ background: 'var(--surface-variant)' }}>
            surface variant
            <div style={{ background: 'var(--surface-container)' }}>
              surface container
              <div style={{ background: 'var(--surface-dim)' }}>surface dim</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function TypeDoc() {
  return (
    <>
      <p>
        One family, Instrument Sans. Names follow <code>[role] [size]</code>. Body md (14px) is the default, because our users read
        dense screens all day.
      </p>
      <table className="doc__table">
        <thead>
          <tr><th>Style</th><th>Size, weight</th><th>Sample</th></tr>
        </thead>
        <tbody>
          {TYPE.map(([name, v, spec]) => (
            <tr key={v}>
              <td><code>{name}</code></td>
              <td>{spec}</td>
              <td style={{ font: `var(${v})` }}>System Context</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function SpacingDoc() {
  return (
    <>
      <p>
        A 4px grid. The default unit is md, 16px or 1rem. Four steps above and below md give fine control and stay
        predictable. Use none when no space is needed.
      </p>
      <p>
        <b>Small spaces show a relationship.</b> Related elements sit closer together. <b>Large spaces show emphasis or
        separation.</b> Unrelated elements sit further apart.
      </p>
      <table className="doc__table">
        <thead>
          <tr><th>Token</th><th>px</th><th>rem</th><th /></tr>
        </thead>
        <tbody>
          {UNITS.map(([n, px]) => (
            <tr key={n}>
              <td><code>{n}</code></td>
              <td>{px}</td>
              <td>{px / 16}rem</td>
              <td><span className="doc__bar" style={{ width: px * 3 }} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

// ---- components ----------------------------------------------------------------------------
// controls: { key, label, type: 'select' | 'bool' | 'text', options?, default }
// states: [{ label, render }] shown side by side in Docs. usage: rules from the Figma pages.
const REGISTRY = [
  {
    group: 'Foundations',
    items: [
      { id: 'color', name: 'Color', note: 'Color shows brand, hierarchy, state and accessibility.', doc: ColorDoc },
      { id: 'type', name: 'Typography', note: 'One family, a small scale, built for dense screens.', doc: TypeDoc },
      { id: 'spacing', name: 'Spacing', note: 'A unit system on a 4px grid.', doc: SpacingDoc },
    ],
  },
  {
    group: 'Actions',
    items: [
      {
        id: 'button',
        name: 'Button',
        tag: 'Button',
        note: 'A button triggers an action or event, like submitting a response or committing a change.',
        controls: [
          { key: 'children', label: 'Label', type: 'text', default: 'Create Review' },
          { key: 'variant', label: 'Variant', type: 'select', options: ['primary', 'secondary', 'tertiary'], default: 'primary' },
          { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'], default: 'md' },
          { key: 'icon', label: 'Icon', type: 'select', options: ['none', 'before', 'after', 'only'], default: 'none' },
          { key: 'loading', label: 'Loading', type: 'bool', default: false },
          { key: 'disabled', label: 'Disabled', type: 'bool', default: false },
        ],
        render: (p) => <Button {...p} icon={p.icon === 'none' ? undefined : p.icon} />,
        states: ['primary', 'secondary', 'tertiary'].map((v) => ({
          row: v,
          cells: [
            ['Static', <Button variant={v}>Button Text</Button>],
            ['Hover', <Button variant={v} state="hover">Button Text</Button>],
            ['Clicked', <Button variant={v} state="active">Button Text</Button>],
            ['Focused', <Button variant={v} state="focus">Button Text</Button>],
            ['Disabled', <Button variant={v} disabled>Button Text</Button>],
          ],
        })),
        usage: [
          'Primary is the most important action on the page. Use one per view.',
          'Secondary is a supporting action, like Cancel or Save to Drafts.',
          'Tertiary is a low emphasis action that still needs a button shape.',
          'To go to another place, use a link, not a button.',
          'Labels are sentence case. All caps was considered and rejected because it is harder to read.',
          'Loading shows a spinner and blocks a second click. Disabled shows the not-allowed cursor.',
        ],
        decision: 'A ghost-only (borderless) secondary button was considered and rejected: it looks less clickable.',
      },
      {
        id: 'link',
        name: 'Link',
        tag: 'Link',
        note: 'A link moves you to another page in the app.',
        controls: [
          { key: 'children', label: 'Text', type: 'text', default: 'Back to Review Details' },
          { key: 'variant', label: 'Variant', type: 'select', options: ['primary', 'secondary', 'tertiary'], default: 'primary' },
        ],
        render: (p) => <Link {...p} />,
        states: [
          {
            row: 'variants',
            cells: [
              ['Primary', <Link>Primary link text</Link>],
              ['Secondary', <Link variant="secondary">Secondary link text</Link>],
              ['Tertiary', <Link variant="tertiary">Tertiary link text</Link>],
            ],
          },
        ],
        usage: ['All links use label md.', 'Primary links are the primary color. Subtle links use on surface variant.', 'Links underline on hover.'],
      },
    ],
  },
  {
    group: 'Inputs',
    items: [
      {
        id: 'input',
        name: 'Input',
        tag: 'Input',
        note: 'Inputs let people type text, add dates and more.',
        controls: [
          { key: 'label', label: 'Label', type: 'text', default: 'Task List Name' },
          { key: 'placeholder', label: 'Placeholder', type: 'text', default: 'Placeholder' },
          { key: 'size', label: 'Size', type: 'select', options: ['regular', 'compact'], default: 'regular' },
          { key: 'error', label: 'Error', type: 'text', default: '' },
          { key: 'leading', label: 'Leading icon', type: 'bool', default: false },
          { key: 'trailing', label: 'Trailing icon', type: 'bool', default: false },
          { key: 'multiline', label: 'Textarea', type: 'bool', default: false },
          { key: 'disabled', label: 'Disabled', type: 'bool', default: false },
        ],
        render: (p) => (
          <div className="pg-wrap" style={{ width: 'min(420px, 100%)' }}>
            <Input id="pg-input" {...p} error={p.error || undefined} />
          </div>
        ),
        states: [
          {
            row: 'basic input',
            cells: [
              ['Static', <Input id="s1" placeholder="Placeholder" />],
              ['Hover', <Input id="s2" defaultValue="Inputted Text" state="hover" />],
              ['Focused', <Input id="s3" defaultValue="Inputted Text" state="focus" />],
              ['Error', <Input id="s4" defaultValue="Inputted Text" error="Error state" />],
              ['Disabled', <Input id="s5" defaultValue="Inputted Text" disabled />],
            ],
          },
        ],
        usage: [
          'Regular is the default. Compact fits inside tables and toolbars.',
          'Always give a label. If the design hides it, it stays for screen readers.',
          'Hover shows a blue border so people know they can click to type.',
          'Focus adds a thicker ring for people who move with the keyboard.',
          'Errors show in red under the field and say how to fix it.',
        ],
      },
      {
        id: 'dropdown',
        name: 'Dropdown',
        tag: 'Dropdown',
        note: 'Dropdowns let people pick from a list. The menu has an optional heading.',
        controls: [
          { key: 'placeholder', label: 'Placeholder', type: 'text', default: 'Choose Item' },
          { key: 'heading', label: 'Heading', type: 'text', default: 'Heading' },
          { key: 'variant', label: 'Variant', type: 'select', options: ['default', 'primary'], default: 'default' },
          { key: 'size', label: 'Size', type: 'select', options: ['regular', 'compact'], default: 'regular' },
          { key: 'checks', label: 'Check boxes', type: 'bool', default: false },
          { key: 'disabled', label: 'Disabled', type: 'bool', default: false },
        ],
        render: (p, set, s) => (
          <div className="pg-tall">
            <Dropdown id="pg-dd" {...p} options={ITEMS} value={s.pick} onChange={s.setPick} />
          </div>
        ),
        states: [
          {
            row: 'basic dropdown',
            cells: [
              ['Static', <Dropdown options={ITEMS} />],
              ['Hover', <Dropdown options={ITEMS} state="hover" />],
              ['Disabled', <Dropdown options={ITEMS} disabled />],
            ],
          },
          {
            row: 'menu',
            cells: [
              ['Open', <div className="pg-tall pg-tall--sm"><Dropdown options={ITEMS} open /></div>],
              ['Selected', <div className="pg-tall pg-tall--sm"><Dropdown options={ITEMS} value={ITEMS[0]} variant="primary" open /></div>],
              ['Check boxes', <div className="pg-tall pg-tall--sm"><Dropdown options={ITEMS} value={ITEMS[1]} size="compact" checks open /></div>],
            ],
          },
        ],
        usage: [
          'Hover and open turn the field light blue so it reads as active.',
          'The selected item gets a check. Menu items highlight on hover.',
          'Click outside or press Esc to close.',
          'Primary is for a dropdown that is the main action, like a split create menu.',
        ],
      },
      {
        id: 'toggle',
        name: 'Toggle',
        tag: 'Toggle',
        note: 'Use text toggles to switch between views.',
        controls: [
          { key: 'options', label: 'Options (comma list)', type: 'text', default: 'Classic, Containment, Packages' },
          { key: 'disabled', label: 'Disabled', type: 'bool', default: false },
        ],
        render: (p, set, s) => {
          const opts = p.options.split(',').map((o) => o.trim()).filter(Boolean);
          return <Toggle options={opts} value={opts.includes(s.view) ? s.view : opts[0]} onChange={s.setView} disabled={p.disabled} />;
        },
        states: [
          {
            row: 'text toggle',
            cells: [
              ['Two options', <Toggle options={['Active', 'Inactive']} value="Active" />],
              ['Three options', <Toggle options={['View 1', 'View 2', 'View 3']} value="View 2" />],
              ['Disabled', <Toggle options={['View 1', 'View 2', 'View 3']} value="View 2" disabled />],
            ],
          },
        ],
        usage: ['One option is always on.', 'Use it for views of the same data, like Classic, Containment and Packages.', 'For actions, use buttons instead.'],
      },
    ],
  },
  {
    group: 'Feedback',
    items: [
      {
        id: 'tooltip',
        name: 'Tooltip',
        tag: 'Tooltip',
        note: 'A tooltip describes an element in simple terms when someone hovers or tabs to it.',
        controls: [
          { key: 'text', label: 'Text', type: 'text', default: 'Tooltip' },
          { key: 'placement', label: 'Placement', type: 'select', options: ['top', 'right', 'bottom', 'left'], default: 'top' },
          { key: 'children', label: 'Trigger', type: 'text', default: 'arbitrary trigger' },
        ],
        render: (p) => <Tooltip id="pg-tip" {...p} open />,
        states: [
          {
            row: 'placement',
            cells: ['top', 'right', 'bottom', 'left'].map((pl) => [pl, <div className="pg-pad"><Tooltip id={`t-${pl}`} text="Tooltip" placement={pl} open>trigger</Tooltip></div>]),
          },
        ],
        usage: [
          'Keep it to one short line. Multi-line is fine when it has to be.',
          'Show it where people can see it. If it would cover the trigger or leave the screen, flip it.',
          'It also shows on keyboard focus, not only hover.',
        ],
      },
      {
        id: 'toast',
        name: 'Toast',
        tag: 'Toast',
        note: 'A system message that appears at the top right of the page, for example when an error happens.',
        controls: [
          { key: 'title', label: 'Title', type: 'text', default: 'Something happened' },
          { key: 'description', label: 'Description', type: 'text', default: 'Description' },
          { key: 'kind', label: 'Kind', type: 'select', options: ['none', 'warning', 'info', 'tip'], default: 'none' },
        ],
        render: (p) => <Toast {...p} onClose={() => {}} />,
        states: [
          {
            row: 'kinds',
            cells: ['none', 'warning', 'info', 'tip'].map((k) => [k, <Toast kind={k} title="Something happened" description="Description" onClose={() => {}} />]),
          },
        ],
        usage: ['One line title, optional description.', 'Warnings use the alert role, so screen readers announce them right away.', 'Always give a way to dismiss it.'],
      },
      {
        id: 'dialog',
        name: 'Alert dialog',
        tag: 'Dialog',
        note: 'Asks people to confirm before something they can’t undo.',
        controls: [
          { key: 'title', label: 'Title', type: 'text', default: 'Are you sure you want to delete Task 123?' },
          { key: 'body', label: 'Body', type: 'text', default: 'This can’t be undone.' },
          { key: 'confirm', label: 'Confirm', type: 'text', default: 'Yes, I’m Sure' },
          { key: 'cancel', label: 'Cancel', type: 'text', default: 'Cancel' },
        ],
        render: (p, set, s) => (
          <div className="pg-stack">
            <Dialog {...p} inline />
            <Button variant="secondary" onClick={() => s.setDlg(true)}>Open as a modal</Button>
            <Dialog {...p} open={s.dlg} onClose={() => s.setDlg(false)} />
          </div>
        ),
        states: [{ row: 'example', cells: [['Default', <Dialog title="Are you sure?" body="Deleting this can’t be undone." inline />]] }],
        usage: ['Name the thing in the title, like the task and the list.', 'The primary button says what will happen. Cancel is secondary.', 'Esc and Cancel both close it.'],
      },
    ],
  },
];

const ALL = REGISTRY.flatMap((g) => g.items);
const defaultsOf = (c) => Object.fromEntries((c.controls || []).map((k) => [k.key, k.default]));

// JSX for the current props, leaving out defaults so it reads like real code.
function snippet(c, p) {
  const attrs = (c.controls || [])
    .filter((k) => k.key !== 'children' && p[k.key] !== k.default && p[k.key] !== '' && p[k.key] !== 'none')
    .map((k) => (p[k.key] === true ? k.key : `${k.key}="${p[k.key]}"`));
  const open = [c.tag, ...attrs].join(' ');
  return p.children ? `<${open}>${p.children}</${c.tag}>` : `<${open} />`;
}

export default function Playground() {
  const [activeId, setActiveId] = useState('button');
  const [tab, setTab] = useState('canvas');
  const [values, setValues] = useState(() => Object.fromEntries(ALL.map((c) => [c.id, defaultsOf(c)])));
  const [pick, setPick] = useState(undefined);
  const [view, setView] = useState('Classic');
  const [dlg, setDlg] = useState(false);

  const active = ALL.find((c) => c.id === activeId);
  const props = values[activeId];
  const set = (key, v) => setValues((all) => ({ ...all, [activeId]: { ...all[activeId], [key]: v } }));
  const Doc = active.doc;

  return (
    <div className={`pg ${Doc ? 'pg--doc' : ''}`}>
      <nav className="pg__nav" aria-label="Vision components">
        <p className="pg__brand">Vision</p>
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
          <p className="pg__crumb">{REGISTRY.find((g) => g.items.includes(active)).group}</p>
          <h1>{active.name}</h1>
          <p>{active.note}</p>
          {!Doc && (
            <div className="pg__tabs" role="tablist" aria-label="View">
              {['canvas', 'docs'].map((t) => (
                <button key={t} type="button" role="tab" aria-selected={tab === t} className={tab === t ? 'is-active' : ''} onClick={() => setTab(t)}>
                  {t === 'canvas' ? 'Canvas' : 'Docs'}
                </button>
              ))}
            </div>
          )}
        </header>

        {Doc ? (
          <div className="pg__doc doc">
            <Doc />
          </div>
        ) : tab === 'canvas' ? (
          <>
            <div className="pg__stage">{active.render(props, set, { pick, setPick, view, setView, dlg, setDlg })}</div>
            <pre className="pg__code">
              <code>{snippet(active, props)}</code>
            </pre>
          </>
        ) : (
          <div className="pg__doc doc">
            <h2>States</h2>
            {active.states.map((r) => (
              <div key={r.row} className="doc__states">
                <p className="pg__group-name">{r.row}</p>
                <div className="doc__row">
                  {r.cells.map(([label, el]) => (
                    <figure key={label} className="doc__cell">
                      <div>{el}</div>
                      <figcaption>{label}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            ))}
            <h2>Usage</h2>
            <ul className="doc__list">
              {active.usage.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
            {active.decision && (
              <p className="doc__decision">
                <b>Decision log.</b> {active.decision}
              </p>
            )}
            <h2>Props</h2>
            <table className="doc__table">
              <thead>
                <tr><th>Name</th><th>Options</th><th>Default</th></tr>
              </thead>
              <tbody>
                {active.controls.map((k) => (
                  <tr key={k.key}>
                    <td><code>{k.key}</code></td>
                    <td>{k.options ? k.options.join(', ') : k.type === 'bool' ? 'true, false' : 'text'}</td>
                    <td><code>{String(k.default) || '—'}</code></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {!Doc && tab === 'canvas' && (
        <aside className="pg__props" aria-label="Controls">
          <div className="pg__props-head">
            <p className="pg__group-name">Controls</p>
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
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                ) : (
                  <input id={id} type="text" value={v} onChange={(e) => set(k.key, e.target.value)} />
                )}
              </div>
            );
          })}
        </aside>
      )}
    </div>
  );
}
