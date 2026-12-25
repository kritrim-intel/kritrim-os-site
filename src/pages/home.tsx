import { Shell } from '../components/Layout';
import { useLogoChapter } from '../components/flow';
import { Icon, type IconName } from '../components/icons';
import { Accent, BASE } from '../components/parts';

// The logo chapter shows these four steps as the living logo builds.
const STEPS = [
  {
    title: 'Start with a conversation.',
    label: '01 / THE CORE',
    body: 'Kritrim is an AI chat interface created to give your ideas a place to land. Ask a question, explore a topic, or turn a first thought into something more structured.',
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
    body: 'Our download hub is organised around the platforms our community uses. As releases become available, each platform entry will lead to its matching Kritrim installer.',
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

function LogoChapter() {
  const chapter = useLogoChapter();
  return (
    <section ref={chapter} className="kw-chapter" aria-label="The Kritrim logo, step by step">
      <svg className="kw-pour kw-pour--in" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path /></svg>
      <div className="kw-pin">
        <canvas role="img" aria-label="The Kritrim logo building itself" />
        <img src={`${BASE}assets/logo/kritrim-signature.svg`} alt="The Kritrim logo" width={300} height={300} />
        <div className="kw-steps">
          {STEPS.map((step) => (
            <div key={step.label} className="kw-step">
              <span>{step.label}</span>
              <h2 className="kw-h2">{step.title}</h2>
              <p>{step.body}</p>
              <ul className="step-points">
                {step.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </div>
          ))}
          <div className="kw-progress" />
        </div>
      </div>
      <svg className="kw-pour kw-pour--out" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path /></svg>
    </section>
  );
}

export default function Home() {
  return (
    <Shell current="index.html">
      <section className="kw-hero--flow">
        <div className="container">
          <div className="hero-copy">
            <span className="kw-overline">Independent software studio</span>
            <h1 className="kw-h1">
              Technology should feel like <Accent>an advantage.</Accent>
            </h1>
            <p className="kw-lead">
              Kritrim creates useful software, supports the tools people rely on, and turns ambitious ideas into practical digital products. Meet Kritrim — our AI chat experience and the beginning of what we’re building.
            </p>
            <div className="kw-actions">
              <a className="kw-btn" href="downloads.html">
                Explore Kritrim <Icon name="arrow-up-right" className="inline-icon" />
              </a>
              <a className="kw-btn kw-btn--secondary" href="contact.html" data-glass>Tell us what you need</a>
            </div>
            <p className="hero-tagline" data-bare>Private by design</p>
            <div className="hero-meta" data-bare>
              <span><i /> Software support</span>
              <span><i /> AI products</span>
              <span><i /> Custom solutions</span>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Product ecosystem" data-glass>
        <div className="container">
          <div className="trust-label">Made to work across your world</div>
        </div>
      </section>

      <section className="section" id="what-we-do">
        <div className="container">
          <div className="center-heading kw-glass">
            <span className="kw-overline">A practical technology partner</span>
            <h2 className="section-title kw-h2">
              From everyday support to <Accent>what comes next.</Accent>
            </h2>
            <p className="section-copy">
              We bring product thinking and hands-on software support together. Whether you need a dependable application, a better workflow, or a fresh concept developed, Kritrim is here to help move it forward.
            </p>
          </div>
          <div className="feature-grid">
            {FEATURES.map((feature) => (
              <article key={feature.title} className="feature-card" data-glass>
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
        <div className="container">
          <div className="center-heading kw-glass">
            <span className="kw-overline">Meet Kritrim, piece by piece</span>
            <h2 className="section-title kw-h2">
              A clearer way to work, <Accent>built around you.</Accent>
            </h2>
            <p className="section-copy">
              Four steps, in order.
            </p>
          </div>
        </div>
      </section>

      <LogoChapter />

      <section className="section section-compact">
        <div className="container">
          <div className="build-panel" data-glass>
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
