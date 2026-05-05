import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography } from '../config/theme';

const AnalysisCard = ({ title, items, type = 'default' }) => {
  // Determine accent color
  let accentColor = colors.primary;
  if (type === 'strengths') accentColor = colors.success;
  if (type === 'weaknesses') accentColor = colors.danger;
  if (type === 'suggestions') accentColor = colors.warning;

  if (!items || items.length === 0) return null;

  return (
    <View style={[styles.card, { borderLeftColor: accentColor }]}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.list}>
        {items.map((item, index) => (
          <View key={index} style={styles.listItem}>
            <View style={[styles.bullet, { backgroundColor: accentColor }]} />
            <Text style={styles.itemText}>{item}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.backgroundPrimary,
    borderWidth: 1,
    borderColor: colors.borderTertiary,
    borderLeftWidth: 4,
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  title: {
    ...typography.heading2,
    fontSize: 18,
    color: colors.textPrimary,
    marginBottom: 12,
  },
  list: {
    paddingLeft: 4,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 6,
    marginRight: 10,
  },
  itemText: {
    ...typography.body,
    color: colors.textSecondary,
    flex: 1,
    lineHeight: 22,
  },
});

export default AnalysisCard;
