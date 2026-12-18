// Figma page "inputs". Props: id, label, placeholder, size (regular|compact), multiline, leading, trailing,
// error (message), disabled, state (hover|focus: forces a state for the docs), ...input props.
import Icon from './Icon.jsx';

export default function Input({ id, label, size = 'regular', multiline, leading, trailing, error, state, ...rest }) {
  const Field = multiline ? 'textarea' : 'input';
  return (
    <div className={`v-field v-field--${size}`}>
      {label && (
        <label className="v-field__label" htmlFor={id}>
          {label}
        </label>
      )}
      <div className={`v-input ${multiline ? 'v-input--area' : ''} ${error ? 'is-error' : ''} ${state ? `is-${state}` : ''} ${rest.disabled ? 'is-disabled' : ''}`}>
        {leading && <Icon name="search" />}
        <Field id={id} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-err` : undefined} {...rest} />
        {trailing && <Icon name="calendar" />}
      </div>
      {error && (
        <p id={`${id}-err`} className="v-field__error">
          {error}
        </p>
      )}
    </div>
  );
}
