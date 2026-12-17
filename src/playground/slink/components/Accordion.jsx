// Copied from the Slink prototype; the open/close animation (motion) is removed for the portfolio playground.
// Figma: accordion (3:435) — style=closed 0:1916, style=open 0:1912. Used in the landing FAQ.
// Props: items [{ id, question, answer }], defaultOpen (id). One item open at a time.
import { useState } from 'react';
import Icon from './Icon.jsx';
import './Accordion.css';

export default function Accordion({ items, defaultOpen = null }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="accordion">
      {items.map(({ id, question, answer }) => {
        const isOpen = open === id;
        return (
          <div key={id} className={`accordion__item ${isOpen ? 'is-open' : ''}`}>
            <h3>
              <button
                type="button"
                id={`${id}-q`}
                className="accordion__q"
                aria-expanded={isOpen}
                aria-controls={`${id}-a`}
                onClick={() => setOpen(isOpen ? null : id)}
              >
                <span>{question}</span>
                <Icon name="circle filled chevron lg" size={40} className="accordion__chev" />
              </button>
            </h3>
            {isOpen && (
                <div
                  id={`${id}-a`}
                  role="region"
                  aria-labelledby={`${id}-q`}
                  className="accordion__a"
                  >
                  <div className="accordion__body">{answer}</div>
                </div>
              )}
          </div>
        );
      })}
    </div>
  );
}
