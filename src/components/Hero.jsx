import { tournament, teams } from '../data/tournament.js';
import { knockoutGames } from '../data/results.js';
import { Nav } from './Layout.jsx';
import Court from './Court.jsx';

export default function Hero() {
  const { champion } = knockoutGames();

  return (
    <header className="hero">
      <Nav current="home" />

      <div className="hero-grid wrap">
        <div className="hero-copy">
          <h1>
            <span className="hero-name">{tournament.name}</span>
            <span className="hero-year">{tournament.format}</span>
          </h1>
          <p className="hero-tagline">
            {teams.length} teams, two lunchtimes on the {tournament.venue.toLowerCase()}.
          </p>

          <dl className="hero-facts">
            <div><dt>When</dt><dd>{tournament.shortDates}</dd></div>
            <div><dt>Time</dt><dd>{tournament.time}</dd></div>
            <div><dt>Where</dt><dd>{tournament.venue}</dd></div>
          </dl>

          {champion && (
            <p className="hero-champion">
              Champions: <strong>{champion}</strong>
            </p>
          )}

          <div className="hero-actions">
            <a className="button" href="#results">See the results</a>
            <a className="button button-ghost" href="./gallery.html">View the gallery</a>
          </div>
        </div>

        <div className="hero-court">
          <Court />
        </div>
      </div>
    </header>
  );
}
