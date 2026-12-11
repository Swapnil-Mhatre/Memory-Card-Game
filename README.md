# Memory Card Game

A browser-based memory game built using React, TypeScript, and Vite. Twelve cards appear on the screen in a random order, and the player must click every card exactly once without repeating any.

## Links

Github Repository: https://github.com/Swapnil-Mhatre/Memory-Card-Game

Live Link: https://swapnil-mhatre.github.io/Memory-Card-Game/

## How to Play

1. Twelve cards appear on the screen in a random order.
2. Click a card and try to remember it.
3. The cards are shuffled after every click, so you need to keep track of which ones you have already picked.
4. If you click all 12 cards without clicking any card twice, **you win**.
5. If you click the same card twice, **you lose**.

## Features

* Twelve cards displayed in a random order
* Cards reshuffle after every click
* Win condition: click all cards once without repeating
* Lose condition: click any card twice

## Technologies Used

* React.js
* TypeScript
* Vite
* CSS 3
* Git & GitHub

## Project Structure

```
Memory-Card-Game/
│
├── src/
│   │
│   ├── components/
│   │   ├── CardLayout.tsx
│   │   ├── Gamegrid.tsx
│   │   └── Header.tsx
│   │
│   ├── utils/
│   │   └── helpers.ts
│   │
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Getting Started

* Clone the Repository

```
git clone https://github.com/Swapnil-Mhatre/Memory-Card-Game.git
```

* Navigate to the project

```
cd Memory-Card-Game
```

* Install dependencies

```
npm install
```

* Run the Project

```
npm run dev
```

## Future Improvements

* Add difficulty levels with a different number of cards
* Store the best score using local storage
* Improve accessibility

## What I Learned

This project helped me practice:

* Building reusable React components
* Managing application state with hooks
* Using TypeScript for type safety
* Writing helper functions such as shuffling logic
* Handling events and game logic

## Author

Swapnil Mhatre