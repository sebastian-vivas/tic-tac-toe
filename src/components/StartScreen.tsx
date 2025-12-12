import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

interface StartScreenProps {
  onStart: (userGoesFirst: boolean) => void;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  title: {
    fontSize: 42,
    fontWeight: 600,
    color: '#4F7942',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 20,
    color: '#64748b',
    marginBottom: 40,
  },
  buttonContainer: {
    gap: 16,
  },
  button: {
    paddingHorizontal: 40,
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
    minWidth: 220,
  },
  primaryButton: {
    backgroundColor: '#4F7942',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: "#4F7942",
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
  },
  secondaryButtonText: {
    color: '#000',
  },
  symbolText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 4,
  },
  secondarySymbolText: {
    color: '#94a3b8',
  },
});


export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tic Tac Toe</Text>
      <Text style={styles.subtitle}>Choose who goes first</Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.primaryButton]}
          onPress={() => onStart(true)}
        >
          <Text style={styles.buttonText}>I'll Go First</Text>
          <Text style={styles.symbolText}>(Play as X)</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.secondaryButton]}
          onPress={() => onStart(false)}
        >
          <Text style={[styles.buttonText, styles.secondaryButtonText]}>
            Computer First
          </Text>
          <Text style={[styles.symbolText, styles.secondarySymbolText]}>
            (Play as O)
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
