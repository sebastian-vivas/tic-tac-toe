import { Board, Player, CellValue } from '../types';

const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export const createEmptyBoard = (): Board => Array(9).fill(null);

export const checkWinner = (board: Board): CellValue => {
  for (const [a, b, c] of WINNING_COMBINATIONS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
};

export const isBoardFull = (board: Board): boolean => {
  return board.every((cell) => cell !== null);
};

export const getAvailableMoves = (board: Board): number[] => {
  return board.reduce<number[]>((moves, cell, index) => {
    if (cell === null) moves.push(index);
    return moves;
  }, []);
};

const minimax = (
  board: Board,
  depth: number,
  isMaximizing: boolean,
  computerSymbol: Player,
  userSymbol: Player
): number => {
  const winner = checkWinner(board);
  
  if (winner === computerSymbol) return 10 - depth;
  if (winner === userSymbol) return depth - 10;
  if (isBoardFull(board)) return 0;

  const availableMoves = getAvailableMoves(board);

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (const move of availableMoves) {
      board[move] = computerSymbol;
      const score = minimax(board, depth + 1, false, computerSymbol, userSymbol);
      board[move] = null;
      bestScore = Math.max(score, bestScore);
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (const move of availableMoves) {
      board[move] = userSymbol;
      const score = minimax(board, depth + 1, true, computerSymbol, userSymbol);
      board[move] = null;
      bestScore = Math.min(score, bestScore);
    }
    return bestScore;
  }
};

export const getBestMove = (
  board: Board,
  computerSymbol: Player,
  userSymbol: Player
): number => {
  const availableMoves = getAvailableMoves(board);
  let bestScore = -Infinity;
  let bestMove = availableMoves[0];

  for (const move of availableMoves) {
    const boardCopy = [...board];
    boardCopy[move] = computerSymbol;
    const score = minimax(boardCopy, 0, false, computerSymbol, userSymbol);
    if (score > bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }

  return bestMove;
};
