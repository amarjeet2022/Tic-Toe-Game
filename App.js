let currentPlayer = "X";
let gameStatus = "ongoing";
let board = ["", "", "", "", "", "", "", "", ""];

const cells = document.querySelectorAll(".cell");
const statusDisplay = document.getElementById("status");
const resetButton = document.getElementById("reset");
const winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const handleCellClick = (e) => {
  const clickedCell = e.target;
  const clickedCellIndex = clickedCell.getAttribute("data-id");

  if (board[clickedCellIndex] !== "" || gameStatus !== "ongoing") {
    return;
  }

  board[clickedCellIndex] = currentPlayer;

  clickedCell.innerHTML = currentPlayer;

  if (checkWin()) {
    gameStatus = `${currentPlayer} Wins!`;
    statusDisplay.innerHTML = `${currentPlayer} Wins!`;
  } else if (board.every((cell) => cell !== "")) {
    gameStatus = "draw";
    statusDisplay.innerHTML = `Game ends in a Draw`;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusDisplay.innerHTML = ` Player ${currentPlayer} turn`;
  }
};


const checkWin=()=>{
    return winningConditions.some(condition => {
        return  condition.every(index=>{
            return board[index] === currentPlayer;
        })
    })
} 

const resetGame=()=>{
    board = ["","","","","","","","",""]
    cells.forEach(cell => {
        cell.innerHTML="";

    });
    currentPlayer='X';
    gameStatus="ongoing";
    statusDisplay.innerHTML=`Player ${currentPlayer} turn`
}

cells.forEach(cell=> {
    cell.addEventListener("click", handleCellClick);

})

resetButton.addEventListener("click", resetGame)