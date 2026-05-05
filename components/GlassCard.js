import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../config/theme';

const GlassCard = ({ children, style }) => {
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(26, 26, 46, 0.6)', // cardSurface with opacity
    borderWidth: 1,
    borderColor: colors.borderTertiary,
    borderRadius: 16,
    padding: 16,
    // Add subtle shadow for depth
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
});

export default GlassCard;
