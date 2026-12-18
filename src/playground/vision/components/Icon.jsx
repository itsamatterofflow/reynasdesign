// Fluent-style line icons, 1.3px strokes on a 16px box. Props: name, size.
const P = {
  circle: <circle cx="8" cy="8" r="4.5" />, // the placeholder icon used across the Figma library
  chevron: <path d="m4.5 6.5 3.5 3.5 3.5-3.5" />,
  check: <path d="m3.5 8.5 3 3 6-7" />,
  close: <path d="m4 4 8 8m0-8-8 8" />,
  warning: (
    <>
      <circle cx="8" cy="8" r="6.2" />
      <path d="M8 4.8v4" />
      <circle cx="8" cy="11.2" r=".5" fill="currentColor" />
    </>
  ),
  info: (
    <>
      <circle cx="8" cy="8" r="6.2" />
      <path d="M8 7.2v4" />
      <circle cx="8" cy="4.8" r=".5" fill="currentColor" />
    </>
  ),
  bulb: (
    <>
      <path d="M5.6 10.2a4 4 0 1 1 4.8 0v1.3H5.6Z" />
      <path d="M6.3 13.5h3.4" />
    </>
  ),
  calendar: (
    <>
      <rect x="2.5" y="3.5" width="11" height="10" rx="1" />
      <path d="M2.5 6.5h11M5.5 2v3M10.5 2v3" />
    </>
  ),
  menu: <path d="M3 4.5h10M3 8h10M3 11.5h10" />,
  list: <path d="M5.5 4.5h8M5.5 8h8M5.5 11.5h8M2.5 4.5h.5M2.5 8h.5M2.5 11.5h.5" />,
  filter: <path d="M2.5 4h11M4.5 8h7M6.5 12h3" />,
  group: (
    <>
      <rect x="2.5" y="3" width="11" height="4" rx="1" />
      <rect x="2.5" y="9" width="11" height="4" rx="1" />
    </>
  ),
  collapse: <path d="m4.5 3.5 3.5 3.5 3.5-3.5M4.5 8.5 8 12l3.5-3.5" />,
  sort: <path d="M5 2.5v11M2.5 11 5 13.5 7.5 11M11 13.5v-11M8.5 5 11 2.5 13.5 5" />,
  sortdir: <path d="M6 2.5v11M3.5 11 6 13.5 8.5 11M10 4h3.5M10 7h2.5M10 10h1.5" />,
  save: (
    <>
      <path d="M3 2.5h8l2.5 2.5v8.5H3Z" />
      <path d="M5.5 2.5v3h5v-3M5.5 13.5v-4h5v4" />
    </>
  ),
  reset: <path d="M3 8a5 5 0 1 0 1.5-3.5M3 2.5V5h2.5" />,
  bell: (
    <>
      <path d="M4 11V7.5a4 4 0 0 1 8 0V11l1 1.5H3Z" />
      <path d="M6.5 14h3" />
    </>
  ),
  search: (
    <>
      <circle cx="7" cy="7" r="4.5" />
      <path d="m10.5 10.5 3 3" />
    </>
  ),
};

export default function Icon({ name, size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {P[name]}
    </svg>
  );
}
