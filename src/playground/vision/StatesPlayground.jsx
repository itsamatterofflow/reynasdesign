// States playground for Vision (shown in the States and accessibility section of the Vision case study).
// Pick a component, then a state. The component shows large in the middle with a line on what changed
// and why. States are grouped by the four questions I asked of every component, and only the states a
// component really has are listed. "Compare all" shows every state side by side.
import { useState } from 'react';
import Button from './components/Button.jsx';
import Input from './components/Input.jsx';
import Dropdown from './components/Dropdown.jsx';
import Toggle from './components/Toggle.jsx';
import Toast from './components/Toast.jsx';
import Toolbar from './components/Toolbar.jsx';
import './styles/tokens.css';
import './components/components.css';
import './Playground.css';

const ITEMS = ['Dropdown Item 1', 'Dropdown Item 2', 'Dropdown Item 3'];
const LONG = 'Functional requirement for the satellite ground station telemetry downlink';
const VIEWS = ['Classic', 'Containment', 'Packages'];
const noop = () => {};

const QUESTIONS = {
  interact: 'Can people interact with it?',
  data: 'What if the data is missing or extreme?',
  validation: 'Can the input be wrong?',
  availability: 'Can it be unavailable?',
};

// Each state: { id, label, q (question), note, render }. The first state is live.
const COMPONENTS = [
  {
    id: 'button',
    name: 'Button',
    states: [
      { id: 'default', label: 'Default', q: 'interact', note: 'This one is live. Hover it, click it, or press Tab to reach it.', render: () => <Button>Create Review</Button> },
      { id: 'hover', label: 'Hover', q: 'interact', note: 'The blue darkens one step, so people know it can be clicked.', render: () => <Button state="hover">Create Review</Button> },
      { id: 'pressed', label: 'Pressed', q: 'interact', note: 'Darker again while held down, so the click feels like it landed.', render: () => <Button state="active">Create Review</Button> },
      { id: 'focused', label: 'Focused', q: 'interact', note: 'A ring with a white gap shows where keyboard users are. It never relies on color alone.', render: () => <Button state="focus">Create Review</Button> },
      { id: 'long', label: 'Long label', q: 'data', note: 'The button grows with its label and never cuts words off.', render: () => <Button>Create Review From Selected Entities</Button> },
      { id: 'loading', label: 'Loading', q: 'data', note: 'A spinner shows work is happening, and the button blocks a second click.', render: () => <Button loading>Create Review</Button> },
      { id: 'disabled', label: 'Disabled', q: 'availability', note: 'Gray, with the not-allowed cursor. It stays visible so people know the action exists.', render: () => <Button disabled>Create Review</Button> },
    ],
  },
  {
    id: 'input',
    name: 'Input',
    states: [
      { id: 'default', label: 'Default', q: 'interact', note: 'This one is live. Click in and type, or press Tab to reach it.', render: () => <Input id="st-live" label="Task List Name" placeholder="Placeholder" /> },
      { id: 'hover', label: 'Hover', q: 'interact', note: 'The border turns blue to say “you can type here.”', render: () => <Input id="st-h" label="Task List Name" defaultValue="Inputted Text" state="hover" /> },
      { id: 'focused', label: 'Focused', q: 'interact', note: 'A thicker blue ring, so keyboard users can see which field they are in.', render: () => <Input id="st-f" label="Task List Name" defaultValue="Inputted Text" state="focus" /> },
      { id: 'empty', label: 'Empty', q: 'data', note: 'Gray placeholder text hints at what goes here. The label stays, so the hint is never the only clue.', render: () => <Input id="st-e" label="Task List Name" placeholder="Placeholder" /> },
      { id: 'long', label: 'Long text', q: 'data', note: 'Long values scroll inside the field instead of breaking the layout.', render: () => <Input id="st-l" label="Task List Name" defaultValue={LONG} /> },
      { id: 'error', label: 'Error', q: 'validation', note: 'A red border plus a message that says how to fix it. Screen readers read the message with the field.', render: () => <Input id="st-err" label="Due Date" defaultValue="13/45/2025" trailing error="Use the format MM/DD/YYYY" /> },
      { id: 'disabled', label: 'Disabled', q: 'availability', note: 'Gray fill and gray text. People can see the value but can’t change it.', render: () => <Input id="st-d" label="Task List Name" defaultValue="Inputted Text" disabled /> },
      { id: 'readonly', label: 'Read-only', q: 'availability', note: 'No border, so it doesn’t look editable, but the text is still readable and can be copied.', render: () => <Input id="st-r" label="Task List Name" defaultValue="Inputted Text" readOnly /> },
    ],
  },
  {
    id: 'dropdown',
    name: 'Dropdown',
    states: [
      { id: 'default', label: 'Default', q: 'interact', note: 'This one is live. Open it, pick an item, then press Esc or click outside to close.', live: true },
      { id: 'hover', label: 'Hover', q: 'interact', note: 'The field turns light blue so it reads as active.', render: () => <Dropdown options={ITEMS} state="hover" /> },
      { id: 'open', label: 'Open', q: 'interact', note: 'The menu has an optional heading. Items highlight on hover, and the picked one gets a check.', render: () => <Dropdown options={ITEMS} value={ITEMS[0]} open /> },
      { id: 'empty', label: 'No items', q: 'data', note: 'An empty menu says so, instead of opening to nothing.', render: () => <Dropdown options={[]} open /> },
      { id: 'long', label: 'Long item', q: 'data', note: 'Long names end in “…” so the menu keeps its shape.', render: () => <Dropdown options={[LONG.slice(0, 40) + '…', ...ITEMS.slice(1)]} open /> },
      { id: 'disabled', label: 'Disabled', q: 'availability', note: 'Gray, and it won’t open.', render: () => <Dropdown options={ITEMS} disabled /> },
    ],
  },
  {
    id: 'toggle',
    name: 'Toggle',
    states: [
      { id: 'default', label: 'Default', q: 'interact', note: 'This one is live. Click a view, or use Tab and Space.', live: true },
      { id: 'disabled', label: 'Disabled', q: 'availability', note: 'All options go gray. The picked view stays marked so people know where they are.', render: () => <Toggle options={VIEWS} value="Classic" disabled /> },
    ],
  },
  {
    id: 'toast',
    name: 'Toast',
    states: [
      { id: 'default', label: 'Default', q: 'interact', note: 'A short message at the top right. The X closes it.', render: () => <Toast title="Review created" description="It’s in My Reviews." onClose={noop} /> },
      { id: 'short', label: 'Title only', q: 'data', note: 'The description is optional. Short news gets one line.', render: () => <Toast title="Something happened" onClose={noop} /> },
      { id: 'long', label: 'Long text', q: 'data', note: 'Long messages wrap. The close button stays at the top.', render: () => <Toast title="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt." description="Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum." onClose={noop} /> },
      { id: 'warning', label: 'Warning', q: 'validation', note: 'A warning icon, and screen readers announce it right away.', render: () => <Toast kind="warning" title="Unsaved changes" description="Save the task list before you leave." onClose={noop} /> },
      { id: 'info', label: 'Info', q: 'validation', note: 'A blue icon for news that needs no action.', render: () => <Toast kind="info" title="Task assigned" description="Maria Vargas was notified." onClose={noop} /> },
    ],
  },
  {
    id: 'toolbar',
    name: 'Toolbar',
    wide: true,
    states: [
      { id: 'start', label: 'Starting view', q: 'data', note: 'This one is live. Add a filter with +, change the grouping, then save or reset.', scene: { view: 'My Work Items', filters: 0, group: 'Group By', sort: 'Sort By', saved: false } },
      { id: 'edit', label: 'Editing filters', q: 'data', note: 'The view name turns to Custom, and Save As and Reset appear.', scene: { view: 'My Work Items', filters: 3, group: 'Review', sort: 'Created Date', saved: false } },
      { id: 'saved', label: 'Saved facet', q: 'data', note: 'The setup keeps its new name, so the extra buttons go away.', scene: { view: 'My Work Items', filters: 3, group: 'Review', sort: 'Created Date', saved: true } },
      { id: 'fav', label: 'Favorite items', q: 'availability', note: 'A fixed list, so Filters and Group By turn off. They stay visible, so the toolbar doesn’t jump around.', scene: { view: 'Favorite', filters: 0, group: 'Review', sort: 'Created Date', saved: false } },
      { id: 'mentioned', label: 'Mentioned items', q: 'availability', note: 'Same rule as Favorite: off, not hidden.', scene: { view: 'Mentioned', filters: 0, group: 'Review', sort: 'Created Date', saved: false } },
    ],
  },
];

