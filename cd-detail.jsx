// Console Dossier — project detail page (CH-01 · Pocket Professor).
// The "open project file" destination. Reads as an expanded mission file:
// full telemetry, a sample session, how-it-works steps, build log, spec params,
// and a live-pilot shot. Inherits whichever red the homepage switcher selected.

function DetailTelemetry() {
  const cells = [
    { k: 'Mission Status', v: '● PILOT', a: true, sub: 'live since 2026.11' },
    { k: 'Stage', v: 'v2 · DEPLOYED', a: true, sub: '1 of 5 engine rules live' },
    { k: 'Frontend', v: 'REACT · VITE', sub: 'tailwind' },
    { k: 'Backend', v: 'FASTIFY · TS', sub: 'node' },
    { k: 'Store', v: 'POSTGRES', sub: 'audit log' },
  ];
  return (
    <div className="cd-tele rev" data-reveal>
      {cells.map((c, i) => (
        <div className="cell" key={i}>
          <div className="k">{c.k}</div>
          <div className={'v' + (c.a ? ' a' : '')}>{c.v}</div>
          <div className="sub">{c.sub}</div>
        </div>
      ))}
    </div>
  );
}

// Captured from pock_prof_playground run locally with its own dev seed (`comeback`) and no AI keys.
const SAMPLE_SHOTS = [
  {
    fig: 'FIG.01', step: 'Open', src: '/images/pp-sample-1-dashboard.png',
    cap: 'Day 4 of 14, and a shorter session is waiting',
    alt: 'Sprint dashboard for the IT Support Specialist track, day 4 of 14 with 3 done. A note says: you have been away for a few days, no worries, let us pick up with a shorter one, about 15 minutes. Below it, a Start day 4 button and the three finished sessions.',
  },
  {
    fig: 'FIG.02', step: 'Pick', src: '/images/pp-sample-2-session.png',
    cap: 'Three sizes of task; one is the whole session',
    alt: 'Day 4 session: complete one interview-critical troubleshooting micro-proof in 15 minutes. Three options: diagnose a basic network issue and submit your fix notes (chosen), an easier command-line checklist, or a catch-up review. Below, two next steps, a feedback prompt, and a Mark day 4 done button.',
  },
  {
    fig: 'FIG.03', step: 'Finish', src: '/images/pp-sample-3-done.png',
    cap: 'Marked done and added to the record',
    alt: 'Dashboard after the session: day 4 is done, with a note to come back tomorrow, an optional link to keep going with day 5, and the finished task added to the list of what you have done.',
  },
];

