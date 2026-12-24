import { Shell } from '../components/Layout';
import { Icon, type IconName } from '../components/icons';
import { Accent, BASE } from '../components/parts';

// The static Signature block replaces the scroll-driven assembly. Step texts stay as static blocks.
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
];

const FEATURES: { title: string; body: string; icon: IconName }[] = [
  { title: 'Software support', body: 'Practical help with setup, troubleshooting, maintenance, and the day-to-day issues that interrupt work.', icon: 'wrench' },
  { title: 'AI applications', body: 'Useful AI experiences that make research, writing, planning, and information work feel more approachable.', icon: 'lightbulb' },
  { title: 'Custom development', body: 'Purpose-built websites, internal tools, integrations, and prototypes shaped around a real problem.', icon: 'code' },
  { title: 'Digital workflows', body: 'Connect the steps, reduce repetitive effort, and make the tools you already use work better together.', icon: 'workflow' },
  { title: 'Careful by design', body: 'Clear communication, considered implementation, and solutions that are easier to understand and maintain.', icon: 'shield-check' },
  { title: 'Cross-platform thinking', body: 'Experiences planned for the devices and environments people actually use — desktop, web, and mobile.', icon: 'globe' },
];

export default function Home() {
  return (
    <Shell current="index.html">
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="kw-overline">Independent software studio</span>
            <h1 className="kw-h1">
              Technology should feel like <Accent>an advantage.</Accent>
            </h1>
            <p className="kw-lead">
              Kritrim creates useful software, supports the tools people rely on, and turns ambitious ideas into practical digital products. Meet Ki — our AI chat experience and the beginning of what we’re building.
            </p>
            <div className="kw-actions">
              <a className="kw-btn" href="downloads.html">
                Explore Ki <Icon name="arrow-up-right" className="inline-icon" />
              </a>
              <a className="kw-btn kw-btn--secondary" href="contact.html">Tell us what you need</a>
            </div>
            <div className="hero-meta">
              <span><i /> Software support</span>
              <span><i /> AI products</span>
              <span><i /> Custom solutions</span>
            </div>
          </div>
          <div className="hero-art" aria-label="Preview of the Ki AI chat interface">
            <img className="hero-signature" src={`${BASE}assets/logo/kritrim-signature.svg`} alt="" width={300} height={300} />
            <div className="hero-core">
              <div className="ki-window-top">
                <div className="ki-window-brand">
                  Ki <span className="accent-text ki-tag">AI WORKSPACE</span>
                </div>
                <div className="window-dots"><i /><i /><i /></div>
              </div>
              <div className="ki-greeting">
                <small>YOUR THINKING PARTNER</small>
                <h3>Where should we begin?</h3>
              </div>
              <div className="ki-message">
                <Icon name="sparkles" className="mini-star" />
                <span>I can help you explore an idea, organise a project, or work through a difficult question.</span>
              </div>
              <div className="ki-message user">
                <span>Help me turn a rough idea into a clear plan.</span>
              </div>
              <div className="ki-message">
                <Icon name="sparkles" className="mini-star" />
                <span>Absolutely. Let’s start with the outcome you want, then shape the steps around it.</span>
              </div>
              <div className="ki-input">
                <span>Message Ki...</span>
                <span className="ki-send"><Icon name="arrow-up" /></span>
              </div>
            </div>
            <div className="hero-floating-tag tag-one"><strong>Ki / AI</strong>Conversation, clarified</div>
            <div className="hero-floating-tag tag-two"><strong>Designed to adapt</strong>Ideas into action</div>
            <div className="hero-floating-tag tag-three"><strong>Kritrim Studio</strong>Build • Support • Improve</div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Product ecosystem">
        <div className="container">
          <div className="trust-label">Made to work across your world</div>
        </div>
      </section>

      <section className="section" id="what-we-do">
        <div className="container">
          <div className="center-heading">
            <span className="kw-overline">A practical technology partner</span>
            <h2 className="section-title">
              From everyday support to <Accent>what comes next.</Accent>
            </h2>
            <p className="section-copy">
              We bring product thinking and hands-on software support together. Whether you need a dependable application, a better workflow, or a fresh concept developed, Kritrim is here to help move it forward.
            </p>
          </div>
          <div className="feature-grid">
            {FEATURES.map((feature) => (
              <article key={feature.title} className="feature-card">
                <div className="feature-icon">
                  <Icon name={feature.icon} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="ki-build">
        <div className="container signature-layout">
          <div className="signature-heading">
            <span className="kw-overline">Meet Ki, piece by piece</span>
            <h2 className="section-title">
              A clearer way to work, <Accent>built around you.</Accent>
            </h2>
            <p className="section-copy">
              Scroll through the story. As Ki’s capabilities come into view, its components come together — a small reminder that good software is made one thoughtful part at a time.
            </p>
            <img className="signature-art" src={`${BASE}assets/logo/kritrim-signature.svg`} alt="" width={240} height={240} />
          </div>
          <ol className="step-list">
            {STEPS.map((step) => (
              <li key={step.label} className="step-item">
                <span className="kw-overline">{step.label}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <ul className="step-points">
                  {step.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-compact">
        <div className="container">
          <div className="build-panel">
            <div>
              <span className="kw-overline">Your idea is the next component</span>
              <h2 className="build-title">Have a problem worth solving?</h2>
              <p>Tell us what you are trying to build. We’ll help shape the right software solution.</p>
            </div>
            <a className="kw-btn" href="contact.html#build">
              We will build for you <Icon name="arrow-up-right" className="inline-icon" />
            </a>
          </div>
        </div>
      </section>
    </Shell>
  );
}
