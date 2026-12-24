import { mountPage } from '../lib/mount';
import { Shell } from '../components/Layout';
import { PageHero, Gradient } from '../components/parts';

// Install commands are shown for reference and stay disabled until the first release.
const PLATFORMS = [
  { name: 'macOS', detail: 'Apple Silicon and Intel', command: 'curl -fsSL https://kritrim-intel.github.io/kritrim-os-site/install.sh | sh', shell: 'Terminal' },
  { name: 'Linux', detail: 'x86_64 and ARM64', command: 'curl -fsSL https://kritrim-intel.github.io/kritrim-os-site/install.sh | sh', shell: 'Terminal' },
  { name: 'Windows', detail: 'Windows 10 and 11, x64', command: 'irm https://kritrim-intel.github.io/kritrim-os-site/install.ps1 | iex', shell: 'PowerShell' },
];

function DownloadsPage() {
  return (
    <Shell current="downloads.html">
      <PageHero
        crumb="Downloads"
        eyebrow="Kritrim OS"
        title={<>Install in one command.<br /><Gradient>Pick your platform.</Gradient></>}
        lead="Kritrim OS is a private-first local agent app. Installation commands go live with the first release."
      />

      <section className="section-pad">
        <div className="container">
          <div className="download-intro">
            <div>
              <span className="eyebrow">Command install</span>
              <h2 className="section-title">Install Kritrim OS</h2>
            </div>
            <p>Run the command for your system in a terminal (macOS, Linux) or PowerShell (Windows). Commands unlock here when the first release is published.</p>
          </div>
          <div className="platform-grid">
            {PLATFORMS.map((platform) => (
              <article key={platform.name} className="platform-card is-unavailable" aria-disabled="true">
                <h3>{platform.name}</h3>
                <p>{platform.detail}</p>
                <pre style={{ margin: '14px 0 0', padding: 12, borderRadius: 10, overflow: 'auto', opacity: 0.5, userSelect: 'none' }}>
                  <code>{platform.command}</code>
                </pre>
                <div className="platform-action">
                  <span className="platform-action-label">Available with the first release</span>
                  <span className="platform-status">{platform.shell}</span>
                </div>
              </article>
            ))}
          </div>
          <div className="download-note" id="download-note" role="status">
            <span className="note-icon">ⓘ</span>
            <div>
              <strong>Not available yet.</strong> The install commands are shown for reference and will become active when the first Kritrim OS release is published.
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}

mountPage(<DownloadsPage />);
