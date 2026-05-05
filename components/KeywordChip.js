import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Clipboard, Alert } from 'react-native';
import { colors } from '../config/theme';

export default function KeywordChip({ keyword }) {
  const handleCopy = () => {
    Clipboard.setString(keyword);
    // Simple alert instead of toast for now
    Alert.alert("Copied", `"${keyword}" copied to clipboard!`, [{ text: "OK", style: 'cancel' }]);
  };

  return (
    <TouchableOpacity style={styles.chip} onPress={handleCopy} activeOpacity={0.7}>
      <Text style={styles.text}>{keyword}</Text>
    </TouchableOpacity>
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
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderColor: 'rgba(255,255,255,0.1)',
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
    color: colors.textPrimary,
  },
});
