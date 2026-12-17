// Interactive playground for the Amber Ask bar (shown in the Amber design system case study on desktop).
// A short manuscript with the real components from the amber-prototype repo: the ¶ paragraph menu,
// the Ask bar for questions and commands, and Write with Voice. The AI is faked with canned answers.
import { useEffect, useRef, useState } from 'react';
import AskBar from './components/AskBar.jsx';
import Button from './components/Button.jsx';
import Icon from './components/Icon.jsx';
import Menu from './components/Menu.jsx';
import RecordingBar from './components/RecordingBar.jsx';
import { DICTATION } from './utils/ai.js';
import './styles/tokens.css';
import './components/components.css';
import './Playground.css';

// Sample story text written for the prototype.
const START = [
  'Five more hours to go. Why did I agree to drive to Alabama instead of fly? I look over at Kat in the passenger seat, one hand on her belly, and I remember. She didn’t want to fly, and none of us would let her drive alone.',
  'Sarah had claimed the whole back row. She lay across both seats with her shoes off and a bag of pretzels balanced on her chest. “Are we there yet?” she asked, grinning, clearly pleased with herself.',
  'This was the fourth wedding in less than a year. When you hit twenty-five, you hit wedding season. Everyone is getting married, and let me tell you, it gets expensive.',
];

const TRIES = [
  { id: 'ask', icon: 'search', title: 'Ask a question', text: 'Find places to eat on the drive.', ask: { mode: 'question', initial: 'Where should they stop for food?' } },
  { id: 'replace', icon: 'lines', title: 'Replace a name', text: 'Change Kat to Kate everywhere, then undo.', ask: { mode: 'command', initial: 'Replace Kat with Kate' } },
  { id: 'next', icon: 'sparkle', title: 'Write what comes next', text: 'Amber drafts a paragraph you can insert.', ask: { mode: 'command', target: 2, initial: 'Write what comes next' } },
  { id: 'short', icon: 'pencil', title: 'Tighten a paragraph', text: 'Cut the first paragraph in half.', ask: { mode: 'command', target: 0, initial: 'Make this shorter' } },
  { id: 'voice', icon: 'mic', title: 'Write with Voice', text: 'Dictate a line after the second paragraph.', voice: 1 },
  { id: 'error', icon: 'clear', title: 'See the error state', text: 'What happens when the AI can’t be reached.', ask: { mode: 'question', initial: 'fail' } },
];

const brief = (t) => (t.length > 60 ? t.slice(0, 60).trim() + '…' : t);

