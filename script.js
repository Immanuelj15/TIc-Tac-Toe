const gameBoard = document.getElementById('game-board');
const statusDisplay = document.getElementById('status');
const restartBtn = document.getElementById('restart-btn');

let currentPlayer = 'X';
let gameActive = true;
let board = ['', '', '', '', '', '', '', '', ''];

const winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function handleCellPlayed(clickedCell, clickedCellIndex) {
  board[clickedCellIndex] = currentPlayer;
  clickedCell.innerHTML = currentPlayer;
}

function handlePlayerChange() {
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusDisplay.innerHTML = `It's ${currentPlayer}'s turn`;
}

function handleResultValidation() {
  let roundWon = false;
  for (let i = 0; i < winningConditions.length; i++) {
    const [aIndex, bIndex, cIndex] = winningConditions[i];
    let a = board[aIndex];
    let b = board[bIndex];
    let c = board[cIndex];
    if (a === '' || b === '' || c === '') continue;
    if (a === b && b === c) {
      roundWon = true;
      break;
    }
  }

  if (roundWon) {
    statusDisplay.innerHTML = `Player ${currentPlayer} has won! 🎉`;
    gameActive = false;
    return;
  }

  let roundDraw = !board.includes('');
  if (roundDraw) {
    statusDisplay.innerHTML = `Game is a draw! 🤝`;
    gameActive = false;
    return;
  }

  handlePlayerChange();
}

function handleCellClick(clickedCellEvent) {
  const clickedCell = clickedCellEvent.target;
  const clickedCellIndex = parseInt(clickedCell.getAttribute('data-cell-index'));

  if (board[clickedCellIndex] !== '' || !gameActive) return;

  handleCellPlayed(clickedCell, clickedCellIndex);
  handleResultValidation();
}

function handleRestartGame() {
  gameActive = true;
  currentPlayer = 'X';
  board = ['', '', '', '', '', '', '', '', ''];
  statusDisplay.innerHTML = `It's ${currentPlayer}'s turn`;
  document.querySelectorAll('.cell').forEach(cell => (cell.innerHTML = ''));
}

function createBoard() {
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.setAttribute('data-cell-index', i);
    cell.addEventListener('click', handleCellClick);
    gameBoard.appendChild(cell);
  }
  statusDisplay.innerHTML = `It's ${currentPlayer}'s turn`;
}

createBoard();
restartBtn.addEventListener('click', handleRestartGame);
