# Tic Tac Toe Challenge

A two-player Tic Tac Toe game in plain HTML, SCSS and vanilla JavaScript (ES modules). There's no framework and no bundler. The only build step is compiling SCSS to CSS.

https://milanla.github.io/rc-tic-tac-toe/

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
