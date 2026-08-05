# LeKeMa-web-app

Minimal Node + Express web app serving a static frontend.

Run instructions:

1. Install dependencies

```bash
npm install
```

2. Start the server

```bash
npm start
```

3. Open http://localhost:3000 in your browser.

Files created:

- [package.json](package.json)
- [server.js](server.js)
- [public/index.html](public/index.html)

Converted to a Next.js app ready for Vercel deployment.

Run locally:

```bash
npm install
npm run dev
```

Deploy to Vercel:

1. Push this repo to GitHub.
2. Visit https://vercel.com and import the GitHub repo — Vercel detects Next.js automatically.

Notes:
- Authentication, leaderboard, and quizzes are implemented client-side for the demo using `localStorage`. For production, add a backend or database.

Files of interest:

- [pages/_app.js](pages/_app.js)
- [pages/index.js](pages/index.js)
- [pages/login.js](pages/login.js)
- [pages/lessons/[id].js](pages/lessons/[id].js)
- [pages/quiz/[id].js](pages/quiz/[id].js)
- [pages/leaderboard.js](pages/leaderboard.js)
- [locales/en.json](locales/en.json) — translations

