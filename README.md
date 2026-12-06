# Pokémon Memory Card Game

A memory game built with React. Click each Pokémon once. Click the same one twice and your score resets. Can you click all 12 without a repeat?


**Live demo:** https://dapper-rabanadas-d8e7ec.netlify.app/

## How to play

1. Twelve random Pokémon are shown on the board.
2. Click a Pokémon you haven't clicked yet to earn a point. The cards reshuffle after every click.
3. Click a Pokémon you've already clicked and your score resets to 0. Your best score is kept.
4. Click all 12 without a repeat to win, then press **Play again** for a fresh round.

## Features

- 12 random Pokémon fetched from [PokeAPI](https://pokeapi.co/) on each page load, using official artwork
- Current score and best score
- Cards reshuffle on mount and after every click (Fisher-Yates shuffle)
- Win detection with a play-again button
- Loading and error states for the API request
- Responsive grid that adapts from 2 to 6 columns
- Keyboard accessible: every card is a real `<button>` with a visible focus ring

## Built with

- [React](https://react.dev/) (hooks: `useState`, `useEffect`)
- [Vite](https://vite.dev/)
- Plain CSS with custom properties for the theme
- [PokeAPI](https://pokeapi.co/) for names and ids, and the [PokeAPI sprites repository](https://github.com/PokeAPI/sprites) for artwork


## How it works

- **State** lives in `App`: the list of Pokémon, the ids already clicked, the best score, and the loading and error flags. The current score is derived from the length of the clicked list instead of being stored separately, and so is the win condition.
- **Data flow:** `App` passes data down as props, and each `Card` reports clicks up through a callback.
- **Fetching:** a single request gets the first 1025 Pokémon. The list is shuffled, the first 12 are kept, and each entry's id is read from its url.
- **Effect cleanup:** an `ignore` flag stops an outdated request from overwriting newer state, which matters because React Strict Mode runs effects twice in development.


## Credits

Pokémon data and artwork come from [PokeAPI](https://pokeapi.co/). Pokémon and Pokémon character names are trademarks of Nintendo. This is a learning project and is not affiliated with Nintendo, Game Freak or The Pokémon Company.