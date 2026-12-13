import { Link } from 'react-router-dom';
import PageMetadata from './PageMetadata';

export default function AboutPage() {
  return (
    <article
      className="app-page-panel editorial-home mx-auto w-full max-w-4xl space-y-12"
      aria-labelledby="about-heading"
    >
      <PageMetadata
        title="About Core Values · A borrowed deck of cards"
        description="A borrowed deck of cards led to Core Values, a tool for sorting values and returning to the priorities you choose."
        path="/about"
      />

      <header className="space-y-4">
        <h1 id="about-heading" className="max-w-[18ch] text-4xl sm:text-5xl lg:text-6xl">
          It started with a borrowed deck of cards.
        </h1>
        <p className="page-intro max-w-[70ch]">
          The exercise helped me name what mattered and made me want a way to return to it.
        </p>
        <div className="max-w-[70ch] space-y-4 text-lg leading-relaxed">
          <p>
            While working with a coach, I used a deck of cards to identify my core values. I found the exercise useful,
            but the cards belonged to her, so I had to return them. I wanted a way to revisit those choices as life
            changed. That became the starting point for Core Values.
          </p>
          <p>I later decided to share the tool in case it could help others reflect on what matters to them.</p>
        </div>
      </header>

      <section
        className="max-w-[70ch] space-y-4 border-t border-[var(--editorial-line)] pt-8"
        aria-labelledby="what-you-can-do"
      >
        <h2 id="what-you-can-do" className="text-3xl sm:text-4xl">
          Sort and reflect on your values
        </h2>
        <p className="leading-relaxed">
          Sort the cards by how much each value matters to you. As you narrow down your choices, you can add notes about
          why you kept certain values and come back to them later.
        </p>
        <p className="leading-relaxed">
          Say you’re weighing up two jobs. If time with family is one of your core values, you might ask what a normal
          week would look like in each role.
        </p>
        <p className="leading-relaxed">
          <Link to="/exercise" className="editorial-text-link">
            Try the values exercise
          </Link>
        </p>
      </section>

      <section
        className="max-w-[70ch] space-y-4 border-t border-[var(--editorial-line)] pt-8"
        aria-labelledby="conversation-heading"
      >
        <h2 id="conversation-heading" className="text-3xl sm:text-4xl">
          Talk through what matters
        </h2>
        <p className="leading-relaxed">
          If you’re working with a coach, bring the values you picked and talk through why they matter to you. If you’re
          doing the exercise with your team, there’s a separate set of cards to help you discuss what matters at work
          and agree on the values you want to guide how you work together.
        </p>
      </section>

      <section
        className="max-w-[70ch] space-y-4 border-t border-[var(--editorial-line)] pt-8"
        aria-labelledby="values-story"
      >
        <h2 id="values-story" className="text-3xl sm:text-4xl">
          One more story about values
        </h2>
        <p className="leading-relaxed">
          When I started my{' '}
          <a
            href="https://www.linkedin.com/in/dan-hibbert-8516492/"
            target="_blank"
            rel="noreferrer"
            className="editorial-text-link"
          >
            new job in 2025
          </a>
          , I met a chap I now really enjoy hanging out with. He helps me fix stuff and we chat about all sorts whilst
          we’re doing that.
        </p>
        <p className="leading-relaxed">
          When I met his wife, we got talking about core values. I asked if she had a couple of examples I could share
          here. She went through two years of her writing and{' '}
          <a
            href="https://practicallyexistential.substack.com/p/recent-reader-request"
            target="_blank"
            rel="noreferrer"
            className="editorial-text-link"
          >
            put together a reading list on Practically Existential
          </a>
          .
        </p>
        <p className="leading-relaxed">
          I recommend you get a cup of tea, sit down in a comfy chair and lock in. You will think!
        </p>
      </section>
    </article>
  );
}
