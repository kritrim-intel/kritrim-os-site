import { mountPage } from '../lib/mount';
import { Shell } from '../components/Layout';
import { RobotSvg } from '../components/RobotSvg';
import { useAssembly } from '../components/Assembly';

const STEPS = [
  {
    title: 'Start with a conversation.',
    label: '01 / THE CORE',
    body: 'Ki is an AI chat interface created to give your ideas a place to land. Ask a question, explore a topic, or turn a first thought into something more structured.',
    points: ['AI chat', 'Idea exploration', 'Writing support'],
  },
  {
    title: 'Keep the thinking clear.',
    label: '02 / THE INTERFACE',
    body: 'A focused workspace keeps the conversation at the centre. Spend less effort finding your place and more time developing the question, plan, or answer.',
    points: ['Focused workspace', 'Readable responses', 'Simple controls'],
  },
  {
    title: 'Make room for bigger ideas.',
    label: '03 / THE TOOLKIT',
    body: 'Kritrim’s product direction is about extending useful capabilities without making the experience feel complicated. The tool should serve the task — not the other way around.',
    points: ['Expandable tools', 'Workflow support', 'Useful integrations'],
  },
  {
    title: 'Meet people where they work.',
    label: '04 / EVERY DEVICE',
    body: 'Our download hub is organised around the platforms our community uses. As releases become available, each platform entry will lead to its matching Ki installer.',
    points: ['Windows', 'macOS', 'Linux', 'Android & iOS'],
  },
  {
    title: 'Build the next version together.',
    label: '05 / THE COMMUNITY',
    body: 'The Dev Zone gives signed-in users a place to share ideas, react to proposals, and discuss what should be built next. Useful products grow through useful feedback.',
    points: ['Community ideas', 'Project discussion', 'Shared direction'],
    link: { href: 'dev-zone.html', label: 'Visit the Dev Zone' },
  },
];

const FEATURES = [
  { title: 'Software support', body: 'Practical help with setup, troubleshooting, maintenance, and the day-to-day issues that interrupt work.' },
  { title: 'AI applications', body: 'Useful AI experiences that make research, writing, planning, and information work feel more approachable.' },
  { title: 'Custom development', body: 'Purpose-built websites, internal tools, integrations, and prototypes shaped around a real problem.' },
  { title: 'Digital workflows', body: 'Connect the steps, reduce repetitive effort, and make the tools you already use work better together.' },
  { title: 'Careful by design', body: 'Clear communication, considered implementation, and solutions that are easier to understand and maintain.' },
  { title: 'Cross-platform thinking', body: 'Experiences planned for the devices and environments people actually use — desktop, web, and mobile.' },
];

