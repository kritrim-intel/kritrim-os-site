import { mountPage } from '../lib/mount';
import { Shell } from '../components/Layout';
import { PageHero, Gradient } from '../components/parts';

function AboutPage() {
  return (
    <Shell current="about.html">
      <PageHero
        crumb="About us"
        eyebrow="A little about our direction"
        title={<>We make technology <Gradient>more useful.</Gradient></>}
        lead="Kritrim exists to provide dependable software support and develop thoughtful digital solutions — from our own products to ideas we build together with customers."
      />

      <section className="section-pad">
        <div className="container">
          <div className="about-story">
            <div>
              <span className="eyebrow">Who we are</span>
              <h2>A software partner for the work in front of you.</h2>
              <p>Kritrim is a software support and product-development brand built around a simple idea: technology should help people make progress. We work across application experiences, technical support, and custom software solutions — with an emphasis on clear communication and practical outcomes.</p>
              <p>Our current product is <strong>Ki</strong>, an AI chat interface. It represents the product mindset behind Kritrim: start with a real need, make the experience approachable, and keep improving it with feedback from the people who use it.</p>
              <p>We also welcome customer projects. Some begin as a small automation; others need a complete application or a more considered software workflow. We want to understand the problem before deciding on the technology.</p>
            </div>
            <div>
              <div className="about-quote">
                <span className="eyebrow">Our motto</span>
                <blockquote>“We will build for you.”</blockquote>
                <cite>Kritrim / Our promise</cite>
              </div>
              <div className="values-grid" style={{ gridTemplateColumns: '1fr 1fr', marginTop: 16 }}>
                <div className="value-card">
                  <span className="value-no">01</span>
                  <h3>Listen first</h3>
                  <p>Understand the need before proposing a solution.</p>
                </div>
                <div className="value-card">
                  <span className="value-no">02</span>
                  <h3>Make it clear</h3>
                  <p>Keep decisions and communication understandable.</p>
                </div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 85 }}>
            <div className="center-heading" data-reveal>
              <span className="eyebrow">What guides the work</span>
              <h2 className="section-title">
                Useful by intention.
                <br />
                <span style={{ color: 'var(--purple)' }}>Thoughtful in execution.</span>
              </h2>
              <p className="section-copy">We want every project to have a clear purpose, a sensible path forward, and a result people can actually use.</p>
            </div>
            <div className="values-grid">
              <article className="value-card" data-reveal>
                <span className="value-no">01 / PURPOSE</span>
                <h3>Start with the problem</h3>
                <p>We focus on the user need, not on adding features for their own sake.</p>
              </article>
              <article className="value-card" data-reveal>
                <span className="value-no">02 / CRAFT</span>
                <h3>Build with care</h3>
                <p>Good structure, usability, and maintainability matter as much as the first impression.</p>
              </article>
              <article className="value-card" data-reveal>
                <span className="value-no">03 / COMMUNITY</span>
                <h3>Improve together</h3>
                <p>Customer feedback and community ideas help shape what we work on next.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="build-panel" data-reveal>
            <div>
              <span className="eyebrow">A project starts here</span>
              <h2>Bring us the idea. We’ll help shape the solution.</h2>
              <p>Tell us what you need and what success would look like.</p>
            </div>
            <a className="btn btn-primary" href="contact.html">
              Contact Kritrim <span>↗</span>
            </a>
          </div>
        </div>
      </section>
    </Shell>
  );
}

mountPage(<AboutPage />);