export default function Playground() {
  const [paras, setParas] = useState(START);
  const [ask, setAsk] = useState(null); // { mode, target, attached, initial, key }
  const [voice, setVoice] = useState(null); // { target, text }
  const [menu, setMenu] = useState(null); // { i, x, y }
  const [dark, setDark] = useState(false);
  const [live, setLive] = useState('');
  const undo = useRef(null);
  const page = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);

  // Cmd K or Ctrl K opens the Ask bar anywhere
  useEffect(() => {
    const key = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        open({ mode: 'question' });
      }
    };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, []);

  // Fake dictation: words appear one by one
  useEffect(() => {
    if (!voice) return;
    const words = DICTATION.split(' ');
    let n = 0;
    const t = setInterval(() => {
      if (n >= words.length) return clearInterval(t);
      n += 1;
      setVoice((v) => v && { ...v, text: words.slice(0, n).join(' ') });
    }, 180);
    return () => clearInterval(t);
  }, [voice?.target]);

  const open = (a) => {
    setVoice(null);
    setMenu(null);
    setAsk({ ...a, key: Date.now(), attached: a.attached ?? (a.target != null && a.mode === 'command' ? brief(paras[a.target]) : undefined) });
  };

  const apply = (r) => {
    if (r.kind === 'replace' && r.count) {
      undo.current = paras;
      setParas(r.paras);
    } else if (r.kind === 'undo' && undo.current) {
      setParas(undo.current);
      undo.current = null;
      setLive('Undone');
    } else if (r.kind === 'rewrite') {
      setParas((p) => p.map((t, i) => (i === r.index ? r.text : t)));
    }
  };
  const insertAfter = (i, text) => {
    setParas((p) => {
      const next = [...p];
      next.splice((i ?? p.length - 1) + 1, 0, text);
      return next;
    });
    setLive('Inserted into the manuscript');
  };

  const paraMenu = (i, btn) => {
    const r = btn.getBoundingClientRect();
    const host = page.current.getBoundingClientRect();
    setMenu({ i, x: r.left - host.left, y: r.bottom - host.top + page.current.scrollTop + 4 });
  };

  const tryIt = (t) => {
    if (t.voice != null) {
      setAsk(null);
      setMenu(null);
      setVoice({ target: t.voice, text: '' });
      setLive('Listening');
    } else open(t.ask);
  };

  return (
    <div className="pg">
      <header className="pg__bar">
        <b>Chapter 1</b>
        <span className="pg__hint">
          Hover a paragraph for <Icon name="para" size={12} />, or press <kbd>{'⌘'}K</kbd>
        </span>
        <span className="pg__spacer" />
        <Button icon="moon" variant={dark ? 'selected' : 'default'} aria-pressed={dark} onClick={() => setDark((d) => !d)}>
          Dark
        </Button>
        <Button
          icon="back"
          onClick={() => {
            setParas(START);
            setAsk(null);
            setVoice(null);
            undo.current = null;
            setLive('Text reset');
          }}
        >
          Reset text
        </Button>
      </header>

      <div className="pg__body">
        <main className="pg__page" ref={page}>
          <div className="pg__float">
            {voice && (
              <RecordingBar
                live={live}
                onStop={() => {
                  if (voice.text) insertAfter(voice.target, voice.text);
                  setVoice(null);
                }}
                onCancel={() => {
                  setVoice(null);
                  setLive('Recording canceled');
                }}
              />
            )}
            {ask && !voice && (
              <AskBar
                key={ask.key}
                mode={ask.mode}
                attached={ask.attached}
                initial={ask.initial}
                paras={paras}
                target={ask.target}
                onApply={apply}
                onInsert={(t) => insertAfter(ask.target, t)}
                onClose={() => setAsk(null)}
              />
            )}
          </div>

          <article className="pg__doc" aria-label="Chapter 1 text">
            {paras.map((p, i) => (
              <div key={i} className={`pg__para ${ask?.target === i || voice?.target === i ? 'pg__para--active' : ''}`}>
                <button
                  type="button"
                  className="pg__handle"
                  aria-label={`Amber options for paragraph ${i + 1}`}
                  aria-haspopup="menu"
                  aria-expanded={menu?.i === i}
                  onClick={(e) => paraMenu(i, e.currentTarget)}
                >
                  <Icon name="para" size={13} />
                </button>
                <p className="pg__text">{p}</p>
                {voice?.target === i && voice.text && (
                  <p className="pg__interim" aria-hidden="true">
                    {voice.text}
                  </p>
                )}
              </div>
            ))}
          </article>

          {menu && (
            <Menu
              label="Amber options"
              style={{ left: menu.x, top: menu.y }}
              onClose={() => setMenu(null)}
              items={[
                { label: 'Ask a Question', icon: 'search', onSelect: () => open({ mode: 'question', target: menu.i }) },
                { label: 'Edit and Author', icon: 'lines', onSelect: () => open({ mode: 'command', target: menu.i }) },
                {
                  label: 'Write with Voice',
                  icon: 'mic',
                  onSelect: () => {
                    setAsk(null);
                    setVoice({ target: menu.i, text: '' });
                    setLive('Listening');
                  },
                },
              ]}
            />
          )}
        </main>

        <aside className="pg__try" aria-label="Things to try">
          <h2>Try these</h2>
          <ul>
            {TRIES.map((t) => (
              <li key={t.id}>
                <button type="button" onClick={() => tryIt(t)}>
                  <Icon name={t.icon} size={14} />
                  <span>
                    <b>{t.title}</b>
                    {t.text}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="pg__note">The AI is faked with set answers, so it works offline. Every control is the real component.</p>
        </aside>
      </div>
      <span className="sr-only" aria-live="polite">
        {live}
      </span>
    </div>
  );
}