function HomePage() {
  const { trackRef, svgRef, fillRef, numberRef, stateRef } = useAssembly();

  return (
    <Shell current="index.html">
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow section-kicker">Independent software studio</span>
            <h1 className="display-title">
              Technology should feel like <span className="gradient-text">an advantage.</span>
            </h1>
            <p className="lead">
              Kritrim creates useful software, supports the tools people rely on, and turns ambitious ideas into practical digital products. Meet Ki — our AI chat experience and the beginning of what we’re building.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="downloads.html">
                Explore Ki <span aria-hidden="true">↗</span>
              </a>
              <a className="btn btn-secondary" href="contact.html">Tell us what you need</a>
            </div>
            <div className="hero-meta">
              <span><i /> Software support</span>
              <span><i /> AI products</span>
              <span><i /> Custom solutions</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Preview of the Ki AI chat interface">
            <div className="hero-orbit" />
            <div className="hero-core">
              <div className="ki-window-top">
                <div className="ki-window-brand">
                  <span className="ki-mark">K</span> Ki{' '}
                  <span style={{ color: 'var(--gold)', fontSize: 9, fontWeight: 500 }}>AI WORKSPACE</span>
                </div>
                <div className="window-dots"><i /><i /><i /></div>
              </div>
              <div className="ki-greeting">
                <small>YOUR THINKING PARTNER</small>
                <h3>Where should we begin?</h3>
              </div>
              <div className="ki-message">
                <span className="mini-star">✳</span>
                <span>I can help you explore an idea, organise a project, or work through a difficult question.</span>
              </div>
              <div className="ki-message user">
                <span>Help me turn a rough idea into a clear plan.</span>
              </div>
              <div className="ki-message">
                <span className="mini-star">✳</span>
                <span>Absolutely. Let’s start with the outcome you want, then shape the steps around it.</span>
              </div>
              <div className="ki-input">
                <span>Message Ki...</span>
                <span className="ki-send">↑</span>
              </div>
            </div>
            <div className="hero-floating-tag tag-one"><strong>Ki / AI</strong>Conversation, clarified</div>
            <div className="hero-floating-tag tag-two"><strong>Designed to adapt</strong>Ideas into action</div>
            <div className="hero-floating-tag tag-three"><strong>Kritrim Studio</strong>Build • Support • Improve</div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Supported platforms and product ecosystem">
        <div className="container trust-strip-inner">
          <div className="trust-label">Made to work across your world</div>
          <div className="logo-cloud">
            <span className="logo-chip">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2 3.2 10.8 2v9H2zm10.2-1.4L22 0v11H12.2zM2 12.2h8.8v9L2 20zm10.2 0H22v11l-9.8-1.4z" /></svg>
              Windows
            </span>
            <span className="logo-chip">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.5 2 2 6.5 2 12c0 3.7 2 7 5 8.7.5.3.8-.1.8-.5v-1.8c-2 .4-2.5-.8-2.5-.8-.3-.8-.8-1-.8-1-.7-.5.1-.5.1-.5.7.1 1.1.7 1.1.7.7 1.1 1.7.8 2.1.6.1-.5.3-.8.5-1-1.6-.2-3.3-.8-3.3-3.7 0-.8.3-1.5.7-2-.1-.2-.3-1 .1-2 0 0 .6-.2 2.1.8a7.3 7.3 0 0 1 3.8 0c1.5-1 2.1-.8 2.1-.8.4 1 .2 1.8.1 2 .5.5.7 1.2.7 2 0 2.9-1.7 3.5-3.3 3.7.3.2.5.6.5 1.2v2.6c0 .4.3.8.8.5A10 10 0 0 0 12 2Z" /></svg>
              Open source
            </span>
            <span className="logo-chip">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.6 9.5 19 7.1a.5.5 0 0 0-.9-.5l-1.4 2.5a8.6 8.6 0 0 0-9.4 0L5.9 6.6a.5.5 0 1 0-.9.5l1.4 2.4A7.8 7.8 0 0 0 3 16h18a7.8 7.8 0 0 0-3.4-6.5ZM8 13.2a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Zm8 0a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z" /></svg>
              Android
            </span>
            <span className="logo-chip">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.4 2.3c.1 1.3-.5 2.5-1.3 3.4-.8.9-2.1 1.6-3.3 1.5-.1-1.2.4-2.5 1.3-3.4.9-.9 2.2-1.5 3.3-1.5ZM20.4 17.6c-.6 1.4-.9 2.1-1.7 3.3-1.1 1.6-2.6 3.6-4.4 3.6-1.7 0-2.1-1.1-4.3-1.1s-2.7 1.1-4.4 1.1c-1.8 0-3.2-1.8-4.3-3.4C-1.8 15.9-.9 8.3 3.3 5.9c1.5-.9 3.4-.8 4.7-.3 1.3.5 2 .8 2.8.8.7 0 1.7-.4 3-.8 1.6-.5 3.5-.4 5 .6-4.4 2.4-3.7 8.7 1.6 11.4Z" transform="translate(2 0) scale(.9)" /></svg>
              Apple
            </span>
            <span className="logo-chip">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true"><path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" /><path d="m3 7 9 5 9-5M12 12v10" /></svg>
              Cloud-ready
            </span>
          </div>
        </div>
      </section>

      <section className="section-pad" id="what-we-do">
        <div className="container">
          <div className="center-heading" data-reveal>
            <span className="eyebrow">A practical technology partner</span>
            <h2 className="section-title">
              From everyday support to <span style={{ color: 'var(--purple)' }}>what comes next.</span>
            </h2>
            <p className="section-copy">
              We bring product thinking and hands-on software support together. Whether you need a dependable application, a better workflow, or a fresh concept developed, Kritrim is here to help move it forward.
            </p>
          </div>
          <div className="feature-grid">
            {FEATURES.map((feature) => (
              <article key={feature.title} className="feature-card" data-reveal>
                <div className="feature-icon">
                  <FeatureIcon title={feature.title} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="assembly-section" id="ki-build">
        <div className="container">
          <div className="assembly-heading" data-reveal>
            <span className="eyebrow">Meet Ki, piece by piece</span>
            <h2 className="section-title">
              A clearer way to work, <span style={{ color: 'var(--purple)' }}>built around you.</span>
            </h2>
            <p className="section-copy">
              Scroll through the story. As Ki’s capabilities come into view, its components come together — a small reminder that good software is made one thoughtful part at a time.
            </p>
          </div>
          <div className="assembly-track" id="assembly-track" ref={trackRef}>
            <div className="assembly-steps">
              {STEPS.map((step, index) => (
                <article key={step.label} className={`assembly-step${index === 0 ? ' is-active' : ''}`} data-step={index}>
                  <span className="step-number"><span />{step.label}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                  <div className="step-points">
                    {step.points.map((point) => <span key={point}>{point}</span>)}
                  </div>
                  {step.link && (
                    <a className="text-link" href={step.link.href}>
                      {step.link.label} <span>↗</span>
                    </a>
                  )}
                </article>
              ))}
            </div>
            <aside className="robot-sticky" aria-label="Animated illustration of the Kritrim robot being assembled as you scroll">
              <div className="robot-caption">
                <span>Kritrim / assembly sequence</span>
                <strong id="robot-state" ref={stateRef}>CORE INITIALISING</strong>
              </div>
              <RobotSvg svgRef={svgRef} />
              <div className="robot-floor" />
              <div className="robot-progress">
                <span>ASSEMBLY</span>
                <div className="progress-track">
                  <div className="progress-fill" id="robot-progress-fill" ref={fillRef} />
                </div>
                <span className="progress-percent" id="robot-progress-number" ref={numberRef}>00%</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="build-cta">
        <div className="container">
          <div className="build-panel" data-reveal>
            <div>
              <span className="eyebrow">Your idea is the next component</span>
              <h2>Have a problem worth solving?</h2>
              <p>Tell us what you are trying to build. We’ll help shape the right software solution.</p>
            </div>
            <a className="btn btn-primary" href="contact.html#build">
              We will build for you <span>↗</span>
            </a>
          </div>
        </div>
      </section>
    </Shell>
  );
}

// Feature icons, matched to the feature titles in the old page.
function FeatureIcon({ title }: { title: string }) {
  const common = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6 };
  switch (title) {
    case 'Software support':
      return <svg {...common}><path d="M12 3 3 7.5 12 12l9-4.5L12 3Z" /><path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" /></svg>;
    case 'AI applications':
      return <svg {...common}><path d="M12 3a8 8 0 0 0-4.7 14.5c.8.6 1.2 1.3 1.2 2.2h7c0-.9.4-1.6 1.2-2.2A8 8 0 0 0 12 3Z" /><path d="M9 22h6M9 19h6m-5-8 2 2 3-4" /></svg>;
    case 'Custom development':
      return <svg {...common}><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8m-4-4v4M7 9h4m-4 4h10" /></svg>;
    case 'Digital workflows':
      return <svg {...common}><path d="M4 5h16v14H4zM8 9h8M8 13h5" /><path d="m15 17 2 2 4-4" /></svg>;
    case 'Careful by design':
      return <svg {...common}><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></svg>;
    default:
      return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></svg>;
  }
}

mountPage(<HomePage />);
