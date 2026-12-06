# rc-tic-tac-toe

A two-player Tic Tac Toe game in plain HTML, SCSS and vanilla JavaScript (ES modules). There's no framework and no bundler. The only build step is compiling SCSS to CSS.

## Running it

ES modules don't load from `file://`, so serve the folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

To edit styles, run the Sass watcher in a second terminal. The page loads the compiled `styles/index.css`, not the `.scss` source.

```bash
npx sass --watch styles/index.scss styles/index.css
```

## How it's organized

```
index.html          page shell: status line, restart button, board container
src/game.js         game rules: pure functions, no DOM
src/ui.js           DOM only: builds the grid, draws state, reports clicks
src/index.js        wiring: owns the current state, connects UI events to game logic
styles/_colors.scss raw palette (SCSS variables)
styles/_tokens.scss design tokens (CSS custom properties) built from the palette
styles/index.scss   component styles, using only tokens
```

## How a move flows

```
click a cell → handleCellClick(index) → makeMove(state, index) → new state → render(state)
```

`index.js` is the only place that holds state. `game.js` decides what the next state is. `ui.js` draws whatever state it's given.

## State

```js
{
  board:         Array(9) of null | 'X' | 'O'   // row-major, index 0-8
  currentPlayer: 'X' | 'O'
  winner:        null | 'X' | 'O'
  winningLine:   null | [a, b, c]               // cell indices, used for highlighting
  isDraw:        boolean
}
```

```
0 | 1 | 2
3 | 4 | 5
6 | 7 | 8
```

## Design decisions

- **Rules and rendering are separate.** `game.js` never touches the DOM, and `ui.js` never decides a rule. The rules are easy to test, and a computer opponent can reuse them.
- **State is replaced, not mutated.** `makeMove` copies the board and returns a new state object, so the previous state is still there to compare against (for example, to detect "a win just happened") or to keep for undo.
- **Illegal moves are ignored.** A move on a taken cell, or after the game is over, returns the same state unchanged. Clicking a taken cell is normal user behavior, not an error, so the game simply doesn't respond. The UI doesn't have to block these moves, because `makeMove` checks them itself.
- **Wins are checked before draws.** A move that fills the last cell and completes a line is a win, not a draw.
- **The UI is redrawn from state on every change.** This is simpler than updating individual cells, and the screen can't get out of sync with the state.
- **Theming uses design tokens.** Colors, spacing and radii are CSS custom properties on `:root`. Components only reference tokens, so a new theme is just one block of overrides.

## What I'd add next

- A computer opponent: random move → take a win → block a win → prefer center and corners → minimax
- Score tracking across games, with the starting player alternating
- Undo and move history (easy, since every state is kept)
- A larger board (NxN, K-in-a-row) with generated win lines
- Keyboard play and better screen-reader labels
