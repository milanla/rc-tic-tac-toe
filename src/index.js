import { initBoard, onReset, render } from "./ui.js"
import { initGame, makeMove } from "./game.js"

let state = initGame()
const jsConfetti = typeof JSConfetti !== "undefined" ? new JSConfetti() : null

const handleCellClick = (index) => {
	state = makeMove(state, index)
	render(state)

	// Trigger confetti if there's a winner
	if (jsConfetti && state.winner) {
		jsConfetti.addConfetti({
			emojis: ["🎉"],
		})
	}
}

const handleReset = () => {
	if (jsConfetti) {
		jsConfetti.clearCanvas()
	}

	state = initGame()
	render(state)
}

initBoard(handleCellClick)
onReset(handleReset)
render(state)
