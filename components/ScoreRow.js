import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography } from '../config/theme';

export default function ScoreRow({ atsScore, matchScore }) {
  return (
    <View style={styles.container}>
      <View style={[styles.pill, { backgroundColor: getScoreBg(atsScore), borderColor: getScoreBorder(atsScore) }]}>
        <View style={[styles.dot, { backgroundColor: getScoreColor(atsScore), shadowColor: getScoreColor(atsScore) }]} />
        <Text style={styles.text}>ATS: {atsScore}</Text>
      </View>
      
      {matchScore !== null && matchScore !== undefined && (
        <View style={[styles.pill, { backgroundColor: getScoreBg(matchScore), borderColor: getScoreBorder(matchScore) }]}>
          <View style={[styles.dot, { backgroundColor: getScoreColor(matchScore), shadowColor: getScoreColor(matchScore) }]} />
          <Text style={styles.text}>Match: {matchScore}%</Text>
        </View>
      )}
    </View>
  );
}

const getScoreColor = (score) => {
  if (score >= 75) return colors.success;
  if (score >= 50) return colors.warning;
  return colors.danger;
};

const getScoreBg = (score) => {
  if (score >= 75) return 'rgba(96,219,181,0.1)';
  if (score >= 50) return 'rgba(245,158,11,0.1)';
  return 'rgba(255,180,171,0.1)';
};

const getScoreBorder = (score) => {
  if (score >= 75) return 'rgba(96,219,181,0.2)';
  if (score >= 50) return 'rgba(245,158,11,0.2)';
  return 'rgba(255,180,171,0.2)';
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginVertical: 16,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 9999,
    borderWidth: 1,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 2,
  },
  text: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textPrimary,
  },
});
