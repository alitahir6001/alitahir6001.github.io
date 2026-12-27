// Build step for Console Dossier.
//
// Each cd-*.jsx / tweaks-panel.jsx source is transpiled (JSX -> React.createElement)
// and minified into build/<name>.js. We deliberately DON'T bundle: the files share
// a global (window.*) namespace and each page loads them in a load-bearing order
// (tweaks-panel -> cd-theme -> pages -> cd-app last). Bundling would break that.
//
// Then prerender.mjs runs those files once per page to write index.html,
// <page>/index.html and sitemap.xml, all generated from _template.html and the ROUTES
// list in cd-app.jsx. Don't edit the generated files by hand.
//
//   npm run build     one-shot transpile + minify + prerender
//   npm run watch     rebuild on save while you edit content
//
// After editing any .jsx, run the build, then refresh the browser.

import { build, context } from 'esbuild';
import { prerender } from './prerender.mjs';

// Order here is cosmetic (each file is built independently); the load order that
// actually matters lives in _template.html.
const ENTRIES = [
  'tweaks-panel',
  'cd-theme',
  'cd-home',
  'cd-detail',
  'cd-projects',
  'cd-fieldnotes',
  'cd-trajectory',
  'cd-about',
  'cd-contact',
  'cd-app',
];

const common = {
  bundle: false,
  loader: { '.jsx': 'jsx' },
  minify: true,
  target: 'es2018',
  logLevel: 'info',
};

const configs = ENTRIES.map((name) => ({
  ...common,
  entryPoints: [`${name}.jsx`],
  outfile: `build/${name}.js`,
}));

const watch = process.argv.includes('--watch');

if (watch) {
  // Every source triggers its own rebuild; wait for them to settle, then prerender once.
  let timer;
  const pages = {
    name: 'prerender',
    setup(b) {
      b.onEnd((result) => {
        if (result.errors.length) return;
        clearTimeout(timer);
        timer = setTimeout(() => prerender().catch((e) => console.error('prerender failed:', e)), 100);
      });
    },
  };
  const ctxs = await Promise.all(configs.map((c) => context({ ...c, plugins: [pages] })));
  await Promise.all(ctxs.map((c) => c.watch()));
  console.log('watching cd-*.jsx — edit + save to rebuild (ctrl-c to stop)');
} else {
  await Promise.all(configs.map((c) => build(c)));
  console.log(`built ${ENTRIES.length} files -> build/`);
  const paths = await prerender();
  console.log(`wrote ${paths.length} pages + sitemap.xml: ${paths.join(' ')}`);
}
