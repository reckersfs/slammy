# SLAMMY

Tic-tac-toe with attitude. A browser-based game featuring an aggressive AI opponent, hostile trash talk, and a neon-dark arcade aesthetic.

## Setup

Requires Node.js 18+ and Yarn 4.

```bash
yarn install
yarn dev
```

Open `http://localhost:3000` in your browser.

### Build for production

```bash
yarn build
yarn start
```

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
