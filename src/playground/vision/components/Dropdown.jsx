// Figma page "dropdowns": a select button and its menu. Props: id, placeholder, heading, options,
// value, onChange, size (regular|compact), variant (default|primary), checks (boxes on items), disabled,
// open (forces the menu open for the docs), state (hover).
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';

export default function Dropdown({
  id,
  placeholder = 'Choose Item',
  heading = 'Heading',
  options = [],
  value,
  onChange = () => {},
  size = 'regular',
  variant = 'default',
  checks,
  disabled,
  open: forced,
  state,
}) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const shown = forced || open;

  // close on a click outside or Esc
  useEffect(() => {
    if (!open) return;
    const out = (e) => !box.current?.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', out);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', out);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  return (
    <div className={`v-dd v-dd--${size} v-dd--${variant}`} ref={box}>
      <button
        type="button"
        id={id}
        className={`v-dd__btn ${state ? `is-${state}` : ''} ${shown ? 'is-open' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={shown}
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
      >
        <span className={value ? '' : 'v-dd__ph'}>{value || placeholder}</span>
        <Icon name="chevron" size={14} />
      </button>
      {shown && (
        <ul className="v-menu" role="listbox" aria-label={heading}>
          {heading && <li className="v-menu__heading" role="presentation">{heading}</li>}
          {options.length === 0 && <li className="v-menu__empty" role="presentation">No items yet</li>}
          {options.map((o) => (
            <li
              key={o}
              role="option"
              aria-selected={o === value}
              tabIndex={0}
              className="v-menu__item"
              onClick={() => {
                onChange(o);
                setOpen(false);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onChange(o);
                  setOpen(false);
                }
              }}
            >
              {checks && <span className={`v-menu__box ${o === value ? 'is-on' : ''}`} aria-hidden="true" />}
              <span>{o}</span>
              {!checks && o === value && <Icon name="check" size={14} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
