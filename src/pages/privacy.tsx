import { Shell } from '../components/Layout';
import { Icon } from '../components/icons';
import { PageHero } from '../components/parts';

const SECTIONS = [
  { label: '01 / Data controller', title: 'Who is responsible?', body: <>The controller is the legal person or business operating Kritrim. Before launch, replace this description with the controller’s full legal name, registered address, and a working privacy contact address.</> },
  { label: '02 / Information collected', title: 'What the website collects', body: <>This website has no contact form and no accounts. It does not ask for or store your name, email address, or other contact details.</> },
  { label: '03 / How data is used', title: 'Why it is processed', body: <>No contact information is processed, because none is collected. The website does not include advertising analytics or automated AI processing.</> },
  { label: '04 / Email and service providers', title: 'Who may receive information', body: <>The hosting provider, GitHub Pages, may process technical data such as your IP address to serve the website. Identify the actual hosting provider and any mail provider in the final production notice.</> },
  { label: '05 / Storage and retention', title: 'How long information remains', body: <>The website stores no contact records. The hosting provider keeps technical data under its own policy. Before contact opens, define retention periods for enquiries, backups, and security logs.</> },
  { label: '06 / Cookies and browser storage', title: 'Essential preferences', body: <>The selected dark or light appearance is stored in the browser’s local storage. The template does not set advertising or analytics cookies.</> },
  { label: '07 / Security and your rights', title: 'Access and control', body: <>The website is served over HTTPS. Depending on the applicable law and circumstances, individuals may have rights to access, correct, erase, restrict, or object to processing, and to lodge a complaint with a supervisory authority. Publish a working contact route and confirm the applicable rights and lawful bases with qualified privacy counsel.</> },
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
        <div className="container">
        <div className="prose kw-glass">
          <div className="kw-note launch-note">
            <Icon name="info" />
            <div>
              <span className="kw-todo">Contact details to be added before release.</span>{' '}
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
              A privacy contact route opens with the first release. The operator should add a dedicated privacy email address and confirm its identity and response process before public launch.
            </p>
          </article>
        </div>
        </div>
      </section>
    </Shell>
  );
}
