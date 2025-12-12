import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { CellValue } from '../types';

interface CellProps {
  value: CellValue;
  onPress: () => void;
  disabled: boolean;
  size: number;
}

export const Cell: React.FC<CellProps> = ({ value, onPress, disabled, size }) => {
  const styles = StyleSheet.create({
    cell: {
      width: size,
      height: size,
      backgroundColor: '#ffffff',
      borderRadius: size * 0.12,
      justifyContent: 'center',
      alignItems: 'center',
      margin: size * 0.04,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    cellDisabled: {
      opacity: 0.9,
    },
    cellText: {
      fontSize: size * 0.48,
      fontWeight: 600,
    },
    xText: {
      color: '#4F7942',
    },
    oText: {
      color: '#000',
    },
  });

  return (
    <TouchableOpacity
      style={[styles.cell, disabled && styles.cellDisabled]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Text style={[styles.cellText, value === 'X' ? styles.xText : styles.oText]}>
        {value}
      </Text>
    </TouchableOpacity>
  );
};