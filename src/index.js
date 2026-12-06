import { initBoard, onReset, render } from "./ui.js"
import { initGame, makeMove } from "./game.js"

let state = initGame()
const jsConfetti = new JSConfetti()

const handleCellClick = (index) => {
	state = makeMove(state, index)
	render(state, jsConfetti)
}

const handleReset = () => {
	state = initGame()
	render(state, jsConfetti)
	jsConfetti.clearCanvas()
}

initBoard(handleCellClick)
onReset(handleReset)
render(state, jsConfetti)
