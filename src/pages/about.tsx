import { Shell } from '../components/Layout';
import { Icon } from '../components/icons';
import { Accent, PageHero } from '../components/parts';

export default function About() {
  return (
    <Shell current="about.html">
      <PageHero
        crumb="About us"
        eyebrow="A little about our direction"
        title={<>We make technology <Accent>more useful.</Accent></>}
        lead="Kritrim exists to provide dependable software support and develop thoughtful digital solutions — from our own products to ideas we build together with customers."
      />

      <section className="section">
        <div className="container">
          <div className="about-story kw-glass">
            <div>
              <span className="kw-overline">Who we are</span>
              <h2 className="section-title">A software partner for the work in front of you.</h2>
              <p>Kritrim is a software support and product-development brand built around a simple idea: technology should help people make progress. We work across application experiences, technical support, and custom software solutions — with an emphasis on clear communication and practical outcomes.</p>
              <p><strong>Kritrim</strong> is an AI chat interface. It represents the product mindset behind Kritrim: start with a real need, make the experience approachable, and keep improving it with feedback from the people who use it.</p>
              <p>We also welcome customer projects. Some begin as a small automation; others need a complete application or a more considered software workflow. We want to understand the problem before deciding on the technology.</p>
            </div>
            <div>
              <div className="about-quote">
                <span className="kw-overline">Our motto</span>
                <blockquote>“We will build for you.”</blockquote>
                <cite>Kritrim / Our promise</cite>
              </div>
              <div className="values-pair">
                <div className="value-card" data-glass>
                  <span className="value-no">01</span>
                  <h3>Listen first</h3>
                  <p>Understand the need before proposing a solution.</p>
                </div>
                <div className="value-card" data-glass>
                  <span className="value-no">02</span>
                  <h3>Make it clear</h3>
                  <p>Keep decisions and communication understandable.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="section-block">
            <div className="center-heading kw-glass">
              <span className="kw-overline">What guides the work</span>
              <h2 className="section-title">
                Useful by intention.
                <br />
                <Accent>Thoughtful in execution.</Accent>
              </h2>
              <p className="section-copy">We want every project to have a clear purpose, a sensible path forward, and a result people can actually use.</p>
            </div>
            <div className="values-grid">
              <article className="value-card" data-glass>
                <span className="value-no">01 / PURPOSE</span>
                <h3>Start with the problem</h3>
                <p>We focus on the user need, not on adding features for their own sake.</p>
              </article>
              <article className="value-card" data-glass>
                <span className="value-no">02 / CRAFT</span>
                <h3>Build with care</h3>
                <p>Good structure, usability, and maintainability matter as much as the first impression.</p>
              </article>
              <article className="value-card" data-glass>
                <span className="value-no">03 / COMMUNITY</span>
                <h3>Improve together</h3>
                <p>Customer feedback and community ideas help shape what we work on next.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-compact">
        <div className="container">
          <div className="build-panel" data-glass>
            <div>
              <span className="kw-overline">A project starts here</span>
              <h2 className="build-title">Bring us the idea. We’ll help shape the solution.</h2>
              <p>Tell us what you need and what success would look like.</p>
            </div>
            <a className="kw-btn" href="contact.html">
              Contact Kritrim <Icon name="arrow-up-right" className="inline-icon" />
            </a>
          </div>
        </div>
      </section>
    </Shell>
  );
}