// The toolbar is live in every state: a state just loads a starting setup.
function LiveToolbar({ scene, onChange }) {
  const patch = (p) => onChange({ ...scene, saved: false, ...p });
  return (
    <Toolbar
      {...scene}
      onView={(v) => (v === 'Custom' || v === 'Saved Facet Name' ? null : patch({ view: v, filters: 0, group: v === 'My Work Items' ? 'Group By' : 'Review', sort: v === 'My Work Items' ? 'Sort By' : 'Created Date' }))}
      onFilters={() => patch({ filters: Math.min(scene.filters + 1, 9) })}
      onGroup={(g) => patch({ group: g })}
      onSort={(s) => patch({ sort: s })}
      onSave={() => onChange({ ...scene, saved: true })}
      onReset={() => onChange(COMPONENTS.at(-1).states[0].scene)}
    />
  );
}

export default function StatesPlayground() {
  const [compId, setCompId] = useState('button');
  const [stateId, setStateId] = useState('default');
  const [compare, setCompare] = useState(false);
  const [pick, setPick] = useState(undefined);
  const [view, setView] = useState('Classic');
  const [scene, setScene] = useState(COMPONENTS.at(-1).states[0].scene);

  const comp = COMPONENTS.find((c) => c.id === compId);
  const state = comp.states.find((s) => s.id === stateId) ?? comp.states[0];

  const show = (s, big) => {
    if (s.scene) return big ? <LiveToolbar scene={scene} onChange={setScene} /> : <div inert><Toolbar {...s.scene} /></div>;
    if (s.live && comp.id === 'dropdown') return <Dropdown options={ITEMS} value={pick} onChange={setPick} />;
    if (s.live && comp.id === 'toggle') return <Toggle options={VIEWS} value={view} onChange={setView} />;
    const el = s.render();
    return big && s === comp.states[0] ? el : <div inert>{el}</div>;
  };

  const chooseComp = (id) => {
    const c = COMPONENTS.find((x) => x.id === id);
    setCompId(id);
    setStateId(c.states[0].id);
    if (c.states[0].scene) setScene(c.states[0].scene);
  };
  const chooseState = (s) => {
    setStateId(s.id);
    if (s.scene) setScene(s.scene);
  };
  const groups = Object.keys(QUESTIONS).filter((q) => comp.states.some((s) => s.q === q));

  return (
    <div className="st">
      <header className="st__top">
        <div className="st__chips" role="radiogroup" aria-label="Component">
          {COMPONENTS.map((c) => (
            <button key={c.id} type="button" role="radio" aria-checked={c.id === compId} onClick={() => chooseComp(c.id)}>
              {c.name}
            </button>
          ))}
        </div>
        <label className="st__compare">
          <input type="checkbox" checked={compare} onChange={(e) => setCompare(e.target.checked)} />
          Compare all states
        </label>
      </header>

      <div className="st__main">
        {compare ? (
          <div className="st__all">
            {comp.states.map((s) => (
              <figure key={s.id} className={`st__card ${comp.wide ? 'st__card--wide' : ''}`}>
                <div className="st__card-stage">{show(s, false)}</div>
                <figcaption>
                  <b>{s.label}</b>
                  {s.note.replace(/^This one is live\. /, '')}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <>
            <section className="st__stage" aria-live="polite">
              <p className="st__q">{QUESTIONS[state.q]}</p>
              <div className={`st__show ${comp.wide ? 'st__show--wide' : ''}`}>
                <div className="st__item">{show(state, true)}</div>
              </div>
              <p className="st__note">
                <b>{state.label}.</b> {state.note}
              </p>
            </section>

            <aside className="st__states" aria-label={`${comp.name} states`}>
              {groups.map((q) => (
                <div key={q} className="st__group">
                  <p className="st__group-q">{QUESTIONS[q]}</p>
                  <ul>
                    {comp.states
                      .filter((s) => s.q === q)
                      .map((s) => (
                        <li key={s.id}>
                          <button type="button" aria-pressed={s.id === state.id} onClick={() => chooseState(s)}>
                            {s.label}
                            {s === comp.states[0] && <span className="st__live">Live</span>}
                          </button>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </aside>
          </>
        )}
      </div>
    </div>
  );
}
