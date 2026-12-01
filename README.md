# Tidefall Arcade

A responsive ocean-themed mini-game arcade and UX portfolio project. Players can explore three games, read a quick guide, play, and review scores saved in their browser.

**Live demo:** [tidefall-arcade.vercel.app](https://tidefall-arcade.vercel.app/)

**Source repository:** [AmjadAzward/tidefall-arcade](https://github.com/AmjadAzward/tidefall-arcade)

The requested repository rename to `AmjadAzward/Datheon-UI-UX-Design-AI-Prototyping` is still pending.

## Project

**Design question:** How might a small arcade make it easy to discover a game, understand it before starting, and return to personal progress without requiring an account?

### Included

- Responsive home, game catalog, game details, gameplay, leaderboard, and player profile
- Three playable games: Island Survival, Reef Rush, and Lighthouse Memory
- Local player name, score history, and light/dark theme preference
- Responsive layouts, keyboard focus styling, reduced-motion support, and accessible control labels
- Browser favicon, PNG favicon, and Apple touch icon
- UX case study, design-system reference, and ten low-fidelity wireframes in `docs/`

### UX documents

- [UX case study](./docs/ux-case-study.md) — problem, design hypotheses, interview plan, journey, IA, navigation, validation plan, and limitations
- [Design system](./docs/design-system.md) — tokens, type, layout, component states, themes, and accessibility notes
- [Wireframes](./docs/wireframes.html) — ten grayscale screen studies

**Research integrity:** No participant interviews or usability sessions have been conducted for this repository. Research themes are labeled as hypotheses, and usability results are not claimed. A Figma file is not included; the design-system reference and wireframes are repository deliverables.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Vite prints the local URL, usually `http://localhost:5173`.

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Deploy to Vercel

The project is configured for Vercel with `vercel.json`. Import the GitHub repository in Vercel, keep the default Vite build settings, and deploy. Vercel should use:

- Build command: `npm run build`
- Output directory: `dist`

The production deployment is live at [tidefall-arcade.vercel.app](https://tidefall-arcade.vercel.app/). The Vercel project was deployed directly from the local source; Git-based automatic deployments can be connected after the repository rename.

## Project structure

```text
tidefall/
├── docs/
│   ├── design-system.md
│   ├── ux-case-study.md
│   └── wireframes.html
├── public/                 # Browser and touch icons
├── src/
│   ├── App.jsx             # Arcade screens, game logic, and local player flow
│   ├── main.jsx
│   └── style.css           # Responsive design system and application styles
├── index.html
├── package.json
└── vercel.json
```

## Data and privacy

Player name, scores, theme preference, and Island Survival progress use browser `localStorage`. They are specific to the current browser and device; they are not sent to a server, shared with other players, or synchronized. This prototype does not implement sign-in, user accounts, or a global leaderboard.

## Technology

React 18 · Vite 6 · JavaScript · CSS · browser local storage
