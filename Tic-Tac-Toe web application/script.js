const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("reset");
const playAgainBtn = document.getElementById("playAgain");
const resetScoresBtn = document.getElementById("resetScores");
const scoreXText = document.getElementById("scoreX");
const scoreOText = document.getElementById("scoreO");

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;
let scoreX = 0;
let scoreO = 0;

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function handleClick(event) {
  const index = event.target.dataset.index;

  if (board[index] !== "" || !gameActive) return;

  board[index] = currentPlayer;
  event.target.textContent = currentPlayer;
  event.target.style.color = currentPlayer === "X" ? "#1a73e8" : "#e91e63";

  if (checkWinner()) {
    statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;
    highlightWinningCells();
    updateScore();
    gameActive = false;
    playAgainBtn.style.display = "inline-block";
  } else if (board.every(cell => cell !== "")) {
    statusText.textContent = "😲 It's a Draw!";
    gameActive = false;
    playAgainBtn.style.display = "inline-block";
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;
  }
}

function checkWinner() {
  return winningCombinations.some(combination => {
    return combination.every(index => board[index] === currentPlayer);
  });
}

function highlightWinningCells() {
  winningCombinations.forEach(combination => {
    if (combination.every(index => board[index] === currentPlayer)) {
      combination.forEach(index => {
        cells[index].classList.add(
          currentPlayer === "X" ? "winning-cell-x" : "winning-cell-o"
        );
      });
    }
  });
}

function updateScore() {
  if (currentPlayer === "X") {
    scoreX++;
    scoreXText.textContent = scoreX;
  } else {
    scoreO++;
    scoreOText.textContent = scoreO;
  }
}

function resetGame() {
  currentPlayer = "X";
  board = ["", "", "", "", "", "", "", "", ""];
  gameActive = true;
  statusText.textContent = "Player X's turn";
  playAgainBtn.style.display = "none";
  cells.forEach(cell => {
    cell.textContent = "";
    cell.style.color = "#333";
    cell.classList.remove("winning-cell-x", "winning-cell-o");
  });
}

function resetScores() {
  scoreX = 0;
  scoreO = 0;
  scoreXText.textContent = scoreX;
  scoreOText.textContent = scoreO;
}

cells.forEach(cell => cell.addEventListener("click", handleClick));
resetBtn.addEventListener("click", resetGame);
playAgainBtn.addEventListener("click", resetGame);
resetScoresBtn.addEventListener("click", resetScores);
