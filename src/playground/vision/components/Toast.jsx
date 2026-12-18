// Figma page "toast messages": a system message at the top right of the page.
// Props: title, description, kind (none|warning|info|tip), onClose.
import Icon from './Icon.jsx';

const ICON = { warning: 'warning', info: 'info', tip: 'bulb' };

export default function Toast({ title, description, kind = 'none', onClose }) {
  return (
    <div className={`v-toast v-toast--${kind}`} role={kind === 'warning' ? 'alert' : 'status'}>
      {ICON[kind] && (
        <span className="v-toast__icon">
          <Icon name={ICON[kind]} size={20} />
        </span>
      )}
      <div className="v-toast__text">
        <p className="v-toast__title">{title}</p>
        {description && <p className="v-toast__desc">{description}</p>}
      </div>
      <button type="button" className="v-toast__close" aria-label="Dismiss" onClick={onClose}>
        <Icon name="close" />
      </button>
    </div>
  );
}
