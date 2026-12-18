// Figma page "tool tips". Shows on hover and on keyboard focus. Props: id, text, placement (top|right|bottom|left),
// open (forces it open for the docs), children (the trigger).
export default function Tooltip({ id, text, placement = 'top', open, children }) {
  return (
    <span className={`v-tip v-tip--${placement} ${open ? 'is-open' : ''}`}>
      <span className="v-tip__trigger" tabIndex={0} aria-describedby={id}>
        {children}
      </span>
      <span className="v-tip__bubble" role="tooltip" id={id}>
        {text}
      </span>
    </span>
  );
}
