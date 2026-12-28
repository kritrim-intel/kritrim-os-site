import { Shell } from '../components/Layout';
import { Icon } from '../components/icons';
import { Accent, PageHero } from '../components/parts';

// A marked placeholder until the owner supplies the legal details. No legal text is written here.
export default function Privacy() {
  return (
    <Shell current="privacy.html">
      <PageHero eyebrow="Privacy" title={<>Privacy, <Accent>made clear.</Accent></>} />
      <section className="section">
        <div className="container">
          <div className="section-head kw-glass">
            <div className="kw-note">
              <Icon name="info" />
              <div><span className="kw-todo">Contact details to be added before release.</span></div>
            </div>
            <p className="section-copy">This page needs your legal details, so its text is not written yet. It will cover the website and the app separately.</p>
          </div>
        </div>
      </section>
    </Shell>
  );
}
