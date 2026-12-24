import { Shell } from '../components/Layout';
import { Icon } from '../components/icons';
import { PageHero } from '../components/parts';

const SECTIONS = [
  { label: '01 / Data controller', title: 'Who is responsible?', body: <>The controller is the legal person or business operating Kritrim. Before launch, replace this description with the controller’s full legal name, registered address, and a working privacy contact address. The website’s Contact page can be used as a temporary route for privacy questions, but it does not replace publishing the controller’s full details.</> },
  { label: '02 / Information collected', title: 'What the website stores', body: <>When you send a contact request, the site stores your name, email address, optional phone number, selected topic, message, and submission time. When you create an account, it stores your name, email address, a salted password hash, and account creation time. The site does not store your plain-text password. In the Dev Zone, it stores posts, comments, emoji reactions, author references, and timestamps.</> },
  { label: '03 / How data is used', title: 'Why it is processed', body: <>Contact information is used to review and respond to project or support enquiries. Account information is used to authenticate members and operate the Dev Zone. Posts, comments, and reactions are displayed to signed-in members as part of the community service. The template does not include advertising analytics or automated AI processing of contact submissions and Dev Zone posts.</> },
  { label: '04 / Email and service providers', title: 'Who may receive information', body: <>When SMTP is configured, contact enquiries are sent to the Kritrim recipient address and a confirmation message is sent to the email address provided by the sender. The configured mail provider processes those messages to deliver them. The hosting provider may also process technical data needed to operate the website. Identify the actual hosting and mail providers in the final production notice.</> },
  { label: '05 / Storage and retention', title: 'How long information remains', body: <>The current backend stores site records in a SQLite database. This template does not yet implement automated retention or self-service account deletion; records remain until an authorised administrator removes them. Before launch, define and implement proportionate retention periods for enquiries, inactive accounts, posts, backups, and security logs.</> },
  { label: '06 / Cookies and browser storage', title: 'Essential preferences', body: <>Signed-in sessions use an HttpOnly, SameSite=Lax session cookie with a default lifetime of 14 days. The production setting should enable Secure cookies over HTTPS. The selected dark or light appearance is stored in the browser’s local storage. The template does not set advertising or analytics cookies.</> },
  { label: '07 / Security and your rights', title: 'Access and control', body: <>Passwords are stored as salted scrypt hashes, and session tokens are stored as hashes. The application adds baseline security headers. Production must use HTTPS, secure cookies, protected database backups, access controls, and appropriate operational safeguards; SQLite is not encrypted at rest by this template. Depending on the applicable law and circumstances, individuals may have rights to access, correct, erase, restrict, or object to processing, and to lodge a complaint with a supervisory authority. Publish a working contact route and confirm the applicable rights and lawful bases with qualified privacy counsel.</> },
];

export default function Privacy() {
  return (
    <Shell current="privacy.html">
      <PageHero
        crumb="Privacy"
        eyebrow="Your information matters"
        title={<>Privacy, made <span className="accent-text">clear.</span></>}
        lead="This notice describes the information handled by the current Kritrim website template. It also identifies the business and policy details that must be completed before the public launch."
      />
      <section className="section">
        <div className="container prose">
          <div className="kw-note launch-note">
            <Icon name="info" />
            <div>
              <strong>Launch requirement:</strong> The legal identity, registered address, privacy contact, lawful bases, and retention periods of the operating company have not been supplied. Complete and review these details before using this template as a public legal notice.
            </div>
          </div>
          {SECTIONS.map((section) => (
            <article key={section.label} className="prose-block">
              <span className="kw-overline">{section.label}</span>
              <h2 className="prose-title">{section.title}</h2>
              <p className="section-copy">{section.body}</p>
            </article>
          ))}
          <article className="prose-block">
            <span className="kw-overline">08 / Questions or requests</span>
            <h2 className="prose-title">Contact Kritrim</h2>
            <p className="section-copy">
              Use the <a className="text-link" href="contact.html">contact form <Icon name="arrow-up-right" className="inline-icon" /></a> to send a privacy-related request. The operator should add a dedicated privacy email address and confirm its identity and response process before public launch.
            </p>
          </article>
        </div>
      </section>
    </Shell>
  );
}
