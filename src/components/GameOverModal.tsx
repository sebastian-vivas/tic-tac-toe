import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { GameStatus } from '../types';

interface GameOverModalProps {
  visible: boolean;
  status: GameStatus;
  onPlayAgain: () => void;
  isLandscape: boolean;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({ visible, status, onPlayAgain, isLandscape }) => {
  const getMessage = () => {
    switch (status) {
      case 'won':
        return 'You won';
      case 'lost':
        return 'You lost';
      case 'tie':
        return "Tie";
      default:
        return '';
    }
  };

  const styles = StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    modal: {
      backgroundColor: '#ffffff',
      borderRadius: isLandscape ? 16 : 24,
      padding: isLandscape ? 20 : 32,
      alignItems: 'center',
      minWidth: isLandscape ? 200 : 280,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 8,
      elevation: 8,
    },
    message: {
      fontSize: isLandscape ? 20 : 28,
      fontWeight: 600,
      color: '#1e293b',
      marginBottom: isLandscape ? 16 : 24,
    },
    button: {
      backgroundColor: '#94a3b8',
      paddingHorizontal: isLandscape ? 24 : 32,
      paddingVertical: isLandscape ? 10 : 14,
      borderRadius: 12,
    },
    buttonText: {
      color: '#ffffff',
      fontSize: isLandscape ? 14 : 18,
      fontWeight: '600',
    },
  });

  return (
    <Modal visible={visible} transparent animationType="fade" supportedOrientations={['portrait', 'landscape']}>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.message}>{getMessage()}</Text>
          <TouchableOpacity style={styles.button} onPress={onPlayAgain}>
            <Text style={styles.buttonText}>Play Again</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};