export const initBoard = (onCellClick) => {
	const gameGrid = document.querySelector(".game-grid")

	for (let i = 0; i < 9; i++) {
		const cell = document.createElement("button")
		cell.type = "button"
		cell.classList.add("game-cell")
		cell.dataset.index = i
		cell.addEventListener("click", () => onCellClick(i))
		gameGrid.appendChild(cell)
	}
}

export const onReset = (handler) => {
	const resetButton = document.querySelector(".game-restart-button")
	resetButton.addEventListener("click", handler)
}

export const render = (state, jsConfetti) => {
	// Update the game board UI based on the current state
	// get board cells
	const cells = document.querySelectorAll(".game-cell")
	cells.forEach((cell, index) => {
		cell.textContent = state.board[index] || ""
		// Highlight winning line if there's a winner
		if (state.winningLine && state.winningLine.includes(index)) {
			cell.classList.add("game-cell--win")
		} else {
			cell.classList.remove("game-cell--win")
		}
	})

	// Trigger confetti if there's a winner
	if (state.winner) {
		jsConfetti.addConfetti({
			emojis: ["🎉"],
			emojiSize: 50,
		})
	}

	// Update the status text
	const statusTextElement = document.querySelector(".game-status")
	statusTextElement.textContent = statusText(state)
}

export const statusText = (state) => {
	if (state.winner) {
		return `${state.winner} wins! 🎉`
	} else if (state.isDraw) {
		return "It's a draw! 🤝"
	} else {
		return `${state.currentPlayer} is next`
	}
}
