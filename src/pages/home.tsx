import { Shell } from '../components/Layout';
import { HeroMark } from '../components/HeroMark';
import { useLogoChapter } from '../components/flow';
import { Accent, BASE, Cards, Heading } from '../components/parts';

// The logo chapter shows these four steps as the living logo builds.
const STEPS = [
  { label: 'Your computer', title: 'It runs where you are.', body: 'Kritrim is a desktop app. Your chats are saved on your computer, not in an online account.' },
  { label: 'Your model', title: 'You choose who answers.', body: 'Pick a model that suits the question and your hardware, and change it at any time.' },
  { label: 'Your memory', title: 'It learns, and you can look.', body: 'What it notes about you is on one screen, in plain words, ready to correct or delete.' },
  { label: 'Your choice', title: 'You decide what it does.', body: 'Set your own rules, choose a persona, or switch memory off. Your data stays either way.' },
];

const TODAY: [string, string][] = [
  ['Ask, write and plan', 'Chat about an idea, a draft or a problem. Stop a reply, edit your question and try again.'],
  ['Match the model to the job', 'Use a small model for quick answers or a larger one when your computer can run it.'],
  ['Give it a role', 'Set up a persona for a topic, with its own rules, and choose it when you need it.'],
  ['Keep projects together', 'Group related chats in a project, so you can find them again.'],
  ['Ask about a picture', 'Add an image and ask what it shows. This needs a model that can read images.'],
  ['Take your work with you', 'Save a chat as Markdown, plain text, Word or PDF.'],
];

const STAYS = ['Your chats and images', 'What Kritrim remembers about you', 'Your personas, rules and settings'];
const INTERNET = ['Downloading Kritrim and Ollama', 'Downloading a model you choose', 'Opening a web link you click'];
const FIT = ['Hold back personal or work topics from online chatbots', 'Want to see and control what an assistant remembers', 'Are happy to install one extra app'];
const NOT_YET = ['Need the strongest models that run only online', 'Have an older computer with little memory', 'Want it on your phone'];

const START: [string, string][] = [
  ['Install Ollama', 'Ollama is a separate app that runs AI models on your computer.'],
  ['Install Kritrim', 'Open it and use Check setup. It tells you what is still missing.'],
  ['Choose a model', 'Download one that fits your computer’s memory, then ask your first question.'],
];

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul className="plain-list">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </div>
  );
}

function LogoChapter() {
  const chapter = useLogoChapter();
  return (
    <section ref={chapter} className="kw-chapter" aria-label="The Kritrim logo, step by step">
      <svg className="kw-pour kw-pour--in" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path /></svg>
      <div className="kw-pin">
        <canvas role="img" aria-label="The Kritrim logo building itself" />
        <img src={`${BASE}assets/logo/kritrim-signature.svg`} alt="The Kritrim logo" width={300} height={300} />
        <div className="kw-steps">
          {STEPS.map((step) => (
            <div key={step.label} className="kw-step">
              <span>{step.label}</span>
              <h2 className="kw-h2">{step.title}</h2>
              <p>{step.body}</p>
            </div>
          ))}
          <div className="kw-progress" />
        </div>
      </div>
      <svg className="kw-pour kw-pour--out" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path /></svg>
    </section>
  );
}

export default function Home() {
  return (
    <Shell current="index.html">
      <section className="kw-hero kw-hero--flow home-hero">
        <div className="hero-copy">
          <span className="kw-overline">Private by design</span>
          <h1 className="kw-h1">
            AI that stays <Accent>yours.</Accent>
          </h1>
          <p className="kw-lead">
            Kritrim is a personal AI assistant that runs on your own computer. Your chats and memories stay there, and you choose the model that answers.
          </p>
          <div className="kw-actions">
            <a className="kw-btn" href="downloads.html">See the downloads</a>
            <a className="kw-btn kw-btn--secondary" href="about.html" data-glass>Who is behind it</a>
          </div>
          <p className="hero-note" data-bare>For Linux and Mac first. Windows comes later.</p>
        </div>
        <HeroMark />
      </section>

      <section className="section">
        <div className="container memory">
          <Heading large eyebrow="Memory you control" title={<>You can read <Accent>what it knows about you.</Accent></>}>
            <p className="section-copy">Kritrim notes useful facts you tell it and lists each one in plain words. Correct a fact, pin it, delete it, or turn memory off.</p>
            <p className="section-copy">When a reply uses a memory, Kritrim shows you which one.</p>
          </Heading>
          <figure className="kw-glass" data-glass>
            <picture>
              <source media="(max-width: 859px)" srcSet={`${BASE}assets/content/memory-small.webp`} />
              <img src={`${BASE}assets/content/memory.webp`} alt="Kritrim’s memory screen. Memory is on. Under Facts about you it lists: The user keeps bees in Brno, with buttons to pin, edit and delete it." />
            </picture>
            <figcaption>Kritrim 0.0.5, with a made-up example.</figcaption>
          </figure>
        </div>
      </section>

      <section className="section section-compact">
        <div className="container">
          <Heading large eyebrow="What Kritrim stands for" title={<>Four things that <Accent>stay with you.</Accent></>} />
        </div>
      </section>

      <LogoChapter />

      <section className="section">
        <div className="container">
          <Heading large eyebrow="What you can do today" title={<>Built for everyday questions <Accent>and longer work.</Accent></>} />
          <Cards items={TODAY} />
        </div>
      </section>

      <section className="section section-compact">
        <div className="container">
          <Heading large eyebrow="Private by design" title={<>What stays, <Accent>and what goes out.</Accent></>}>
            <div className="two-lists">
              <List title="Stays on your computer" items={STAYS} />
              <List title="Uses the internet" items={INTERNET} />
            </div>
            <p className="section-copy">Your messages go to the model app you set up. By default that is Ollama on the same computer. If you connect Kritrim to Ollama on another computer, your messages go there.</p>
          </Heading>
        </div>
      </section>

      <section className="section section-compact">
        <div className="container">
          <Heading large eyebrow="Getting started" title={<>Three steps, <Accent>and no account.</Accent></>}>
            <ol className="start-steps">
              {START.map(([title, body]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
          </Heading>
        </div>
      </section>

      <section className="section section-compact">
        <div className="container">
          <Heading large eyebrow="Is it for you?" title={<>A good fit, <Accent>or not yet?</Accent></>}>
            <div className="two-lists">
              <List title="A good fit if you" items={FIT} />
              <List title="Not the right choice yet if you" items={NOT_YET} />
            </div>
          </Heading>
        </div>
      </section>

      <section className="section closing">
        <div className="container">
          <h2 className="kw-h1" data-bare>Your device. Your data. <Accent>Your choice.</Accent></h2>
          <a className="kw-btn" href="downloads.html">See the downloads</a>
        </div>
      </section>
    </Shell>
  );
}