function Detail({ theme }) {
  useReveal('detail-' + theme.id);
  return (
    <div className="cd-wrap">
      <StatusBar station="PROJECT FILE" cur="projects" />

      <div className="cd-back" data-reveal>
        <a href="#/"><span className="a">←</span> INDEX</a> &nbsp;/&nbsp; CH-01 · POCKET PROFESSOR
      </div>

      {/* Header — airy */}
      <section className="cd-operator" style={{ paddingBottom: 40 }}>
        <div className="k" data-reveal>— Channel CH-01 · Learning platform · Pilot</div>
        <h1 className="id" data-reveal>POCKET PROFESSOR<span className="a">.</span></h1>
        <p className="stmt" data-reveal>
          An adaptive learning platform for motivated autodidacts who want to change careers — a
          problem informed by 15 years of my own service-industry work. V2 is a full rebuild,
          now <strong>live as an invite-only pilot</strong>, with me as the first user. One of its five adaptation rules is wired in so
          far: a shorter session when you come back after missed days.
        </p>
      </section>

      <article className="cd-console" data-reveal>
        <div className="pad">
          <div className="chid">STATUS <span className="a">·</span> CURRENT <span className="a">·</span> PILOT</div>
        </div>
        <DetailTelemetry />
        <div className="cd-cta">
          <a className="primary" href="https://learn.pakfro.dev" target="_blank" rel="noopener noreferrer"><span>▶  Live pilot · invite only</span><span className="ar">→</span></a>
          <a href="https://github.com/alitahir6001" target="_blank" rel="noopener noreferrer"><span>▶  GitHub · alitahir6001</span><span className="ar">→</span></a>
        </div>
      </article>

      {/* Sample session: real app screens from a local run, so nobody needs an invite to judge it */}
      <div className="cd-band cd-spec-title" data-reveal>
        <span className="a">§ 01</span><span className="ln"></span><span className="end">sample session · no invite needed</span>
      </div>
      <div className="cd-prose" data-reveal>
        <p>
          One day in the app, start to finish. The learner did three sessions, missed two days, and
          is back for day 4, so the engine cuts the usual 20 minutes to 15.
        </p>
      </div>
      <div className="cd-shots" data-reveal>
        {SAMPLE_SHOTS.map((s) => (
          <figure className="cd-figure" key={s.fig}>
            <div className="frame" data-tag={s.fig}><img src={s.src} alt={s.alt} /></div>
            <div className="cap"><span className="a">{s.step}</span> &nbsp; {s.cap}</div>
          </figure>
        ))}
      </div>
      <div className="cd-prose" data-reveal>
        <p>
          <strong>What's real here:</strong> these are screenshots of a local copy of the app, taken
          2026.12.24 with a made-up test learner. The missed days, the comeback note, and
          the shorter session come from the app's own code. The lesson text is the built-in example
          the app serves when no AI model is available. In the pilot, the professor agent writes it.
        </p>
      </div>

      {/* Product shot */}
      <figure className="cd-figure phone" data-reveal>
        <div className="frame" data-tag="FIG.04 · LIVE PILOT">
          <img src="/images/pp-pilot-dashboard.jpg" alt="Pocket Professor pilot dashboard on a phone: day 2 of a 14-day sprint, with a note that today is a shorter session of about 25 minutes after a few days away" />
        </div>
        <div className="cap"><span className="a">FIG.04</span> &nbsp; Live pilot, 2026.11.18: a comeback day, shortened by the engine's missed-session rule</div>
      </figure>

      {/* Overview prose */}
      <div className="cd-band cd-spec-title" data-reveal>
        <span className="a">§ 02</span><span className="ln"></span><span className="end">overview</span>
      </div>
      <div className="cd-prose" data-reveal>
        <p>
          Most learning plans are a static wall of links. What runs today: you sign in with an
          emailed code, an onboarding agent profiles your schedule, energy, and skills and suggests
          a career track, and a 14-day sprint unlocks <strong>one session per day</strong>, each
          generated by a professor agent. Once the day's session is done, you can keep going.
        </p>
        <p>
          Each learner has a <strong>student file</strong>: a running log of sessions, misses, and
          reminders. The professor reads it before writing a lesson, so a session can pick up
          something from days ago without being told.
        </p>
        <p>
          Each of the three agents (onboarding, professor, career coach) is a prompt plus a
          <strong> strict output contract</strong>. Every response is schema-validated and
          content-filtered before a learner sees it. A response that fails falls through to the next
          model provider, and only if all three fail does the app serve a static example.
        </p>
        <p>
          The <span className="a">deterministic adaptation engine</span> is built: five rules
          written as a pure function, so the same inputs always produce the same decision, with unit
          tests and an audit trail. The live app uses one rule so far: come back after two or more
          missed days in a row, and the engine makes that session a quarter shorter. The other four
          rules and the career coach agent are built but not wired in.
        </p>
      </div>

      {/* How it works */}
      <div className="cd-band cd-spec-title" data-reveal>
        <span className="a">§ 03</span><span className="ln"></span><span className="end">sequence of operations</span>
      </div>
      <div className="cd-steps">
        <div className="step" data-reveal>
          <div className="n">01</div>
          <div>
            <h4>Onboard · live</h4>
            <p>The onboarding agent profiles where you're starting, where you want to go, and your real constraints: time, schedule, energy, and the life you're learning around. It suggests a career track to aim at.</p>
          </div>
        </div>
        <div className="step" data-reveal>
          <div className="n">02</div>
          <div>
            <h4>Practice · live</h4>
            <p>A 14-day sprint unlocks one session per day, each generated by the professor agent. Miss a day and you resume at the next session, with no backlog.</p>
          </div>
        </div>
        <div className="step" data-reveal>
          <div className="n">03</div>
          <div>
            <h4>Remember · live</h4>
            <p>Every session, miss, and reminder goes into your student file, and the professor reads it before each lesson. A daily email reminder arrives at the time you pick, at most once a day, and is skipped if you've already done the day's session.</p>
          </div>
        </div>
        <div className="step" data-reveal>
          <div className="n">04</div>
          <div>
            <h4>Adapt · 1 of 5 rules live</h4>
            <p>The engine checks your recent sessions against five rules in priority order: topic resistance escalates to the career coach, pivot interest calls for a plan recalculation, two misses in a week cut workload 25%, three late-night sessions in a week suggest a schedule shift, and five completions in a row raise difficulty. Every rule that fires applies, except that plan recalculations are capped at one per week; anything over the cap is deferred, not dropped. In the live app only the missed-session rule runs: after two or more missed days in a row, your next session is a quarter shorter, with a note that there's nothing to catch up on.</p>
          </div>
        </div>
        <div className="step" data-reveal>
          <div className="n">05</div>
          <div>
            <h4>Record · built, not wired</h4>
            <p>Each evaluation is written to an audit table with the events it used, the rules it applied, and the plan state before and after. A plan recalculation fails closed: if its audit record can't be saved, the change doesn't commit.</p>
          </div>
        </div>
      </div>

      {/* Spec params */}
      <div className="cd-band cd-spec-title" data-reveal>
        <span className="a">§ 04</span><span className="ln"></span><span className="end">specifications</span>
      </div>
      <div className="cd-params" data-reveal>
        <div className="row"><span className="k">Frontend</span><span className="v">React · Vite · Tailwind</span></div>
        <div className="row"><span className="k">Backend</span><span className="v">Node · Fastify · TypeScript</span></div>
        <div className="row"><span className="k">Model layer</span><span className="v a">OpenAI → Gemini → Anthropic</span></div>
        <div className="row"><span className="k">Store</span><span className="v">PostgreSQL <span className="a">· audit log</span></span></div>
        <div className="row"><span className="k">Tests</span><span className="v">node:test · smoke scripts</span></div>
        <div className="row"><span className="k">Prod guards</span><span className="v">Locked CORS · token-gated engine · server-side admin · invite-only login</span></div>
        <div className="row"><span className="k">Host</span><span className="v">Railway <span className="a">· live 2026.11 · manual deploys</span></span></div>
        <div className="row"><span className="k">Crew</span><span className="v">Solo, with AI coding agents: I direct and review</span></div>
      </div>

      {/* Build log */}
      <div className="cd-band cd-spec-title" data-reveal>
        <span className="a">§ 05</span><span className="ln"></span><span className="end">build log · v1 → v2</span>
      </div>
      <div className="cd-log">
        <div className="entry" data-reveal>
          <div className="date">2026.11<span className="rev">v2 · pilot</span></div>
          <p><strong>Deployed as an invite-only pilot.</strong> Railway runs the Postgres, backend, and frontend services on a custom subdomain, with login codes emailed from a verified domain. Deploys are manual, so a push never touches the live app, and the database has no public port. Then came memory and follow-up: a per-learner student file, a professor that reads it, a shorter comeback session set by the engine's missed-session rule, and daily email reminders.</p>
        </div>
        <div className="entry" data-reveal>
          <div className="date">2026.06<span className="rev">v2 · hardening</span></div>
          <p><strong>Live AI + production guards.</strong> Agents moved from canned examples to real model output through the provider chain and output guard. Added the sprint dashboard, a server-enforced admin view, locked CORS, a token-gated engine endpoint, login-code lockout, and Railway deploy config.</p>
        </div>
        <div className="entry" data-reveal>
          <div className="date">2026.05<span className="rev">v2 · frontend</span></div>
          <p><strong>Onboarding flow.</strong> A Vite/Tailwind frontend aimed at real non-technical users from service-industry work.</p>
        </div>
        <div className="entry" data-reveal>
          <div className="date">2026.03<span className="rev">v2 · phase 3</span></div>
          <p><strong>Adaptation engine.</strong> Fastify runtime + Postgres persistence, deterministic smoke checks, fail-closed audit writes; patched a Fastify advisory along the way.</p>
        </div>
        <div className="entry" data-reveal>
          <div className="date">2026.02<span className="rev">v2 · the pivot</span></div>
          <p><strong>Re-architected from scratch.</strong> Behavioral design + system architecture for a deterministic multi-agent engine — onboarding, professor, and career-coach agents under strict schema contracts.</p>
        </div>
        <div className="entry" data-reveal>
          <div className="date">2025.07<span className="rev">v0.03–0.04</span></div>
          <p><strong>MVP + demo.</strong> The syllabus generator went hosted — Python · FastAPI · Gemini on Railway — through an MVP and a TechCrunch-ready demo build.</p>
        </div>
        <div className="entry" data-reveal>
          <div className="date">2025.03<span className="rev">v0.01</span></div>
          <p><strong>First prototype.</strong> The original idea: an LLM-driven Q&amp;A that drafted a learning syllabus from a few inputs.</p>
        </div>
      </div>

      <Foot left="— END OF FILE" ack="CH-01" />
    </div>
  );
}

window.Detail = Detail;
