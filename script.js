const board = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

let gameBoard = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameOver = false;

const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

board.forEach(cell => {
    cell.addEventListener("click", handlePlayerMove);
});

restartBtn.addEventListener("click", restartGame);

function handlePlayerMove(e) {
    const index = e.target.dataset.index;

    if (gameBoard[index] !== "" || gameOver) return;

    gameBoard[index] = "X";
    e.target.textContent = "X";

    if (checkWinner("X")) {
        statusText.textContent = "🎉 You Win!";
        gameOver = true;
        return;
    }

    if (isDraw()) {
        statusText.textContent = "It's a Draw!";
        gameOver = true;
        return;
    }

    // AI move
    setTimeout(() => {
        const aiMove = bestMove();
        gameBoard[aiMove] = "O";
        board[aiMove].textContent = "O";

        if (checkWinner("O")) {
            statusText.textContent = "🤖 AI Wins!";
            gameOver = true;
            return;
        }

        if (isDraw()) {
            statusText.textContent = "It's a Draw!";
            gameOver = true;
        }
    }, 300);
}

function bestMove() {
    let bestScore = -Infinity;
    let move;

    for (let i = 0; i < gameBoard.length; i++) {
        if (gameBoard[i] === "") {
            gameBoard[i] = "O";
            let score = minimax(gameBoard, 0, false);
            gameBoard[i] = "";
            if (score > bestScore) {
                bestScore = score;
                move = i;
            }
        }
    }
    return move;
}

function minimax(boardState, depth, isMaximizing) {
    if (checkWinner("O")) return 1;
    if (checkWinner("X")) return -1;
    if (isDraw()) return 0;

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (boardState[i] === "") {
                boardState[i] = "O";
                let score = minimax(boardState, depth + 1, false);
                boardState[i] = "";
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;

    } else {
        let bestScore = Infinity;
        for (let i = 0; i < 9; i++) {
            if (boardState[i] === "") {
                boardState[i] = "X";
                let score = minimax(boardState, depth + 1, true);
                boardState[i] = "";
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

function checkWinner(player) {
    return winPatterns.some(pattern =>
        pattern.every(index => gameBoard[index] === player)
    );
}

function isDraw() {
    return gameBoard.every(cell => cell !== "");
}

function restartGame() {
    gameBoard = ["", "", "", "", "", "", "", "", ""];
    gameOver = false;
    statusText.textContent = "";
    board.forEach(cell => cell.textContent = "");
}