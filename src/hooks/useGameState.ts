import { useState, useCallback, useEffect } from 'react';
import { GameState, Player, Board } from '../types';
import {
  createEmptyBoard,
  checkWinner,
  isBoardFull,
  getBestMove,
} from '../utils/gameLogic';

const createInitialState = (): GameState => ({
  board: createEmptyBoard(),
  currentPlayer: 'X',
  userSymbol: 'X',
  computerSymbol: 'O',
  status: 'playing',
  winner: null,
});

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(createInitialState());
  const [isComputerThinking, setIsComputerThinking] = useState(false);

  const updateGameStatus = useCallback((board: Board, userSymbol: Player) => {
    const winner = checkWinner(board);
    if (winner) {
      return {
        status: winner === userSymbol ? 'won' : 'lost',
        winner,
      } as const;
    }
    if (isBoardFull(board)) {
      return { status: 'tie', winner: null } as const;
    }
    return { status: 'playing', winner: null } as const;
  }, []);

  const makeComputerMove = useCallback(() => {
    setIsComputerThinking(true);
    
    setTimeout(() => {
      setGameState((prev) => {
        if (prev.status !== 'playing') return prev;

        const bestMove = getBestMove(
          prev.board,
          prev.computerSymbol,
          prev.userSymbol
        );
        const newBoard = [...prev.board];
        newBoard[bestMove] = prev.computerSymbol;

        const { status, winner } = updateGameStatus(newBoard, prev.userSymbol);

        return {
          ...prev,
          board: newBoard,
          currentPlayer: prev.userSymbol,
          status,
          winner,
        };
      });
      setIsComputerThinking(false);
    }, 400);
  }, [updateGameStatus]);

  const handleCellPress = useCallback(
    (index: number) => {
      if (
        gameState.board[index] !== null ||
        gameState.status !== 'playing' ||
        gameState.currentPlayer !== gameState.userSymbol ||
        isComputerThinking
      ) {
        return;
      }

      setGameState((prev) => {
        const newBoard = [...prev.board];
        newBoard[index] = prev.userSymbol;

        const { status, winner } = updateGameStatus(newBoard, prev.userSymbol);

        return {
          ...prev,
          board: newBoard,
          currentPlayer: prev.computerSymbol,
          status,
          winner,
        };
      });
    },
    [gameState.board, gameState.status, gameState.currentPlayer, gameState.userSymbol, isComputerThinking, updateGameStatus]
  );

  useEffect(() => {
    if (
      gameState.status === 'playing' &&
      gameState.currentPlayer === gameState.computerSymbol &&
      !isComputerThinking
    ) {
      makeComputerMove();
    }
  }, [gameState.currentPlayer, gameState.computerSymbol, gameState.status, isComputerThinking, makeComputerMove]);

  const startNewGame = useCallback((userGoesFirst: boolean) => {
    const userSymbol: Player = userGoesFirst ? 'X' : 'O';
    const computerSymbol: Player = userGoesFirst ? 'O' : 'X';

    setGameState({
      board: createEmptyBoard(),
      currentPlayer: 'X',
      userSymbol,
      computerSymbol,
      status: 'playing',
      winner: null,
    });
    setIsComputerThinking(false);
  }, []);

  const resetGame = useCallback(() => {
    setGameState(createInitialState());
    setIsComputerThinking(false);
  }, []);

  return {
    gameState,
    isComputerThinking,
    handleCellPress,
    startNewGame,
    resetGame,
  };
};
