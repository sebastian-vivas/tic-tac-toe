import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { StartScreen, GameScreen } from './src/components';
import { useGameState } from './src/hooks/useGameState';

type GamePhase = 'start' | 'playing';

export default function App() {
  const [gamePhase, setGamePhase] = useState<GamePhase>('start');
  const { gameState, isComputerThinking, handleCellPress, startNewGame, resetGame } = useGameState();

  const handleStart = (userGoesFirst: boolean) => {
    startNewGame(userGoesFirst);
    setGamePhase('playing');
  };

  const handleNewGame = () => {
    resetGame();
    setGamePhase('start');
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#f8fafc',
    },
  });

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      {gamePhase === 'start' ? (
        <StartScreen onStart={handleStart} />
      ) : ( 
        <GameScreen
          gameState={gameState}
          isComputerThinking={isComputerThinking}
          onCellPress={handleCellPress}
          onNewGame={handleNewGame}
        />
      )}
    </View>
  );
}
