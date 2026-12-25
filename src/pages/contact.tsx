import { Shell } from '../components/Layout';
import { Icon } from '../components/icons';
import { Accent, PageHero } from '../components/parts';

// No form until there is somewhere to send it: the website collects no contact details.
export default function Contact() {
  return (
    <Shell current="contact.html">
      <PageHero
        crumb="Contact"
        eyebrow="Start with a conversation"
        title={<>We will build <Accent>for you.</Accent></>}
        lead="Have an idea, a recurring software problem, or a project that needs the right technical partner? Contact opens with the first release."
      />
      <section className="section" id="build">
        <div className="container contact-layout">
          <aside className="contact-aside kw-glass">
            <span className="kw-overline">Let’s make it useful</span>
            <h2 className="contact-title">Your challenge.<br /><Accent>Our next project.</Accent></h2>
            <p>Kritrim provides software support and builds practical software solutions.</p>
            <ul className="contact-points">
              <li><Icon name="sparkles" className="inline-icon" /><span>Custom software and application development</span></li>
              <li><Icon name="command" className="inline-icon" /><span>Technical support, setup, and troubleshooting</span></li>
              <li><Icon name="arrow-up-right" className="inline-icon" /><span>Ideas, collaboration, and product feedback</span></li>
            </ul>
          </aside>
          <div className="form-panel" data-glass>
            <h3>Contact opens soon</h3>
            <div className="kw-note">
              <Icon name="info" />
              <div>The contact form opens with the first release. Until then, this website does not ask for or collect your details.</div>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
