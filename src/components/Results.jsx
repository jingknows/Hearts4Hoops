import { groups, tournament } from '../data/tournament.js';
import { isPlayed, knockoutGames, standings, winnerOf } from '../data/results.js';

function GroupTable({ group }) {
  const rows = standings(group);
  return (
    <div className="group">
      <h3>{group.name}</h3>
      <table className="standings">
        <caption className="visually-hidden">{group.name} standings</caption>
        <thead>
          <tr>
            <th scope="col">Team</th>
            <th scope="col"><abbr title="Won">W</abbr></th>
            <th scope="col"><abbr title="Lost">L</abbr></th>
            <th scope="col"><abbr title="Points for">PF</abbr></th>
            <th scope="col"><abbr title="Points against">PA</abbr></th>
            <th scope="col"><abbr title="Points difference">+/−</abbr></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.team} className={i < 2 ? 'is-through' : undefined}>
              <th scope="row">{r.team}</th>
              <td>{r.won}</td>
              <td>{r.lost}</td>
              <td>{r.for}</td>
              <td>{r.against}</td>
              <td>{r.diff > 0 ? `+${r.diff}` : r.diff}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="game-list">
        {group.games.map((g) => (
          <li key={g.time}>
            <time>{g.time}</time>
            <Score g={g} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Score({ g }) {
  const w = winnerOf(g);
  return (
    <span className="score-line">
      <span className={w === g.a ? 'is-win' : undefined}>{g.a}</span>
      <span className="score">{isPlayed(g) ? `${g.scoreA}–${g.scoreB}` : 'v'}</span>
      <span className={w === g.b ? 'is-win' : undefined}>{g.b}</span>
    </span>
  );
}

function Match({ m }) {
  const w = winnerOf(m);
  const row = (team, score) => (
    <li className={`match-row${w && w === team ? ' is-winner' : ''}${w && w !== team ? ' is-out' : ''}`}>
      <span className="match-team">{team ?? 'To be decided'}</span>
      <span className="match-score">{isPlayed(m) ? score : ''}</span>
    </li>
  );
  return (
    <div className="match-wrap">
      <h4>{m.label}</h4>
      <ul className="match">
        {row(m.a, m.scoreA)}
        {row(m.b, m.scoreB)}
      </ul>
      {m.a && m.b && !isPlayed(m) && <p className="match-note">Score not entered yet</p>}
    </div>
  );
}

export default function Results() {
  const { semi1, semi2, final, champion } = knockoutGames();

  return (
    <section className="section" id="results" aria-labelledby="results-title">
      <div className="wrap">
        <h2 id="results-title">Results</h2>

        <h3 className="day-title">Day 1: group stage</h3>
        <p className="section-intro">
          {tournament.day1}. Both groups played at the same time.
          The top two teams in each group, shaded, went through to the semi-finals.
        </p>
        <div className="groups">
          {groups.map((g) => <GroupTable group={g} key={g.name} />)}
        </div>

        <h3 className="day-title">Day 2: knockouts</h3>
        <p className="section-intro">{tournament.day2}.</p>
        <div className="bracket" tabIndex={0} aria-label="Knockout bracket, scrolls sideways on small screens">
          <div className="round">
            <Match m={semi1} />
            <Match m={semi2} />
          </div>
          <div className="round round-centre">
            <Match m={final} />
          </div>
          <div className="round round-centre">
            <div className="match-wrap">
              <h4>Champions</h4>
              <p className={`champion${champion ? ' is-crowned' : ''}`}>
                {champion ?? 'Final score not entered yet'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
