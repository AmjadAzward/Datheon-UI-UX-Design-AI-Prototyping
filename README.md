<div align="center"> <h1 style="color:#16b8a6">TIDEFALL ARCADE</h1> <p><strong>A colorful ocean-themed mini-game collection built with React.</strong></p> <p> <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=20232A" alt="React 18" /> <img src="https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 6" /> <img src="https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?style=for-the-badge&logo=javascript&logoColor=20232A" alt="JavaScript" /> <img src="https://img.shields.io/badge/Responsive-Desktop%20%26%20Mobile-22C55E?style=for-the-badge" alt="Responsive" /> </p> </div>
About
Tidefall Arcade is a small browser-based arcade with ocean-inspired visuals, quick games, a local player profile, score tracking, and a leaderboard saved in the browser. Choose a game, read its guide, and jump in.

Games
Game	Genre	Description
Island Survival	Strategy	Build an island settlement, gather resources, manage structures, and survive the rising tide.
Reef Rush	Arcade	Score points by tapping sea creatures before the round timer runs out. Avoid penalty targets.
Lighthouse Memory	Puzzle	Match sea-themed cards in as few turns as possible.
Features
Game selection hub with a guide shown before each game
Player name/profile field
Local leaderboard and score records
Island-building survival game with resources, structures, events, missions, and progression
Quick arcade round and memory puzzle
Responsive layout for desktop and mobile screens
Browser-based saving with local storage
Tidefall favicon and browser branding
React components with Vite development server and production build
Tech Stack
React 18
JavaScript
Vite 6
CSS
Browser Local Storage
Run Locally
Requirements
Install Node.js (includes npm).

Setup
# Clone the repository after publishing it to GitHub
 git clone https://github.com/YOUR-USERNAME/tidefall-arcade.git
cd tidefall-arcade

# Install packages
npm install

# Start the local development server
npm run dev
Open the local URL printed by Vite, usually http://localhost:5173.

Available Scripts
Command	Purpose
npm run dev	Start the development server with hot reload
npm run build	Build the production version into dist/
npm run preview	Preview the production build locally
Project Structure
tidefall/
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
Scores and Data
Player names, scores, and game progress are stored locally in the browser using Local Storage. This version does not have server accounts or a shared online leaderboard. Data may not transfer between browsers or devices.

Publish on GitHub
Create a new repository on GitHub. Suggested name: tidefall-arcade.
Keep the repository empty when creating it (do not add another README or license if you already have this project folder).
From the project folder, open a terminal and run:
 git init
 git add .
 git commit -m "Initial commit: Tidefall Arcade"
 git branch -M main
 git remote add origin https://github.com/YOUR-USERNAME/tidefall-arcade.git
 git push -u origin main
Replace YOUR-USERNAME with your GitHub username. GitHub may ask you to sign in or authenticate before the push completes.

Production Build
npm run build
The optimized website is generated in the dist/ directory. You can deploy this static build using GitHub Pages, Netlify, or Vercel.

Contributing
Ideas, bug reports, gameplay balancing, UI improvements, and new mini-games are welcome. Open an issue or submit a pull request.

License
No license has been selected yet. Add a license file before allowing reuse or redistribution of this project.

<div align="center"> <p><strong>Build. Survive. Play again.</strong></p> <p>Made as a browser-game project for learning, experimentation, and fun.</p> </div>




