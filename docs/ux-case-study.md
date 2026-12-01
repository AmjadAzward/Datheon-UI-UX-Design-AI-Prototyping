# Tidefall Arcade — UX case study

## Project snapshot

Tidefall Arcade is a responsive, browser-based collection of three short ocean-themed games. This project combines a working React prototype with the research and design artifacts that explain its experience.

**Live prototype:** [tidefall-arcade.vercel.app](https://tidefall-arcade.vercel.app/)

| | |
|---|---|
| **Brief** | Help players discover a mini-game, understand it before starting, play without friction, and keep track of their own progress. |
| **Audience** | People looking for a short, low-pressure game break on desktop or mobile. |
| **Scope** | Home, game discovery, game details, gameplay, personal scores, player profile, responsive layouts, and light/dark themes. |
| **Platform** | Responsive web; React and CSS prototype. |
| **Design status** | Implemented prototype; research assumptions and usability outcomes still need validation with real participants. |

## The problem

The original experience placed a player-name field, game choices, and a local scoreboard on one page. It worked as a game launcher, but gave each game little context and made it harder to understand the overall product, compare game types, or find a player's own history.

**Design question:** How might we make a small arcade feel easy to explore and rewarding to return to, without adding account setup or slowing down a quick play session?

## Research approach and integrity

No player interviews or moderated usability sessions were supplied with this project. The persona and findings below are explicitly **design hypotheses**, not observations or quotes from real research. They are a starting point for validation; they should not be presented as completed user research.

### Research plan

1. Interview 3–5 people who play casual or browser games.
2. Ask about how they choose a game, decide whether to start, and return to a game later.
3. Give participants the home, discovery, game-details, and score screens to explore.
4. Observe whether they can find a game, understand its rules, start a round, and locate their score without help.
5. Update the journey and interface based on observed behavior, then retest the changed flow.

### Interview prompts

1. Tell me about the last time you played a casual or browser game. What made you choose it?
2. Before starting a game you have not played, what do you want to know?
3. What makes you stop playing or leave a game?
4. How do you keep track of a personal best or decide whether to play again?
5. When would you use a phone instead of a desktop for a short game?

### Initial hypotheses to validate

- **H1 — Orientation:** Players may want a short description and clear game type before committing to a round.
- **H2 — Low friction:** A quick-play experience may be more approachable when a sign-in is not required.
- **H3 — Progress:** A visible personal score history may give players a reason to return.
- **H4 — Mobile clarity:** Large touch targets and a clear pause/leave action may matter more on small screens.

These are not research findings. Validate them before making claims about player preferences.

## Proto-persona hypothesis

### The in-between-moments player

**Context:** A person with a few spare minutes who wants a friendly, low-pressure activity rather than a long session.

**Needs**

- Quickly understand what each game asks them to do.
- Start playing without creating an account.
- Use the same basic flow on a phone or desktop.
- See a personal score or progress after a round.

**Potential friction**

- A game tile that does not explain the experience.
- Rules that appear only after a round begins.
- A score that disappears or is difficult to find.
- Controls that are too small for touch.

**Validation needed:** Confirm that this audience and these needs match actual players. This proto-persona is not based on a completed interview.

## User journey

| Stage | Player goal | Possible friction | Design response | Validation signal |
|---|---|---|---|---|
| Discover | Understand what Tidefall offers | A generic arcade page gives little orientation | A welcoming home page, clear game categories, and one-line descriptions | Player can describe the product after a quick scan |
| Choose | Find a game that fits the moment | Different game styles are hard to compare | Genre, pace, and difficulty are shown on game cards | Player selects a preferred game without prompting |
| Prepare | Learn the rules before committing | Rules are hidden or overly long | A concise detail page and numbered quick guide | Player can explain the basic objective before play |
| Play | Start and control a round | Unclear controls or no way to pause/leave | Large, direct controls; pause/leave actions; clear score and timer | Player starts and completes the core interaction unaided |
| Reflect | See a score and decide what next | Results are lost or buried | Local leaderboard, profile history, and replay action | Player can find their latest score and restart |

## Information architecture

```text
Tidefall Arcade
├── Home
│   ├── Featured games
│   ├── Island Survival feature
│   └── Personal-best preview
├── Explore
│   ├── All games
│   ├── Strategy
│   ├── Arcade
│   └── Puzzle
├── Game details
│   ├── Overview
│   ├── Pace and difficulty
│   ├── Quick guide
│   └── Play
├── Gameplay
│   ├── Island Survival
│   ├── Reef Rush
│   └── Lighthouse Memory
├── Leaderboard
│   └── Local scores
└── My profile
    ├── Player name
    ├── Score history
    └── Theme preference
```

Scores and the editable player name are stored locally in the current browser. There is no account service or cross-device sync.

## Navigation flow

```text
Home → Explore → Game details → Play → Result / saved score
  ├── Featured game ────────────┘
  ├── Personal-best preview → Leaderboard
  └── My profile → Recent scores → Leaderboard

Gameplay → Pause / leave confirmation → Resume or Arcade
```

## Low-fidelity wireframes

The ten grayscale wireframes are included in [wireframes.html](./wireframes.html). They describe:

1. Landing / home
2. Game catalog
3. Game details
4. Sign in
5. Sign up
6. Player dashboard
7. Gameplay
8. Pause menu
9. Leaderboard
10. Profile and settings

**Authentication note:** Sign-in and sign-up appear in the syllabus wireframe set, but the shipped prototype deliberately does not collect credentials or imply that accounts exist. The product currently uses a local player profile. Any account screens are concepts only and require a real backend, privacy review, and explicit product approval before implementation.

## Design decisions

### Make the first choice clear

Game cards expose genre, pace, difficulty, and a short description. The detail page provides a numbered guide before the player starts.

### Keep the experience low-friction

No account is required to play. A player name is optional, scores stay on-device, and the interface explains that storage limitation.

### Let each game feel distinct within one system

Shared typography, spacing, buttons, and navigation create consistency. Soft mint, coral, and lavender art fields help distinguish the strategy, arcade, and puzzle experiences.

### Support a quick exit and a return

Gameplay exposes pause or leave actions, while the local leaderboard and profile make saved progress discoverable.

### Prefer usable motion and contrast

Interactive states are visible, keyboard focus is styled, touch controls are generously sized, and reduced-motion preferences are respected.

## Prototype and implementation

The functional prototype is the application in `src/`. It includes:

- Responsive home and filtered game catalog
- Game detail pages with instructions
- Playable Island Survival, Reef Rush, and Lighthouse Memory
- Local leaderboard and editable player name
- Light/dark theme preference
- Local storage notices and confirmation dialogs
- Browser favicon and touch icon

The island illustration is built from CSS shapes and existing emoji artwork. No AI-generated image assets or external AI service are included in this repository; do not describe the current artwork as AI-generated.

## Usability test plan

Run a short, moderated test with 3–5 participants after recruiting real players. Ask each participant to:

1. Find a puzzle game they could play in a few minutes.
2. Explain the goal before starting.
3. Complete one round or make a few moves.
4. Pause or leave the session.
5. Find the score and explain where it is saved.

Record task completion, time to first play, misclicks, requests for help, and participant feedback. Initial prototype goals (to be assessed, not claimed as achieved):

- At least 4/5 participants find a game and reach its instructions without help.
- At least 4/5 can state the goal before starting.
- At least 4/5 can locate their score after a completed round.
- No participant mistakes local scores for a global or cross-device leaderboard.

**Results:** Not yet collected. Add anonymized observations and the design changes they motivate after conducting the sessions.

## Limitations and next steps

- Conduct and document actual interviews; replace hypotheses with attributed, anonymized themes.
- Test the prototype with keyboard-only and screen-reader users.
- Validate the mobile layout on physical devices.
- Decide whether account screens are in scope; do not add real authentication without backend and privacy requirements.
- Create or import the design tokens and components in Figma if the program requires a Figma deliverable. This repository includes implementation-aligned design documentation, not a Figma file.
- Add measured usability outcomes only after running the sessions.
