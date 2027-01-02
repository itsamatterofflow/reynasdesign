// Grab an element to remove it or leave Claude a comment on it. client.js turns this on and off.
export function setupGrab({ ui, status, textNodes, clean, send, say, setBusy }) {
  ui.querySelector('.bar').insertAdjacentHTML('beforeend', '<button type="button" class="undo" hidden>Undo remove</button><span class="lost"></span>');
  ui.querySelector('.bar').insertAdjacentHTML(
    'beforebegin',
    `<style>
      .bar { flex-wrap: wrap; }
      [hidden] { display: none !important; }
      .picked { outline-style: solid; background: rgb(37 99 235 / 0.08); }
      .pop { position: fixed; z-index: 100000; width: min(320px, calc(100vw - 32px)); padding: 12px; border: 1px solid #111; border-radius: 12px; background: #fff; color: #111; box-shadow: 0 8px 24px rgb(0 0 0 / 0.18); }
      .pop p { margin: 0 0 8px; font-size: 12px; color: #555; overflow-wrap: anywhere; }
      .pop .note { font-size: 14px; color: #111; white-space: pre-wrap; }
      .pop textarea { display: block; width: 100%; min-height: 72px; padding: 8px; border: 1px solid #767676; border-radius: 8px; background: #fff; color: #111; resize: vertical; }
      .pop textarea:focus-visible { outline: 3px solid #2563eb; outline-offset: 1px; }
      .pop div { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
      .pop button { padding: 6px 10px; }
      .pop .main { background: #111; color: #fff; }
      .pop .remove { color: #b91c1c; border-color: #b91c1c; }
      .pin { position: fixed; z-index: 99997; min-width: 28px; height: 28px; padding: 0 6px; border: 2px solid #fff; border-radius: 14px 14px 14px 2px; background: #1d4ed8; color: #fff; box-shadow: 0 2px 6px rgb(0 0 0 / 0.3); }
      .lost .pin { position: static; }
    </style>
    <div class="box picked" hidden></div>
    <div class="pins"></div>
    <div class="pop" role="dialog" aria-label="Grabbed element" hidden></div>`,
  );
  const [hover, picked, pop, pins, lost, undoButton] = ['.box:not(.picked)', '.picked', '.pop', '.pins', '.lost', '.undo'].map((s) => ui.querySelector(s));
  // Demos in frames would keep the clicks to themselves
  const frames = document.createElement('style');
  frames.textContent = 'iframe { pointer-events: none !important; }';

  let on = false;
  let grabbing = false;
  let element; // the grabbed one
  let smaller = []; // the way back down after Bigger
  let comments = [];

  function outline(el, target) {
    const r = target.getBoundingClientRect();
    Object.assign(el.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
  }
  function elementAt(target) {
    if (!(target instanceof Element) || target.closest('copy-editor, astro-dev-toolbar')) return;
    const svg = target.closest('svg');
    const el = svg ?? target;
    return el.matches('html, body, main') ? undefined : el;
  }
  const sameSize = (a, b) => {
    const [x, y] = [a.getBoundingClientRect(), b.getBoundingClientRect()];
    return !y.width || ['left', 'top', 'width', 'height'].every((k) => Math.abs(x[k] - y[k]) < 1);
  };
  function parentOf(el) {
    let up = el.parentElement;
    while (up && !up.matches('main, body') && sameSize(el, up)) up = up.parentElement;
    return up?.matches('main, body') ? undefined : up;
  }

  // Everything on the page that could be in a content file
  const mediaIn = (nodes) => nodes.flatMap((n) => ['src', 'data-src'].map((a) => n.getAttribute(a))).filter(Boolean);
  function describe(el) {
    const all = textNodes(document.body);
    const own = all.filter((n) => el.contains(n));
    const words = (nodes) => nodes.map((n) => clean(n.data));
    const media = [...document.querySelectorAll('img, iframe, video, source, [data-src]')].filter((n) => !n.closest('copy-editor, astro-dev-toolbar'));
    const isIn = (n) => el.contains(n);
    const first = all.findIndex((n) => isIn(n) || el.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING);
    const at = first < 0 ? all.length : first;
    return {
      page: location.pathname,
      link: el.closest('a')?.getAttribute('href'),
      top: !!el.closest('.page-top'),
      inside: { texts: words(own), media: mediaIn(media.filter(isIn)) },
      outside: { texts: words(all.filter((n) => !isIn(n))), media: mediaIn(media.filter((n) => !isIn(n))) },
      before: words(all.slice(Math.max(0, at - 3), at)),
      after: words(all.slice(at + own.length, at + own.length + 3)),
    };
  }
  function selectorOf(el) {
    const path = [];
    for (let n = el; n !== document.body; n = n.parentElement) path.unshift(`${n.localName}:nth-child(${[...n.parentElement.children].indexOf(n) + 1})`);
    return `body > ${path.join(' > ')}`;
  }
  const labelOf = (el) => `<${el.localName}${el.classList.length ? ` class="${[...el.classList].join(' ')}"` : ''}>`;
  const textOf = (el) => clean(el.textContent || el.getAttribute('alt') || el.querySelector('img')?.alt || '').slice(0, 160);

  function button(text, onclick, className = '') {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    b.className = className;
    b.onclick = onclick;
    return b;
  }
  function row(...buttons) {
    const div = document.createElement('div');
    div.append(...buttons);
    return div;
  }
  function line(text, className = '') {
    const p = document.createElement('p');
    p.textContent = text;
    p.className = className;
    return p;
  }

  function place() {
    if (element) {
      outline(picked, element);
      placePop(element);
    }
    for (const pin of pins.children) {
      const r = pin.target.getBoundingClientRect();
      pin.hidden = !r.width; // in a closed tab
      Object.assign(pin.style, { left: `${Math.min(Math.max(r.right - 14, 4), innerWidth - 36)}px`, top: `${r.top - 14}px` });
    }
  }
  function placePop(target) {
    const r = target.getBoundingClientRect();
    const { offsetWidth: w, offsetHeight: h } = pop;
    const below = r.bottom + 10;
    const top = below + h < innerHeight - 8 ? below : r.top - h - 10;
    pop.style.left = `${Math.min(Math.max(r.left, 8), innerWidth - w - 8)}px`;
    pop.style.top = `${Math.min(Math.max(top, 8), innerHeight - h - 8)}px`;
  }
  function close() {
    element = undefined;
    smaller = [];
    pop.hidden = picked.hidden = true;
  }

  function pick(el, draft = '') {
    element = el;
    hover.hidden = true;
    const note = document.createElement('textarea');
    note.placeholder = 'Comment for Claude';
    note.setAttribute('aria-label', 'Comment for Claude');
    note.value = draft;
    note.onkeydown = (k) => {
      if (k.key === 'Enter' && !k.shiftKey && !k.isComposing) {
        k.preventDefault();
        comment(note.value);
      }
    };
    const up = parentOf(el);
    const bigger = button('Bigger', () => {
      smaller.push(el);
      pick(up, note.value);
    });
    const back = button('Smaller', () => pick(smaller.pop(), note.value));
    bigger.disabled = !up;
    back.disabled = !smaller.length;
    pop.replaceChildren(
      line(`${labelOf(el)} ${textOf(el).slice(0, 60)}`),
      note,
      row(button('Comment', () => comment(note.value), 'main'), button('Remove', removeIt, 'remove'), bigger, back, button('Cancel', close)),
    );
    pop.hidden = picked.hidden = false;
    place();
    note.focus({ preventScroll: true });
  }

  async function run(work) {
    setBusy(1);
    try {
      await work();
    } catch {
      status.textContent = 'That didn’t work. Is npm run dev still running?';
    } finally {
      setBusy(-1);
    }
  }
  function setUndos(count) {
    sessionStorage.setItem('edit-undos', count);
    undoButton.hidden = !on || !Number(count);
  }

  const removeIt = () =>
    run(async () => {
      const el = element;
      const result = await send({ action: 'remove', ...describe(el) });
      if (!result.removed) return void (status.textContent = result.error ?? 'Cancelled. Nothing was removed.');
      el.remove();
      close();
      setUndos(result.undos);
      say(`Removed from ${result.removed}`);
      place();
    });
  undoButton.onclick = () =>
    run(async () => {
      const result = await send({ action: 'undo' });
      setUndos(result.undos);
      if (result.undone) say(`Put back in ${result.undone}`);
      else status.textContent = result.error;
    });
  const comment = (note) =>
    run(async () => {
      if (!note.trim()) return void (status.textContent = 'Write a comment first.');
      const { page, link, top, inside } = describe(element);
      const result = await send({ action: 'addComment', note: note.trim(), page, link, top, texts: inside.texts, element: labelOf(element), text: textOf(element), selector: selectorOf(element) });
      if (!result.comments) return void (status.textContent = result.error);
      close();
      show(result.comments);
      status.textContent = 'Comment saved. Tell Claude “do my comments” when you’re ready.';
    });

  // A numbered pin on each comment. If its element changed or is gone, the pin sits in the bar.
  function show(list) {
    comments = list;
    pins.replaceChildren();
    lost.replaceChildren();
    if (!on) return;
    comments.filter((c) => c.page === location.pathname).forEach((c, i) => {
      const target = document.querySelector(c.selector);
      const found = target && textOf(target) === c.text;
      const pin = button(i + 1, () => {
        close();
        pop.replaceChildren(
          line(c.note, 'note'),
          line(found ? c.text.slice(0, 60) : `This part of the page changed: ${c.text.slice(0, 60)}`),
          row(button('Delete', () => run(async () => {
            const result = await send({ action: 'deleteComment', id: c.id });
            close();
            show(result.comments);
          }), 'remove'), button('Close', close)),
        );
        pop.hidden = false;
        placePop(pin);
      }, 'pin');
      pin.setAttribute('aria-label', `Comment ${i + 1}: ${c.note}`);
      pin.target = target;
      (found ? pins : lost).append(pin);
    });
    place();
  }
  const load = () => send({ action: 'listComments' }).then((r) => show(r.comments ?? []), () => {});

  document.addEventListener('mousemove', (e) => {
    if (!grabbing || element) return;
    const el = elementAt(e.target);
    hover.hidden = !el;
    if (el) outline(hover, el);
  });
  document.addEventListener(
    'click',
    (e) => {
      if (!grabbing || !(e.target instanceof Element) || e.target.closest('copy-editor, astro-dev-toolbar')) return;
      // Option-click still uses links and tabs
      if (e.altKey) {
        const link = e.target.closest('a');
        if (link) {
          e.preventDefault();
          location.href = link.href;
        }
        return void setTimeout(place);
      }
      e.preventDefault();
      e.stopPropagation();
      const el = elementAt(e.target);
      close();
      if (el) pick(el);
    },
    true,
  );
  document.addEventListener('keydown', (e) => e.key === 'Escape' && !pop.hidden && close());
  document.addEventListener('scroll', place, true);
  addEventListener('resize', place);
  addEventListener('load', place);
  // Claude may have finished some while you were away
  addEventListener('focus', () => on && load());

  return {
    help: 'Click anything to remove it or comment on it. Option-click to use links and tabs.',
    set(isOn, isGrabbing) {
      const turnedOn = isOn && !on;
      on = isOn;
      grabbing = isGrabbing;
      close();
      if (grabbing) document.head.append(frames);
      else frames.remove();
      setUndos(sessionStorage.getItem('edit-undos') ?? 0);
      if (turnedOn) load();
      else show(comments);
    },
  };
}
