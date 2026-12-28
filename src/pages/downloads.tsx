import { Shell } from '../components/Layout';
import { Icon } from '../components/icons';
import { Accent, PageHero } from '../components/parts';

// Downloads stay closed until the first release. No install command or URL is shown here.
const PLATFORMS = [
  { name: 'Linux', detail: '64-bit Intel or AMD computers' },
  { name: 'Mac', detail: 'Macs with Apple silicon, macOS 13.4 or later' },
  { name: 'Windows', detail: 'Later, first as a test version' },
];

export default function Downloads() {
  return (
    <Shell current="downloads.html">
      <PageHero
        eyebrow="Downloads"
        title={<>Get Kritrim <Accent>for your computer.</Accent></>}
        lead="The first public version is on its way. Downloads open here when it has been tested on each system."
      />

      <section className="section">
        <div className="container">
          <div className="platform-grid">
            {PLATFORMS.map((platform) => (
              <article key={platform.name} className="kw-install platform-card">
                <h2>{platform.name}</h2>
                <p className="kw-install__req">{platform.detail}</p>
                <div className="kw-install__row">
                  <span className="kw-install__status platform-status">
                    <Icon name="clock" className="inline-icon" />
                    Coming soon
                  </span>
                </div>
              </article>
            ))}
          </div>
          <div className="section-head before-install kw-glass">
            <h2 className="panel-title">Before you install</h2>
            <ul className="plain-list">
              <li><strong>Ollama.</strong> Kritrim needs this separate app to run models.</li>
              <li><strong>Free disk space.</strong> Models are often several gigabytes each.</li>
              <li><strong>Enough memory.</strong> Larger models need more. Tested examples will be listed here with the first version.</li>
            </ul>
          </div>
        </div>
      </section>
    </Shell>
  );
}
