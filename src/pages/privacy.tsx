import { Shell } from '../components/Layout';
import { mount } from '../lib/mount';

function PrivacyPage() {
  return (
    <Shell current="privacy">
      <section className="band" aria-labelledby="privacy-title">
        <div className="container">
          <h1 id="privacy-title" className="kw-h1">Privacy notice</h1>
          <div className="kw-privacy">
            <div>
              <h2>What stays on your machine</h2>
              <p>
                Kritrim runs on your computer. Your conversations, the files you attach and the settings you choose are stored in your Kritrim home folder. They are not sent to us.
              </p>
            </div>
            <div>
              <h2>What this website collects</h2>
              <p>
                This website is hosted on GitHub Pages. GitHub keeps standard hosting logs, as it does for any site it hosts. This website adds no analytics, no tracking pixels, no third-party embeds and no cookies. The only thing it saves is your theme choice, in local storage on your device.
              </p>
            </div>
            <div>
              <h2>Who is responsible</h2>
              <p>
                Kritrim is made by KILabs. Contact for privacy questions: <span className="kw-todo">contact address to be added</span>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}

mount(<PrivacyPage />);
