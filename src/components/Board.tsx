import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Cell } from './Cell';
import { Board as BoardType } from '../types';

interface BoardProps {
  board: BoardType;
  onCellPress: (index: number) => void;
  disabled: boolean;
  isLandscape: boolean;
}

export const Board: React.FC<BoardProps> = ({ board, onCellPress, disabled, isLandscape }) => {
  const cellSize = isLandscape ? 60 : 100;

  const styles = StyleSheet.create({
    board: {
      padding: isLandscape ? 4 : 8,
      backgroundColor: '#e2e8f0',
      borderRadius: isLandscape ? 10 : 16,
    },
    row: {
      flexDirection: 'row',
    },
  });

  return (
    <View style={styles.board}>
      {[0, 1, 2].map((row) => (
        <View key={row} style={styles.row}>
          {[0, 1, 2].map((col) => {
            const index = row * 3 + col;
            return (
              <Cell
                key={index}
                value={board[index]}
                onPress={() => onCellPress(index)}
                disabled={disabled || board[index] !== null}
                size={cellSize}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
};