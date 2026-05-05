import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { colors, typography } from '../config/theme';

export default function StepProgress({ step }) {
  // step: 1 = Parsing, 2 = Analyzing, 3 = Complete
  
  const widthPercentage = step === 1 ? '33%' : step === 2 ? '66%' : step === 3 ? '100%' : '0%';

  return (
    <View style={styles.container}>
      <View style={styles.labels}>
        <Text style={[styles.label, step >= 1 && styles.activeLabel]}>Parsing...</Text>
        <Text style={[styles.label, step >= 2 && styles.activeLabel]}>Analyzing...</Text>
        <Text style={[styles.label, step >= 3 && styles.activeLabel]}>Complete ✓</Text>
      </View>
      <View style={styles.track}>
        <Animated.View style={[styles.progress, { width: widthPercentage }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
    width: '100%',
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    ...typography.caption,
    color: colors.textTertiary,
    fontWeight: '600',
  },
  activeLabel: {
    color: colors.success,
  },
  track: {
    height: 4,
    backgroundColor: colors.backgroundSecondary,
    borderRadius: 4,
    width: '100%',
    overflow: 'hidden',
  },
  progress: {
    height: '100%',
    backgroundColor: colors.success,
    borderRadius: 4,
  },
});
