import { Shell } from '../components/Layout';
import { Icon } from '../components/icons';
import { Accent, PageHero } from '../components/parts';

// Downloads stay disabled until the first release. No install command or URL is shown here.
const PLATFORMS = [
  { name: 'macOS', detail: 'Apple Silicon and Intel' },
  { name: 'Linux', detail: 'x86_64 and ARM64' },
  { name: 'Windows', detail: 'Windows 10 and 11, x64' },
];

export default function Downloads() {
  return (
    <Shell current="downloads.html">
      <PageHero
        crumb="Downloads"
        eyebrow="Kritrim OS"
        title={<>Install in one command.<br /><Accent>Pick your platform.</Accent></>}
        lead="Kritrim OS is a private-first local agent app. Installation commands go live with the first release."
      />

      <section className="section">
        <div className="container">
          <div className="download-intro">
            <div>
              <span className="kw-overline">Command install</span>
              <h2 className="section-title">Install Kritrim OS</h2>
            </div>
            <p>Run the command for your system in a terminal (macOS, Linux) or PowerShell (Windows). Commands unlock here when the first release is published.</p>
          </div>
          <div className="platform-grid">
            {PLATFORMS.map((platform) => (
              <article key={platform.name} className="kw-install platform-card" aria-disabled="true">
                <h3>{platform.name}</h3>
                <p className="kw-install__req">{platform.detail}</p>
                <div className="kw-install__row">
                  <span className="kw-install__status platform-status">
                    <Icon name="clock" className="inline-icon" />
                    Coming soon
                  </span>
                  <button className="kw-btn kw-btn--secondary" type="button" disabled>
                    <Icon name="copy" className="inline-icon" />
                    Copy command
                  </button>
                </div>
              </article>
            ))}
          </div>
          <div className="kw-note download-note" role="status">
            <Icon name="info" />
            <div>
              <strong>Not available yet.</strong> The install commands are shown for reference and will become active when the first Kritrim OS release is published.
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
