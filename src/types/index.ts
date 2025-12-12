export type Player = 'X' | 'O';
export type CellValue = Player | null;
export type Board = CellValue[];

export type GameStatus = 'playing' | 'won' | 'lost' | 'tie';

export interface GameState {
  board: Board;
  currentPlayer: Player;
  userSymbol: Player;
  computerSymbol: Player;
  status: GameStatus;
  winner: Player | null;
}
