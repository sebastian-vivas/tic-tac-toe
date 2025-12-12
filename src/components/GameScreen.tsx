import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useWindowDimensions } from 'react-native';
import { Board } from './Board';
import { GameOverModal } from './GameOverModal';
import { GameState } from '../types';

interface GameScreenProps {
  gameState: GameState;
  isComputerThinking: boolean;
  onCellPress: (index: number) => void;
  onNewGame: () => void;
}

export const GameScreen: React.FC<GameScreenProps> = ({ gameState, isComputerThinking, onCellPress, onNewGame }) => {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  
  const isGameOver = gameState.status !== 'playing';
  const isUserTurn = gameState.currentPlayer === gameState.userSymbol;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: isLandscape ? 12 : 24,
    },
    header: {
      alignItems: 'center',
      marginBottom: isLandscape ? 12 : 32,
    },
    title: {
      fontSize: isLandscape ? 24 : 32,
      fontWeight: '600',
      color: '#1e293b',
      marginBottom: isLandscape ? 4 : 8,
    },
    playerInfo: {
      fontSize: isLandscape ? 12 : 14,
      color: '#94a3b8',
    },
    xSymbol: {
      color: '#4F7942',
      fontWeight: '600',
    },
    oSymbol: {
      color: '#000',
      fontWeight: '600',
    },
    newGameButton: {
      marginTop: isLandscape ? 12 : 32,
      paddingHorizontal: isLandscape ? 16 : 24,
      paddingVertical: isLandscape ? 8 : 12,
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: '#94a3b8',
      borderRadius: 8,
    },
    newGameButtonText: {
      color: '#64748b',
      fontSize: isLandscape ? 14 : 16,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Tic Tac Toe</Text>
        <Text style={styles.playerInfo}>
          You are playing as{' '}
          <Text style={gameState.userSymbol === 'X' ? styles.xSymbol : styles.oSymbol}>
            {gameState.userSymbol}
          </Text>
        </Text>
      </View>

      <Board
        board={gameState.board}
        onCellPress={onCellPress}
        disabled={isGameOver || !isUserTurn || isComputerThinking}
        isLandscape={isLandscape}
      />

      <TouchableOpacity style={styles.newGameButton} onPress={onNewGame}>
        <Text style={styles.newGameButtonText}>New Game</Text>
      </TouchableOpacity>

      <GameOverModal
        visible={isGameOver}
        status={gameState.status}
        onPlayAgain={onNewGame}
        isLandscape={isLandscape}
      />
    </View>
  );
};