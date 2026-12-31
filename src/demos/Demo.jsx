// Loads a built demo and shows one part of it. The demo files are bundles that expect React on window.
import * as React from 'react';

const demos = {
  appfit: () => Promise.all([import('./appfit-demo.js'), import('./appfit-demo.css')]).then(() => window.AppFitDemo),
  'amber-site': () => Promise.all([import('./amber-site-demo.js'), import('./amber-site-demo.css')]).then(() => window.AmberSiteDemo),
  slink: () => Promise.all([import('./slink-demo.js'), import('./slink-demo.css')]).then(() => window.SlinkDemo),
};

export default function Demo({ name, part }) {
  const [Part, setPart] = React.useState(null);
  React.useEffect(() => {
    window.React = React;
    demos[name]().then((demo) => setPart(() => demo[part]));
  }, [name, part]);
  // The wrapper is always there, because Astro waits for it to scroll into view before it loads the demo.
  return <div className="built-demo">{Part && <Part />}</div>;
}
