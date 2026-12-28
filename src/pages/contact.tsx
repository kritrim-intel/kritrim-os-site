import { useEffect, useState } from 'react';
import { Shell } from '../components/Layout';
import { Accent, PageHero } from '../components/parts';

// The address is never shown and is put together only when a button is pressed, so that it is not
// in the source or the built files as one piece. scripts/check-address.mjs fails the build if it is.
const address = () => [['ikri', 'trim'].join(''), ['gmail', 'com'].join('.')].join(String.fromCharCode(64));

export default function Contact() {
  // The buttons need JavaScript, so they show only once it runs.
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState('');
  useEffect(() => setReady(true), []);

  const email = () => {
    window.location.href = `mailto:${address()}?subject=Kritrim`;
  };
  const copy = async () => {
    // Emptied first, so a screen reader announces the same message again on a second press.
    setStatus('');
    try {
      await navigator.clipboard.writeText(address());
      setStatus('Address copied');
    } catch {
      setStatus('Could not copy');
    }
  };

  return (
    <Shell current="contact.html">
      <PageHero
        eyebrow="Contact"
        title={<>Talk to <Accent>the people who build it.</Accent></>}
        lead="Questions, problems and ideas all reach the two of us. You do not need to fill in a form."
      />
      <section className="section">
        <div className="container contact-layout">
          <div className="section-head kw-glass">
            <h2 className="panel-title">Write to us</h2>
            <noscript>
              <p className="section-copy">Please turn on JavaScript to write to us.</p>
            </noscript>
            <div className="write-actions" hidden={!ready}>
              <div className="kw-actions">
                <button type="button" className="kw-btn" onClick={email}>Email us</button>
                <button type="button" className="kw-btn kw-btn--secondary" onClick={copy}>Copy address</button>
              </div>
              <p className="copy-status" role="status">{status}</p>
              <p className="section-copy">The first button opens your own email app. If nothing opens, copy the address and paste it into your email.</p>
            </div>
            <p className="section-copy">If something went wrong, tell us your system, the Kritrim version and what you expected. Please leave out private chats.</p>
          </div>
          <div className="section-head kw-glass">
            <h2 className="panel-title">Custom projects</h2>
            <p className="section-copy">We also take on software projects. Tell us the problem and what a good result would look like.</p>
          </div>
        </div>
      </section>
    </Shell>
  );
}
