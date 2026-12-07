export const X = "X"
export const O = "O"

export const WIN_LINES = [
	[0, 1, 2],
	[3, 4, 5],
	[6, 7, 8],
	[0, 3, 6],
	[1, 4, 7],
	[2, 5, 8],
	[0, 4, 8],
	[2, 4, 6],
]

export const initGame = () => {
	return {
		board: Array(9).fill(null),
		currentPlayer: X,
		winner: null,
		winningLine: null,
		isDraw: false,
	}
}

export const findWinner = (board) => {
	for (const line of WIN_LINES) {
		const [a, b, c] = line
		if (board[a] && board[a] === board[b] && board[a] === board[c]) {
			return { winner: board[a], winningLine: line }
		}
	}
	return null // No winner found
}

export const makeMove = (state, index) => {
	const indexOutOfBounds = index < 0 || index >= state.board.length

	if (
		indexOutOfBounds ||
		state.board[index] !== null ||
		state.winner !== null ||
		state.isDraw
	) {
		return state // Invalid move, return the current state unchanged
	}

	const newBoard = [...state.board]
	newBoard[index] = state.currentPlayer
	const winner = findWinner(newBoard)
	const isDraw = !winner && newBoard.every((cell) => cell !== null)
	const nextPlayer =
		!winner && !isDraw
			? state.currentPlayer === X
				? O
				: X
			: state.currentPlayer

	return {
		board: newBoard,
		currentPlayer: nextPlayer,
		winner: winner ? winner.winner : null,
		winningLine: winner ? winner.winningLine : null,
		isDraw: isDraw,
	}
}
