import { format, teams } from '../data/tournament.js';
import Hero from './Hero.jsx';
import Results from './Results.jsx';
import { Footer } from './Layout.jsx';

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Hero />
      <main id="main">
        <section className="section" id="format" aria-labelledby="format-title">
          <div className="wrap">
            <h2 id="format-title">How it worked</h2>
            <dl className="format-list">
              {format.map((item) => (
                <div className="format-item" key={item.term}>
                  <dt>{item.term}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section section-alt" id="teams" aria-labelledby="teams-title">
          <div className="wrap">
            <h2 id="teams-title">The teams</h2>
            <ul className="team-grid">
              {teams.map((t) => (
                <li key={t.name}>
                  <span className="team-name">{t.name}</span>
                  <span className="team-captain">Captain: {t.captain}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Results />
      </main>
      <Footer />
    </>
  );
}
