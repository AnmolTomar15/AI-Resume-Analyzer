import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../config/theme';

export default function SkillChip({ skill, isMissing = false }) {
  return (
    <View style={[styles.chip, isMissing ? styles.missingChip : styles.foundChip]}>
      <Text style={[styles.text, isMissing ? styles.missingText : styles.foundText]}>
        {skill}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    height: 28,
    borderRadius: 9999,
    paddingHorizontal: 12,
    justifyContent: 'center',
    borderWidth: 1,
    marginRight: 8,
    marginBottom: 8,
  },
  foundChip: {
    backgroundColor: 'rgba(96,219,181,0.15)',
    borderColor: 'rgba(96,219,181,0.25)',
  },
  missingChip: {
    backgroundColor: 'rgba(147,0,10,0.3)',
    borderColor: 'rgba(255,180,171,0.2)',
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  foundText: {
    color: colors.success,
  },
  missingText: {
    color: colors.danger,
  },
});
