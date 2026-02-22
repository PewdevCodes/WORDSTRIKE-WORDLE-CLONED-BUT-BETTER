# WordStrike

A strategic word-guessing game built with React. Takes the classic 5-letter word puzzle format and adds modifiers, progression, and a modern UI on top of it.

## What is this

You get 6 tries to guess a 5-letter word. Green = right letter, right spot. Yellow = right letter, wrong spot. Gray = not in the word. Standard Wordle rules.

What's different here is the modifier system and the meta-game layer around it.

### Modifiers

- **Blind Mode** — tile colors stay hidden until your last guess. You're typing blind and relying on memory. Gives 1.5x XP.
- **Echo Mode** — correctly placed letters from previous guesses "ghost" into empty rows as hints. 1.3x XP.
- **Hardcore Mode** — no backspace. Every letter you type is permanent. 2x XP.

Modifiers unlock as you level up. You can stack them.

### Progression

Every game earns XP. Winning gives more, and finishing in fewer guesses gives a speed bonus. XP accumulates across sessions (saved in localStorage) and unlocks:

- New modifiers at certain levels
- Cosmetic themes (Neon Pulse, Deep Ocean, Ember Forge, etc.)
- Achievement badges for milestones (first win, streaks, blind wins)

There's also a daily streak tracker.

### Multiplayer Lobby (Preview)

The lobby UI is built out — room codes, player cards, ready indicators, mode selection. The backend isn't wired up yet, but the interface is ready for when it is.

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Framer Motion (animations)
- Lucide React (icons)
- Axios (word fetching from Datamuse API)

## Project Structure

```
src/
├── components/       # all UI components
│   ├── GameBoard.jsx       # the 6-row word grid
│   ├── GameLayout.jsx      # in-game screen wrapper
│   ├── Keyboard.jsx        # on-screen + physical keyboard input
│   ├── LetterTile.jsx      # individual tile with flip animations
│   ├── WordRow.jsx         # single row of 5 tiles
│   ├── TopBar.jsx          # profile, XP bar, stats
│   ├── ModifierPanel.jsx   # modifier selection cards
│   ├── ProgressionPanel.jsx # full profile/themes/achievements modal
│   ├── MenuScreen.jsx      # main menu
│   ├── MatchSummary.jsx    # post-game results overlay
│   └── LobbyScreen.jsx     # multiplayer lobby (preview)
├── state/
│   ├── GameContext.jsx     # React context provider
│   ├── gameReducer.js      # game state reducer
│   └── progressionReducer.js # XP, levels, themes, streaks
├── hooks/
│   ├── useGameLogic.js     # game actions (type, delete, submit, new game)
│   └── useKeyboard.js      # letter state computation for keyboard colors
├── modifiers/
│   └── modifierRegistry.js # modifier definitions and unlock logic
├── utils/
│   ├── wordService.js      # fetches random 5-letter words
│   ├── xpCalculator.js     # XP math, level thresholds
│   └── themes.js           # theme color definitions
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Setup

```bash
npm install
npm run dev
```

Opens on `http://localhost:5173` (or next available port).

To build for production:

```bash
npm run build
npm run preview
```

## How the state works

Game logic is driven by two reducers exposed through a single React context:

- `gameReducer` handles the board, guesses, modifiers, and screen navigation
- `progressionReducer` handles XP, levels, themes, streaks, and achievements (persisted to localStorage)

Components are presentation-focused — they read from state and dispatch actions. No game logic lives in the UI layer.

## Notes

- Words come from the [Datamuse API](https://www.datamuse.com/api/). There's a fallback word list if the API is down.
- The multiplayer lobby is UI-only for now. No WebSocket or backend integration yet.
- Progression data lives in localStorage under the key `wordstrike_progression`.
- Themes are purely cosmetic — they change the color palette but don't affect gameplay.
