// Figma page "buttons". Props: variant (primary|secondary|tertiary), size (sm|md|lg), icon (before|after|only),
// loading, disabled, state (hover|active|focus: forces a state for the docs), ...button props.
import Icon from './Icon.jsx';

export default function Button({ variant = 'primary', size = 'md', icon, loading, state, children, className = '', ...rest }) {
  const only = icon === 'only';
  return (
    <button
      type="button"
      className={`v-btn v-btn--${variant} v-btn--${size} ${only ? 'v-btn--icon' : ''} ${state ? `is-${state}` : ''} ${className}`}
      aria-busy={loading || undefined}
      aria-label={only ? children : undefined}
      {...rest}
      disabled={rest.disabled || loading}
    >
      {(icon === 'before' || only) && !loading && <Icon name="circle" />}
      {!only && children}
      {(icon === 'after' || loading) && (loading ? <span className="v-spin" aria-hidden="true" /> : <Icon name="circle" />)}
    </button>
  );
}
