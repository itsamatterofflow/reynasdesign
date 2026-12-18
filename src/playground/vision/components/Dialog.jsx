// Figma page "alerts": a confirmation dialog. Built on the native dialog element, so it traps focus
// and closes with Esc. Props: title, body, confirm, cancel, open, onClose, inline (show without the scrim, for the docs).
import { useEffect, useRef } from 'react';
import Button from './Button.jsx';

export default function Dialog({ title, body, confirm = 'OK', cancel = 'Cancel', open, onClose = () => {}, inline }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d || inline) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open, inline]);

  const card = (
    <div className="v-dialog__card">
      <h2 className="v-dialog__title">{title}</h2>
      <p className="v-dialog__body">{body}</p>
      <div className="v-dialog__actions">
        <Button onClick={onClose}>{confirm}</Button>
        <Button variant="secondary" onClick={onClose}>
          {cancel}
        </Button>
      </div>
    </div>
  );
  if (inline) return <div className="v-dialog v-dialog--inline">{card}</div>;
  return (
    <dialog ref={ref} className="v-dialog" aria-label={title} onClose={onClose}>
      {card}
    </dialog>
  );
}
