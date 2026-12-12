// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update the site.
//  Every page (home, registration, photos) reads from here.
//  Standings, semi-final match-ups and the champion are worked
//  out automatically from the scores you type in.
// ─────────────────────────────────────────────────────────────

export const tournament = {
  name: 'Hearts 4 Hoops',
  format: '2v2',
  year: '2026',
  dates: 'Wednesday 18 and Thursday 19 November 2026',
  shortDates: '18–19 November 2026',
  day1: 'Wednesday 18 November',
  day2: 'Thursday 19 November',
  time: 'Lunchtime, 1:15–1:40',
  venue: 'Secondary Basketball Court',
  entryFee: 'Free',

  registrationForm:
    'https://docs.google.com/forms/d/e/1FAIpQLSdkLqrr7WGmFv3e8I96VKueWvvFYb6yg5X9ded998f9WOhcPA/viewform',

  // Google tag for analytics: a Google Tag Manager ID ("GTM-...") or a GA4
  // Measurement ID ("G-..."). Leave it empty to turn analytics off.
  googleAnalyticsId: 'G-56P2L1Z57N',
};

export const format = [
  { term: 'Games', detail: '7 minutes or first to 21 points, whichever comes first.' },
  { term: 'Groups', detail: 'Six teams split into two groups of three. Everyone plays everyone in their group on day 1.' },
  { term: 'Semi-finals', detail: 'The top two in each group go through. Group winners play the other group’s runner-up.' },
  { term: 'Final', detail: 'The two semi-final winners play for the title.' },
  { term: 'Entry', detail: 'Free for every team.' },
];

export const teams = [
  { name: 'Cranes', captain: 'Liam Pun' },
  { name: 'Just Noobs', captain: 'Sebastian Lai' },
  { name: 'Ethan + Jamieson', captain: 'Jamieson' },
  { name: 'Dragons', captain: 'Cyrus' },
  { name: 'H&F', captain: 'Henry + Francis' },
  { name: 'The soccer guys who came for fun', captain: 'Aaron Le' },
];

// Day 1: group games. scoreA belongs to team a, scoreB to team b.
export const groups = [
  {
    name: 'Group A',
    teams: ['Cranes', 'Just Noobs', 'Ethan + Jamieson'],
    games: [
      { time: '1:15', a: 'Cranes', b: 'Ethan + Jamieson', scoreA: 12, scoreB: 0 },
      { time: '1:23', a: 'Just Noobs', b: 'Cranes', scoreA: 4, scoreB: 12 },
      { time: '1:31', a: 'Ethan + Jamieson', b: 'Just Noobs', scoreA: 0, scoreB: 14 },
    ],
  },
  {
    name: 'Group B',
    teams: ['Dragons', 'H&F', 'The soccer guys who came for fun'],
    games: [
      { time: '1:15', a: 'Dragons', b: 'H&F', scoreA: 0, scoreB: 6 },
      { time: '1:23', a: 'H&F', b: 'The soccer guys who came for fun', scoreA: 6, scoreB: 5 },
      { time: '1:31', a: 'The soccer guys who came for fun', b: 'Dragons', scoreA: 2, scoreB: 0 },
    ],
  },
];

// Day 2. Teams are filled in from the group tables:
//   Semi-final 1: Group A winner (a) vs Group B runner-up (b)
//   Semi-final 2: Group B winner (a) vs Group A runner-up (b)
// The final is between the two semi-final winners.
// Type in the scores; leave null for a game that hasn't been entered.
export const knockout = {
  semi1: { scoreA: 8, scoreB: 6 },
  semi2: { scoreA: 4, scoreB: 8 },
  final: { scoreA: 8, scoreB: 2 },
};

// Gallery videos hosted on YouTube (good for long or large videos).
// Paste the normal YouTube link for each one, e.g.
//   'https://www.youtube.com/watch?v=xxxxxxxxxxx',
//   'https://youtu.be/xxxxxxxxxxx',
// Short clips can go straight into the "Hearts4hoops Photos" folder instead.
export const youtubeVideos = [
];