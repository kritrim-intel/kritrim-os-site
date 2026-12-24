import { Shell } from '../components/Layout';
import { Button, FeatureRow, Hero } from '../components/parts';
import signature from '../../assets/logo/kritrim-signature.svg';
import { mount } from '../lib/mount';

const FEATURES = [
  { title: 'Models run on your machine', body: 'Kritrim connects to models you install yourself. Your prompts are not sent to a server we run.' },
  { title: 'Conversations stay local', body: 'Chats and their history are kept in your Kritrim home folder, on your computer.' },
  { title: 'No outside requests', body: 'The app makes no update checks or outside requests. Fonts and icons are bundled.' },
];

function HomePage() {
  return (
    <Shell current="home">
      <Hero
        overline="Private by design"
        headline="An AI assistant that stays on your computer"
        lead="Kritrim is a desktop app for chatting with AI models on your own machine. Your conversations and files stay with you."
        actions={
          <>
            <Button href="downloads.html">Download</Button>
            <Button href="privacy.html" variant="secondary">Read the privacy notice</Button>
          </>
        }
        art={<img src={signature} alt="" width={300} height={300} />}
      />
      <section className="band" aria-labelledby="features-title">
        <div className="container">
          <h2 id="features-title" className="section-title">What it does</h2>
          <FeatureRow items={FEATURES} />
        </div>
      </section>
    </Shell>
  );
}

mount(<HomePage />);
