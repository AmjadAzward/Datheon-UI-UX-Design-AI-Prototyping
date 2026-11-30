# Tidefall Arcade

<div align="center">

<h1>TIDEFALL ARCADE</h1>

### A colorful ocean-themed mini-game collection built with React.

Explore a collection of strategy, arcade, and puzzle games set in a vibrant ocean-inspired world. Build islands, chase high scores, solve puzzles, and compete for the top spot on your local leaderboard.

<br />

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=20232A)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?style=for-the-badge&logo=javascript&logoColor=20232A)
![Responsive](https://img.shields.io/badge/Responsive-Desktop%20%26%20Mobile-22C55E?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-In%20Development-F59E0B?style=for-the-badge)

</div>

---

## About the Project

Tidefall Arcade is a browser-based mini-game platform featuring colorful ocean-inspired visuals, interactive gameplay, player profiles, score tracking, and a leaderboard.

Players can explore different game modes, read instructions before starting, improve their scores, and enjoy a collection of quick and engaging games.

The project is designed to provide a smooth experience across desktop and mobile devices.

---

## Games

| Game | Genre | Description |
|---|---|---|
| Island Survival | Strategy | Build an island settlement, collect resources, manage buildings, and survive the rising tide. |
| Reef Rush | Arcade | Catch sea creatures, collect points, and avoid penalty targets before the timer runs out. |
| Lighthouse Memory | Puzzle | Match ocean-themed cards while minimizing moves and maximizing your score. |

---

## Features

### Gameplay

- Multiple game modes in one arcade platform
- Game instructions displayed before starting
- Island-building survival gameplay
- Resource collection and building management
- Random events and missions
- Timed arcade challenges
- Memory-based puzzle gameplay

### Player System

- Player name and profile customization
- Score tracking for individual games
- Local leaderboard and ranking system
- Personal score records
- Saved game progress

### User Interface

- Colorful ocean-inspired design
- Modern game selection dashboard
- Interactive game cards
- Custom browser branding and favicon
- Responsive desktop and mobile layouts
- Clear game instructions and message dialogs

### Technical Features

- React component-based architecture
- Vite development environment
- Browser Local Storage for saving data
- Fast development with Hot Module Replacement
- Optimized production build

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | User interface and components |
| JavaScript ES2022 | Game logic and interactivity |
| Vite 6 | Development server and build tool |
| CSS | Styling, layouts, animations, and responsiveness |
| Local Storage | Persistent browser-based player data |

---

## Getting Started

Follow these instructions to run Tidefall Arcade locally.

### Prerequisites

Install the following before starting:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/) (recommended)

### Installation

Clone the repository:

```bash
git clone https://github.com/AmjadAzward/tidefall-arcade.git
```

Navigate into the project directory:

```bash
cd tidefall-arcade
```

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Create an optimized production build |
| `npm run preview` | Preview the production build locally |

---

## Project Structure

```text
tidefall-arcade/
├── public/
│   ├── tidefall-icon.svg
│   ├── favicon-32.png
│   ├── apple-touch-icon.png
│   └── apple-touch-icon.svg
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── style.css
├── index.html
├── package.json
└── README.md
```

---

## Score System and Data Storage

Tidefall Arcade currently stores player profiles, scores, leaderboard entries, and game progress locally in the browser using Local Storage.

This means:

- Scores remain available when reopening the game in the same browser.
- Data is specific to the browser and device.
- Scores are not synchronized between devices.
- The leaderboard is local and is not yet a global online ranking system.

A future version may introduce online accounts, cloud saves, multiplayer functionality, and a global leaderboard.

---

## Production Build

To generate the optimized production version:

```bash
npm run build
```

The production files will be generated in:

```text
dist/
```

Preview the production build locally:

```bash
npm run preview
```

---

## Deployment

Tidefall Arcade can be deployed using static hosting services such as:

- [GitHub Pages](https://pages.github.com/)
- [Vercel](https://vercel.com/)
- [Netlify](https://www.netlify.com/)

Build the project first, then configure your hosting provider to deploy the generated `dist` directory.

---

## Contributing

Contributions, ideas, bug reports, gameplay improvements, and new game concepts are welcome.

To contribute:

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Test your changes locally.
5. Submit a pull request.

---

## Roadmap

- [ ] Add more mini-games
- [ ] Introduce achievements and rewards
- [ ] Expand island-building mechanics
- [ ] Add more player progression features
- [ ] Improve animations and sound effects
- [ ] Implement online profiles
- [ ] Add global leaderboards
- [ ] Introduce multiplayer challenges

---

## License

No license has been selected yet.

A license should be added before permitting reuse, modification, or redistribution of the project.

---

<div align="center">

### Build. Survive. Play Again.

**Tidefall Arcade**

A browser-game project built for creativity, learning, experimentation, and fun.

</div>
