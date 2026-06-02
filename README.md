# Srijau — Green Jobs (Vite + React)

A deployable Vite + React build of the Srijau "Karier hijau, masa depanmu"
prototype (DeCarbonHub by Srijau design system).

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build
```

## Deploy to Vercel

1. Push this folder to a Git repo (GitHub/GitLab/Bitbucket).
2. In Vercel: **New Project → Import** the repo.
3. Vercel auto-detects the framework as **Vite**. Defaults are correct:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy.

Or from the CLI, inside this folder:

```bash
npm i -g vercel
vercel
```

## How it's wired (read before refactoring)

The original prototype ran under an in-browser Babel runtime where **all files
shared one global scope** — React and its hooks were globals, and every file
hung its exports off `window`. To keep that contract intact without rewriting
thousands of lines, the conversion does the following:

- **`src/globals.js`** publishes `React` and its hooks (`useState`, `useEffect`,
  …) onto `window`. It is imported **first** in `main.jsx`, so every later file
  sees them as globals.
- **`src/main.jsx`** imports each prototype file in the original load order.
  Each file runs for its side effect: defining components/data and assigning
  them to `window` (e.g. `window.App`, `window.STORIES`).
- **`vite.config.js`** uses the classic JSX transform (`React.createElement`),
  matching the original Babel setup, so no per-file `import React` is needed.
- **`index.html`** keeps two CDN dependencies the prototype relies on:
  - **Tailwind CDN** — the UI uses Tailwind utility classes (incl. arbitrary
    values), rendered by Tailwind's in-browser JIT.
  - **Lucide UMD** — `components.jsx` contains a "Lucide-as-React" shim that
    reads icon data from the global `window.lucide`.

### Files

```
vite-app/
├── index.html            # Vite HTML entry (CDN: Tailwind + Lucide, fonts)
├── package.json
├── vite.config.js        # classic JSX transform
├── vercel.json
├── .gitignore
└── src/
    ├── globals.js         # publishes React + hooks to window (imported first)
    ├── main.jsx           # entry: imports modules in order, renders <App/>
    ├── styles.css         # design-system tokens + component CSS (synced from root)
    ├── tweaks-panel.jsx   # in-app Tweaks panel
    ├── data.jsx           # mock data, tiers, articles, i18n dictionaries
    ├── components.jsx     # UI primitives + Lucide shim + i18n helpers
    ├── impact.jsx         # impact-measurement + methodology pages
    ├── screens.jsx        # core app screens (Beranda, story, profile)
    ├── bidang.jsx         # green-field explainer pages + "Belajar bidang" row
    ├── insight.jsx        # Insight hub + /insight list + article reader
    ├── expertshare.jsx    # Research Share (Reset Trend) content + reader
    ├── journey_layers.jsx # progressive-disclosure layers (result reveal → quiet beranda)
    ├── landing.jsx        # marketing landing page
    ├── tiers.jsx          # tier comparison + paywall
    ├── journey2.jsx       # matchmaking + results/validation
    ├── assist.jsx         # career assistant, CV builder, mock interview
    ├── mentor.jsx         # mentor match, sessions, referral, payment
    ├── ops.jsx            # operations / value-stream analysis
    ├── survey.jsx         # pre-pilot survey flow
    ├── mentor_raport.jsx  # mentor rapport / session report
    ├── ecopulse.jsx       # EcoPulse signal strip + hub
    └── app.jsx            # root component (publishes window.App)
```

> The import **order** in `main.jsx` mirrors the `<script>` order in the root
> `Srijau Green Jobs.html` exactly. If you add a file, register it in both
> places at the same position, and re-sync `styles.css` from the root's main
> `<style>` block on any CSS change.

> **Note on production polish:** Tailwind CDN prints a console notice that it's
> intended for development. It works fine on Vercel, but for a fully optimized
> build you can later migrate to the Tailwind PostCSS/Vite plugin and a real
> config. Same for Lucide — the shim can be swapped for the `lucide-react`
> package. Neither is required to deploy.
