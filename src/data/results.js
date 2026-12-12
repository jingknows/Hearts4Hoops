// Works out standings and knockout match-ups from the scores in tournament.js.
// You shouldn't need to edit this file.
import { groups, knockout } from './tournament.js';

export const isPlayed = (g) => typeof g.scoreA === 'number' && typeof g.scoreB === 'number';

export function winnerOf(g) {
  if (!g.a || !g.b || !isPlayed(g) || g.scoreA === g.scoreB) return null;
  return g.scoreA > g.scoreB ? g.a : g.b;
}

// Ranked by wins, then points difference, then points scored.
export function standings(group) {
  const rows = Object.fromEntries(
    group.teams.map((t) => [t, { team: t, played: 0, won: 0, lost: 0, for: 0, against: 0 }])
  );
  for (const g of group.games) {
    if (!isPlayed(g)) continue;
    const a = rows[g.a];
    const b = rows[g.b];
    a.played++; b.played++;
    a.for += g.scoreA; a.against += g.scoreB;
    b.for += g.scoreB; b.against += g.scoreA;
    if (g.scoreA > g.scoreB) { a.won++; b.lost++; }
    else if (g.scoreB > g.scoreA) { b.won++; a.lost++; }
  }
  return Object.values(rows)
    .map((r) => ({ ...r, diff: r.for - r.against }))
    .sort((x, y) => y.won - x.won || y.diff - x.diff || y.for - x.for);
}

const groupDone = (group) => group.games.every(isPlayed);

export function knockoutGames() {
  const [groupA, groupB] = groups;
  const a = groupDone(groupA) ? standings(groupA) : [];
  const b = groupDone(groupB) ? standings(groupB) : [];

  const semi1 = { label: 'Semi-final 1', a: a[0]?.team, b: b[1]?.team, ...knockout.semi1 };
  const semi2 = { label: 'Semi-final 2', a: b[0]?.team, b: a[1]?.team, ...knockout.semi2 };
  const final = { label: 'Final', a: winnerOf(semi1), b: winnerOf(semi2), ...knockout.final };

  return { semi1, semi2, final, champion: winnerOf(final) };
}
