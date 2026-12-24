import { Shell } from '../components/Layout';
import { InstallCard } from '../components/parts';
import { mount } from '../lib/mount';

// Install commands are published only when the install scripts exist (issue #55).
// Until then each card shows "Coming soon" and no command text.
function DownloadsPage() {
  return (
    <Shell current="downloads">
      <section className="band" aria-labelledby="downloads-title">
        <div className="container">
          <h1 id="downloads-title" className="kw-h1">Download Kritrim</h1>
          <p className="kw-lead">
            One install command per system. The commands appear here with the first release.
          </p>
          <h2 className="sr-only">Choose your system</h2>
          <div className="install-grid">
            <InstallCard title="macOS" requirements="Apple silicon and Intel" status="Coming soon" />
            <InstallCard title="Linux" requirements="x86_64 and ARM64" status="Coming soon" />
            <InstallCard title="Windows" requirements="Windows 10 and 11, x64" status="Coming soon" />
          </div>
        </div>
      </section>
    </Shell>
  );
}

mount(<DownloadsPage />);
