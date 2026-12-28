import { Shell } from '../components/Layout';
import { Accent, Cards, Heading, PageHero } from '../components/parts';

const HISTORY = [
  ['Winter 2024', 'We built Open Source Bot, a chat app that ran small models on an Android phone.'],
  ['June 2025', 'We wrote down how to set it up, and tested it on two ordinary phones. It worked, but setup took eight steps.'],
  ['2026', 'We started again as Kritrim, a desktop app with memory you can read and simpler setup.'],
];

const PEOPLE = [
  { initials: 'WA', name: 'Wasiful Alam', role: 'Product, engineering and research' },
  { initials: 'O', name: 'Orko', role: 'Co-founder, product development' },
];

const RULES: [string, string][] = [
  ['You can see it', 'What Kritrim remembers is on a screen you can open, in words you can read.'],
  ['You can undo it', 'You can correct or delete a memory. Turning memory off does not delete anything behind your back.'],
  ['We say what is true today', 'Plans are marked as plans. If something does not work yet, we say so.'],
];

export default function About() {
  return (
    <Shell current="about.html">
      <PageHero
        eyebrow="About Kritrim"
        title={<>We build AI that <Accent>people can control.</Accent></>}
        lead="Kritrim is a personal AI assistant for your own computer. It is made by KILabs, the AI brand of Kritrim Intelligence, a small team of two."
      />

      <section className="section">
        <div className="container">
          <Heading eyebrow="Why we make it" title={<>AI should work for people, <Accent>not the other way around.</Accent></>}>
            <p className="section-copy">Online AI is useful. But with sensitive work or private questions, it is hard to check where your words go, and useful tools often sit behind a monthly fee.</p>
            <p className="section-copy">We think your own computer is a good default. You decide which model answers, what is remembered and what is deleted.</p>
          </Heading>
        </div>
      </section>

      <section className="section section-compact">
        <div className="container">
          <Heading eyebrow="How we got here" title={<>It started <Accent>on a phone.</Accent></>}>
            <dl className="history">
              {HISTORY.map(([when, what]) => (
                <div key={when}>
                  <dt>{when}</dt>
                  <dd>{what}</dd>
                </div>
              ))}
            </dl>
          </Heading>
        </div>
      </section>

      <section className="section section-compact">
        <div className="container">
          <Heading eyebrow="Who we are" title={<>Two builders, <Accent>one direction.</Accent></>} />
          <div className="people">
            {PEOPLE.map((person) => (
              <article key={person.name} className="value-card" data-glass>
                <span className="initials" aria-hidden="true">{person.initials}</span>
                <h3>{person.name}</h3>
                <p>{person.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-compact">
        <div className="container">
          <Heading eyebrow="How we decide" title={<>Three rules <Accent>we hold ourselves to.</Accent></>} />
          <Cards items={RULES} />
        </div>
      </section>

      <section className="section section-compact">
        <div className="container">
          <Heading eyebrow="What comes next" title={<>Planned, <Accent>not promised.</Accent></>}>
            <ul className="plain-list">
              <li>A Windows version, first as a test version</li>
              <li>A space for your own documents, so you can ask about them</li>
            </ul>
            <a className="kw-btn" href="contact.html">Talk to us</a>
          </Heading>
        </div>
      </section>
    </Shell>
  );
}
