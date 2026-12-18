// Figma page "links": moves the user to another page in the app. Props: variant (primary|secondary|tertiary), href.
export default function Link({ variant = 'primary', href = '#', children }) {
  return (
    <a className={`v-link v-link--${variant}`} href={href} onClick={(e) => href === '#' && e.preventDefault()}>
      {children}
    </a>
  );
}
