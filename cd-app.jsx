// Console Dossier — app shell. Locked to OXBLOOD. Each page is its own URL, and
// ROUTES below is the one list of them: build.mjs reads it to write a real HTML file
// per page and the sitemap. A small Tweaks panel lets you dial the air: spacing
// rhythm, ambient lounge glow, and rule weight.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "space": "lounge",
  "glow": 55,
  "frame": "stamp"
}/*EDITMODE-END*/;

// The Tweaks panel is a design tool, not for public visitors. Show it only on a
// local preview (localhost / file://) or when explicitly enabled via
// localStorage.setItem('cdTweaks', '1'). Hidden on the live site.
const SHOW_TWEAKS = (() => {
  try {
    const h = location.hostname;
    if (h === 'localhost' || h === '127.0.0.1' || h === '') return true;
    return localStorage.getItem('cdTweaks') === '1';
  } catch (e) {
    return false;
  }
})();

// One entry per page. title + description go into that page's <head>, so keep every
// title unique and every description true to the page's own copy. oldHash: the page's
// name in old #/… links, where it differs from its path.
const ROUTES = [
  {
    path: '/', Page: Home,
    title: 'Ali Tahir — Console Dossier',
    description: 'Ali Tahir — software engineer building AI agents and the tools around them. Projects and career trajectory.',
  },
  {
    path: '/pocket-professor/', Page: Detail,
    title: 'Pocket Professor, an adaptive learning platform — Ali Tahir',
    description: 'How Pocket Professor works: an adaptive learning platform for career-changing autodidacts, live as an invite-only pilot. Agents, adaptation engine, specs, and build log.',
  },
  {
    path: '/projects/', Page: Projects,
    title: 'Projects — Ali Tahir',
    description: "Ali Tahir's projects: Pocket Professor, agent tooling for Claude Code, an audio remastering tool, a request visualizer, and a ZuneHD revival.",
  },
  ...(SHOW_FIELD_NOTES ? [
    ...FIELD_NOTES.filter((n) => n.status === 'live').map((n) => ({
      path: '/field-notes/' + n.slug + '/', Page: FieldNotes,
      title: n.title + ' — Ali Tahir',
      description: excerpt(n),
    })),
    {
      path: '/field-notes/', Page: FieldNotes,
      title: 'Field Notes — Ali Tahir',
      description: 'Engineering lessons, AI, and the occasional love letter to old software and hardware, by Ali Tahir.',
    },
  ] : []),
  {
    path: '/trajectory/', Page: Trajectory,
    title: 'Experience, skills and research — Ali Tahir',
    description: "Ali Tahir's career record: software engineering, enterprise authentication, and psychology research, plus skills, education, and certifications.",
  },
  {
    path: '/about/', Page: About,
    title: 'About — Ali Tahir',
    description: 'How Ali Tahir went from experimental psychology research to shipping production software, and the thinking behind Pocket Professor.',
  },
  {
    path: '/contact/', Page: Contact, oldHash: 'hire',
    title: 'Contact — Ali Tahir',
    description: 'How to reach Ali Tahir, a software engineer in Richmond, Virginia: email, GitHub, and LinkedIn.',
  },
];

// The site used hash routes (#/projects) until 2026-12. Links to them are out in the
// world, so send each one to its page. Same substring match as the old router; the
// order of ROUTES settles overlaps (a post before its list).
function legacyPath(hash) {
  const r = ROUTES.find((x) => x.path !== '/' && hash.indexOf(x.oldHash || x.path.slice(1, -1)) !== -1);
  return r ? r.path : null;
}

function currentRoute() {
  const path = location.pathname.replace(/index\.html$/, '').replace(/\/*$/, '/');
  return ROUTES.find((r) => r.path === path) || ROUTES[0];
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const { Page } = currentRoute();

  const style = { ...OXBLOOD.vars, '--glow': String(t.glow / 100) };

  return (
    <React.Fragment>
      <GlobalStyle />
      <div className="cd" data-frame={t.frame} data-space={t.space} style={style}>
        <Page theme={OXBLOOD} />
      </div>

      {SHOW_TWEAKS && (
        <TweaksPanel title="Tweaks">
          <TweakSection label="Room" />
          <TweakRadio
            label="Spacing"
            value={t.space}
            options={['relaxed', 'open', 'lounge']}
            onChange={(v) => setTweak('space', v)}
          />
          <TweakSlider
            label="Ambient glow"
            value={t.glow}
            min={0}
            max={100}
            unit="%"
            onChange={(v) => setTweak('glow', v)}
          />
          <TweakSection label="Framing" />
          <TweakRadio
            label="Rules"
            value={t.frame}
            options={['stamp', 'hairline']}
            onChange={(v) => setTweak('frame', v)}
          />
        </TweaksPanel>
      )}
    </React.Fragment>
  );
}

// build.mjs also runs this file, without a document, to prerender <App />.
if (typeof document !== 'undefined') {
  const followLegacyHash = () => {
    const to = location.hash ? legacyPath(location.hash) : null;
    if (!to) return false;
    location.replace(to);
    return true;
  };
  window.addEventListener('hashchange', followLegacyHash);
  // createRoot, not hydrateRoot: the prerendered HTML is for crawlers and no-JS
  // visitors, and the live clock could never match it.
  if (!followLegacyHash()) ReactDOM.createRoot(document.getElementById('root')).render(<App />);
}
