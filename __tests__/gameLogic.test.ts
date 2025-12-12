import {
  createEmptyBoard,
  checkWinner,
  isBoardFull,
  getAvailableMoves,
  getBestMove,
} from '../src/utils/gameLogic';
import { Board, Player } from '../src/types';

describe('gameLogic', () => {
  describe('createEmptyBoard', () => {
    it('creates a board with 9 null cells', () => {
      const board = createEmptyBoard();
      expect(board).toHaveLength(9);
      expect(board.every((cell) => cell === null)).toBe(true);
    });
  });

  describe('checkWinner', () => {
    it('returns null for empty board', () => {
      const board = createEmptyBoard();
      expect(checkWinner(board)).toBeNull();
    });

    it('detects horizontal win', () => {
      const board: Board = ['X', 'X', 'X', null, null, null, null, null, null];
      expect(checkWinner(board)).toBe('X');
    });

    it('detects vertical win', () => {
      const board: Board = ['O', null, null, 'O', null, null, 'O', null, null];
      expect(checkWinner(board)).toBe('O');
    });

    it('detects diagonal win', () => {
      const board: Board = ['X', null, null, null, 'X', null, null, null, 'X'];
      expect(checkWinner(board)).toBe('X');
    });

    it('detects anti-diagonal win', () => {
      const board: Board = [null, null, 'O', null, 'O', null, 'O', null, null];
      expect(checkWinner(board)).toBe('O');
    });
  });

  describe('isBoardFull', () => {
    it('returns false for empty board', () => {
      expect(isBoardFull(createEmptyBoard())).toBe(false);
    });

    it('returns false for partially filled board', () => {
      const board: Board = ['X', 'O', null, null, null, null, null, null, null];
      expect(isBoardFull(board)).toBe(false);
    });

    it('returns true for full board', () => {
      const board: Board = ['X', 'O', 'X', 'O', 'X', 'O', 'O', 'X', 'O'];
      expect(isBoardFull(board)).toBe(true);
    });
  });

  describe('getAvailableMoves', () => {
    it('returns all indices for empty board', () => {
      expect(getAvailableMoves(createEmptyBoard())).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
    });

    it('returns empty array for full board', () => {
      const board: Board = ['X', 'O', 'X', 'O', 'X', 'O', 'O', 'X', 'O'];
      expect(getAvailableMoves(board)).toEqual([]);
    });

    it('returns only empty indices', () => {
      const board: Board = ['X', null, 'O', null, 'X', null, null, null, null];
      expect(getAvailableMoves(board)).toEqual([1, 3, 5, 6, 7, 8]);
    });
  });

  describe('getBestMove (minimax)', () => {
    it('takes winning move when available', () => {
      const board: Board = ['O', 'O', null, 'X', 'X', null, null, null, null];
      const move = getBestMove(board, 'O', 'X');
      expect(move).toBe(2);
    });

    it('blocks opponent winning move', () => {
      const board: Board = ['X', 'X', null, 'O', null, null, null, null, null];
      const move = getBestMove(board, 'O', 'X');
      expect(move).toBe(2);
    });

    it('makes optimal first move on empty board', () => {
      const board = createEmptyBoard();
      const move = getBestMove(board, 'X', 'O');
      expect([0, 2, 4, 6, 8]).toContain(move);
    });

    it('prevents fork by blocking strategically', () => {
      const board: Board = ['X', null, null, null, 'O', null, null, null, 'X'];
      const move = getBestMove(board, 'O', 'X');
      expect([1, 3, 5, 7]).toContain(move);
    });
  });

  describe('unbeatable AI verification', () => {
    const simulateGame = (computerSymbol: Player, userSymbol: Player, userMoves: number[]): 'won' | 'lost' | 'tie' => {
      const board = createEmptyBoard();
      let currentPlayer: Player = 'X';
      let userMoveIndex = 0;

      while (true) {
        if (currentPlayer === computerSymbol) {
          const move = getBestMove(board, computerSymbol, userSymbol);
          board[move] = computerSymbol;
        } else {
          while (userMoveIndex < userMoves.length && board[userMoves[userMoveIndex]] !== null) {
            userMoveIndex++;
          }
          if (userMoveIndex >= userMoves.length) {
            const available = getAvailableMoves(board);
            if (available.length > 0) board[available[0]] = userSymbol;
          } else {
            board[userMoves[userMoveIndex]] = userSymbol;
            userMoveIndex++;
          }
        }

        const winner = checkWinner(board);
        if (winner === userSymbol) return 'won';
        if (winner === computerSymbol) return 'lost';
        if (isBoardFull(board)) return 'tie';

        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
      }
    };

    it('user cannot win when computer goes first', () => {
      const userMoveSequences = [
        [1, 2, 5, 8],
        [0, 2, 6, 8],
        [1, 3, 5, 7],
        [0, 1, 2, 3, 4, 5, 6, 7, 8],
      ];

      userMoveSequences.forEach((moves) => {
        const result = simulateGame('X', 'O', moves);
        expect(result).not.toBe('won');
      });
    });

    it('user cannot win when user goes first', () => {
      const userMoveSequences = [
        [0, 2, 6, 8],
        [4, 0, 8, 2],
        [0, 1, 2, 3, 4, 5, 6, 7, 8],
      ];

      userMoveSequences.forEach((moves) => {
        const result = simulateGame('O', 'X', moves);
        expect(result).not.toBe('won');
      });
    });
  });
});
