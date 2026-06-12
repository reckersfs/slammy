# SLAMMY

Tic-tac-toe with attitude. A browser-based game featuring an aggressive AI opponent, hostile trash talk, and a neon-dark arcade aesthetic.

## Setup

### Prerequisites

1. **Install Node.js** (version 18 or higher)
   - Download from https://nodejs.org — pick the "LTS" version
   - After installing, verify it works by opening a terminal and running:
     ```bash
     node --version
     ```
     You should see something like `v20.x.x` or higher.

2. **Install Yarn** (the package manager this project uses)
   ```bash
   corepack enable
   ```
   This activates Yarn since it ships with Node.js. No separate install needed.

### Install Dependencies

Open a terminal, navigate to the project folder, and run:

```bash
cd slammy
yarn install
```

This downloads all the libraries the app needs. It may take a minute the first time.

### Run the App (Development Mode)

```bash
yarn dev
```

You'll see output like:

```
▲ Next.js 16.x.x (Turbopack)
- Local: http://localhost:3000
✓ Ready in 200ms
```

Open your browser and go to **http://localhost:3000**. The game is now running.

To stop the server, press `Ctrl + C` in the terminal.

### Build for Production

If you want to create an optimized version (for deploying to a real server):

```bash
yarn build
yarn start
```

`yarn build` compiles everything into an optimized bundle. `yarn start` serves it on http://localhost:3000.

## How It Works

### Game Modes

- **2 Player** — Pass-and-play on the same screen. Players alternate as X and O.
- **VS AI** — Play as X against an AI opponent (O). The AI uses the minimax algorithm with alpha-beta pruning but is hardcoded to avoid the center square unless it's the only remaining move — so it can be beaten with the right strategy.

### Trash Talk

A commentary system fires off hostile one-liners in response to game events:

- Opening moves (center, corner, edge picks)
- AI blocking a win attempt
- Wins, losses, draws
- Taking too long (>3 seconds triggers impatience)
- Random mid-game taunts

Lines are randomized and never repeat consecutively.

### Tech Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — SVG draw animations for X/O marks, spring transitions, particle effects on wins

### Project Structure

```
app/
  layout.tsx        — Root layout, global styles
  page.tsx          — Home screen (mode selection)
  globals.css       — Background mesh, glassmorphism, glow utilities
  game/
    page.tsx        — Game screen (board, scores, trash talk, result modal)

components/
  board.tsx         — 3x3 grid with glowing grid lines
  cell.tsx          — Individual cell with animated SVG X/O marks
  score-board.tsx   — Turn indicator and score tracker
  result-modal.tsx  — Win/draw overlay with particle burst
  trash-talk.tsx    — Animated trash talk banner

lib/
  game-logic.ts    — Board state, win/draw detection, move helpers
  ai.ts            — Minimax with alpha-beta pruning (center-avoidant)
  trash-talk.ts    — Categorized trash talk lines and event-based selection
```
