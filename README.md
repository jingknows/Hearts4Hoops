# Hearts 4 Hoops: 2v2 Basketball Tournament Website

The website for Hearts 4 Hoops (18–19 November 2026, Secondary Basketball Court),
built with **Vite + React** and published for free with **GitHub Pages**.

It has three pages:

| Page | File | What's on it |
| --- | --- | --- |
| Home | `index.html` | How it worked, the teams, group tables, knockout bracket, champions |
| Registration | `register.html` | The Google Form teams used to sign up, embedded in the page |
| Gallery | `gallery.html` | Every photo and video in `Hearts4hoops Photos/`, plus any YouTube links, with a full-screen viewer |

## 1. Run it on your computer

You need [Node.js](https://nodejs.org) (version 20 or newer) and [Git](https://git-scm.com).

```bash
cd hearts-4-hoops
npm install       # downloads React, Vite and the photo resizer (first time only)
npm run dev       # starts a local server, open the link it prints
```

The page reloads by itself every time you save a file. Press `Ctrl + C` to stop.

## 2. Update the content

All the tournament details are in **`src/data/tournament.js`**:

| What | Where in the file |
| --- | --- |
| Name, dates, time, venue, Google Form link | `tournament` |
| "How it worked" | `format` |
| Teams and captains | `teams` |
| Day 1 group games and scores | `groups` |
| Semi-final and final scores | `knockout` |
| YouTube videos for the gallery | `youtubeVideos` |

Group tables, the semi-final match-ups, the final and the champion are all
**worked out from the scores**. For example, the final is
`final: { scoreA: 8, scoreB: 2 }` (`scoreA` is Cranes, `scoreB` is Just Noobs),
which is how the site knows Cranes are the champions. Change a score and every
table and the bracket update by themselves.

Colours and fonts are at the top of `src/styles.css`.

## 3. Add photos and videos

Put photos and videos in the **`Hearts4hoops Photos`** folder (next to
`package.json`), then commit and push. They appear on the Gallery page
automatically, in file-name order.

- **Photos can go in straight from your phone.** When the site builds, each one
  is turned the right way up, shrunk to at most 1600 px and has its location
  data removed (your originals in the folder aren't changed). Use JPG, not HEIC.
- **Videos** are used as they are: keep them short and under 50 MB, as .mp4.
  **GitHub refuses any file over 100 MB.**
- For long or large videos, upload them to YouTube (Unlisted is fine) and paste
  the links into `youtubeVideos` in `src/data/tournament.js`.

Only post photos and videos of people who are happy to be on a public website.

## 4. Put it on GitHub

1. Create a new **empty** repository on github.com (no README), e.g. `hearts-4-hoops`.
2. In the project folder run:

   ```bash
   git init
   git add .
   git commit -m "First version of Hearts 4 Hoops site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/hearts-4-hoops.git
   git push -u origin main
   ```

## 5. Publish it with GitHub Pages

1. On GitHub, open your repository → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Open the **Actions** tab. The "Deploy to GitHub Pages" workflow runs on
   every push to `main` (run it by hand the first time if it hasn't started).
4. When it finishes, the site is live at
   `https://YOUR-USERNAME.github.io/hearts-4-hoops/`.

After that, every `git push` republishes the site, including new photos, videos and scores.

## Project structure

```
├── .github/workflows/deploy.yml   # builds and publishes to GitHub Pages
├── index.html                     # Home page
├── register.html                  # Registration page
├── gallery.html                   # Gallery page
├── Hearts4hoops Photos/           # ← put photos and videos here
├── public/favicon.svg
├── src/
│   ├── data/tournament.js         # ← edit this
│   ├── data/results.js            # works out standings and the bracket
│   ├── components/                # one file per page or section
│   ├── main.jsx                   # picks which page to show
│   └── styles.css
├── package.json
└── vite.config.js                 # lists the three pages, resizes photos
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development server with live reload |
| `npm run build` | Builds the finished site into `dist/` |
| `npm run preview` | Serves the built `dist/` folder to check it before pushing |
