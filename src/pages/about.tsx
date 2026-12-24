import { Shell } from '../components/Layout';
import { mount } from '../lib/mount';

// Names follow the voice rules: KILabs in running text. No legal entity until #56 is done.
function AboutPage() {
  return (
    <Shell current="about">
      <section className="band" aria-labelledby="about-title">
        <div className="container">
          <h1 id="about-title" className="kw-h1">About Kritrim</h1>
          <div className="kw-about">
            <h2>Kritrim is a private, local AI assistant for your desktop.</h2>
            <p>
              It is made by KILabs. It runs on your own machine, and what you write stays there.
            </p>
            <p><strong>Kritrim by KILabs</strong></p>
          </div>
        </div>
      </section>
    </Shell>
  );
}

mount(<AboutPage />);
