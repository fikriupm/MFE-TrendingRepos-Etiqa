# Trending GitHub Repos (React)

This small React app lists the most-starred GitHub repositories created within the last 10 days. It was built for a coding challenge and includes a responsive UI, infinite scrolling, date selection, and dark mode.

## Features

- Infinite scroll: scroll near the bottom to load more results (with a "Load more" fallback button).
- Select the "current" date (defaults to today) — the app will show repos created in the 10 days prior to that date.
- Dark / light theme toggle (persisted to localStorage).
- Repo cards show name, description, star count, owner avatar/username, primary language, and creation time (short "time ago").
- Skeleton placeholders while loading additional pages and accessible loading/error UI.

## Quick start

1. Install dependencies:

```powershell
npm install
```

2. Run the dev server:

```powershell
npm start
```

Open http://localhost:3000 in your browser.

## How to use

- The header contains a date picker (defaults to today). Choose a date to see the most-starred repos created in the 10 days before that date.
- Click the Refresh button to reset the date to today and reload the latest results.
- Toggle the theme with the sun/moon button — the preference is saved.
- Scroll down to trigger infinite loading. If automatic loading misbehaves, use the "Load more" button.

## Live demo

The app is deployed on Netlify: https://etiqa-mfe-githubrepos.netlify.app/

## Developer notes

- The GitHub API endpoint used is: `https://api.github.com/search/repositories?q=created:>YYYY-MM-DD&sort=stars&order=desc&page=N&per_page=30`.
- To avoid duplicate parallel requests the project includes a small in-flight dedupe in `src/services/githubApi.js`.
- Dark mode uses Tailwind's `class` strategy; toggling adds/removes the `dark` class on `<html>`.

## Possible improvements

- Use React Query or SWR for caching, retries, and background refetching.
- Add more accessible controls for filtering (language, minimum stars).
- Add unit/integration tests for core flows.

## License & credits

- Bootstrapped with Create React App.
- Icons: lucide-react. Tailwind CSS for styling.
