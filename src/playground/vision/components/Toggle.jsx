// Figma page "toggles": a text toggle that switches between views. Props: label, options, value, onChange, disabled.
export default function Toggle({ label = 'View', options = [], value, onChange = () => {}, disabled }) {
  return (
    <div className="v-toggle" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={o === value}
          className={`v-toggle__opt ${o === value ? 'is-on' : ''}`}
          disabled={disabled}
          onClick={() => onChange(o)}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
