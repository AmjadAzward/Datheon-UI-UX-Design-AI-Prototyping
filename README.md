<div align="center">

# Tidefall Arcade

### A small world of ocean-themed games

Discover quick, thoughtful mini-games, play at your own pace, and keep your personal bests close.

[![Live demo](https://img.shields.io/badge/LIVE-DEMO-143B39?style=for-the-badge&logo=vercel&logoColor=white)](https://tidefall-arcade.vercel.app/)
[![React](https://img.shields.io/badge/React-18-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Built%20with-Vite-7657E8?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Repository](https://img.shields.io/badge/GitHub-Source-202832?style=for-the-badge&logo=github&logoColor=white)](https://github.com/AmjadAzward/Datheon-UI-UX-Design-AI-Prototyping)

<img src="./docs/images/tidefall-homepage-screenshot.png" alt="Desktop screenshot of Tidefall Arcade showing the navigation and ocean-island homepage hero" width="100%">

<sub>Desktop homepage screenshot captured from the live application.</sub>

</div>

## About the project

Tidefall Arcade is a responsive, ocean-themed mini-game collection and UX portfolio project. It explores how a small arcade can help players find a game, understand how to play, and return to their progress without requiring an account.

**Live application:** [tidefall-arcade.vercel.app](https://tidefall-arcade.vercel.app/)<br>
**Public repository:** [Datheon UI/UX Design and AI Prototyping](https://github.com/AmjadAzward/Datheon-UI-UX-Design-AI-Prototyping)

## What you can do

| Explore | Play | Track |
| --- | --- | --- |
| Browse the home page, game catalog, and game details | Play Island Survival, Reef Rush, and Lighthouse Memory | Keep a player name, personal scores, theme preference, and Island Survival progress in this browser |

The interface also includes responsive layouts, keyboard-focus styling, reduced-motion support, accessible control labels, a browser favicon, and an Apple touch icon.

## UX project materials

The repository includes planning and design documentation alongside the working interface:

- [UX case study](./docs/ux-case-study.md): problem framing, design hypotheses, interview plan, journey map, information architecture, navigation, validation plan, and limitations
- [Design system](./docs/design-system.md): color and typography tokens, layout, component states, light and dark themes, and accessibility notes
- [Ten low-fidelity wireframes](./docs/wireframes.html): grayscale screen studies for the core player journey

**Research integrity:** No participant interviews or usability sessions have been conducted. Research themes are hypotheses, not user-validated findings. The repository contains design-system documentation and wireframes, but not a finished Figma prototype or AI-generated asset set.

## Run locally

Requirements: Node.js 18 or newer and npm.

```bash
npm install
npm run dev
```

Vite prints the local URL, usually `http://localhost:5173`.

To create and preview a production build:

```bash
npm run build
npm run preview
```

## Deploy to Vercel

The project is configured for Vercel with [`vercel.json`](./vercel.json). Import the repository in Vercel and use:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist` |

The production site is live at [tidefall-arcade.vercel.app](https://tidefall-arcade.vercel.app/). It was deployed directly from local source; connect the GitHub repository in Vercel project settings to enable automatic deployments on push.

## Project structure

```text
tidefall/
├── docs/
│   ├── images/
│   │   └── tidefall-homepage-screenshot.png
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

Player name, scores, theme preference, and Island Survival progress are stored in browser `localStorage`. They stay on the current browser and device; they are not sent to a server, shared with other players, or synchronized. This prototype does not implement sign-in, user accounts, or a global leaderboard.

## Technology

React 18, Vite 6, JavaScript, CSS, and browser local storage.
