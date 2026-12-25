import { useState, type FormEvent } from 'react';
import { Shell } from '../components/Layout';
import { Icon } from '../components/icons';
import { Accent, PageHero } from '../components/parts';
import { request } from '../lib/api';

type Status = { type: 'success' | 'info' | 'error'; text: string } | null;

const TOPICS = ['Software support', 'Custom application', 'Website or web platform', 'AI solution', 'Integration or automation', 'Partnership', 'Other'];

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const payload = Object.fromEntries(new FormData(form).entries());
    setSending(true);
    setStatus(null);
    try {
      const result = await request<{ admin_email_sent: boolean; confirmation_email_sent: boolean; message: string; reference: string }>('/api/contact', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      if (result.admin_email_sent && result.confirmation_email_sent) {
        setStatus({ type: 'success', text: `Thank you. Your message has been sent and a confirmation email is on its way. Reference: ${result.reference}.` });
      } else {
        setStatus({ type: 'info', text: `Your request has been saved. ${result.message} Reference: ${result.reference}.` });
      }
      form.reset();
    } catch (error) {
      setStatus({ type: 'error', text: error instanceof Error ? error.message : 'We could not submit your request. Please try again.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <Shell current="contact.html">
      <PageHero
        crumb="Contact"
        eyebrow="Start with a conversation"
        title={<>We will build <Accent>for you.</Accent></>}
        lead="Have an idea, a recurring software problem, or a project that needs the right technical partner? Tell us what you have in mind. We’ll take it from there."
      />
      <section className="section" id="build">
        <div className="container contact-layout">
          <aside className="contact-aside kw-glass">
            <span className="kw-overline">Let’s make it useful</span>
            <h2 className="contact-title">Your challenge.<br /><Accent>Our next project.</Accent></h2>
            <p>Kritrim provides software support and builds practical software solutions. Share the outcome you want, what is getting in the way, and how we can reach you.</p>
            <ul className="contact-points">
              <li><Icon name="sparkles" className="inline-icon" /><span>Custom software and application development</span></li>
              <li><Icon name="command" className="inline-icon" /><span>Technical support, setup, and troubleshooting</span></li>
              <li><Icon name="arrow-up-right" className="inline-icon" /><span>Ideas, collaboration, and product feedback</span></li>
            </ul>
            <p className="aside-note">
              When you submit the form, your request is stored by the Kritrim website. With email delivery configured, we’ll receive the enquiry and send you an automatic confirmation.
            </p>
          </aside>
          <div className="form-panel" data-glass>
            <h3>Tell us what you need</h3>
            <p>Fields marked with <span className="accent-text">*</span> are required.</p>
            <form id="contact-form" onSubmit={submit}>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="contact-name">Your name <span className="accent-text">*</span></label>
                  <input id="contact-name" name="name" autoComplete="name" required minLength={2} maxLength={90} placeholder="How should we address you?" />
                </div>
                <div className="field">
                  <label htmlFor="contact-email">Email address <span className="accent-text">*</span></label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" />
                </div>
                <div className="field">
                  <label htmlFor="contact-phone">Phone number</label>
                  <input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="Optional" />
                </div>
                <div className="field">
                  <label htmlFor="contact-topic">What is this about?</label>
                  <select id="contact-topic" name="topic" defaultValue="">
                    <option value="">Choose a topic</option>
                    {TOPICS.map((topic) => <option key={topic}>{topic}</option>)}
                  </select>
                </div>
                <div className="field full">
                  <label htmlFor="contact-message">Describe your request <span className="accent-text">*</span></label>
                  <textarea id="contact-message" name="message" required minLength={15} maxLength={5000} placeholder="What would you like to build, improve, or solve? A little context helps us understand your needs." />
                  <small>15–5,000 characters. Please do not include passwords or other sensitive access credentials.</small>
                </div>
              </div>
              <div className="form-actions">
                <button className="kw-btn" type="submit" id="contact-submit" disabled={sending}>
                  {sending ? 'Sending…' : <>Send your request <Icon name="arrow-up-right" className="inline-icon" /></>}
                </button>
                <span className="form-fineprint">We’ll only use your details to respond to this enquiry.</span>
              </div>
              {status && (
                <div id="contact-status" className={`form-status ${status.type}`} role="status" aria-live="polite">
                  {status.text}
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </Shell>
  );
}
