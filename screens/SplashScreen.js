import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { colors, typography } from '../config/theme';

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        {/* Placeholder for Logo */}
        <View style={styles.logoBox}>
          <Text style={styles.logoText}>AI</Text>
        </View>
      </View>
      <Text style={styles.title}>AI Resume Analyzer</Text>
      <ActivityIndicator size="large" color={colors.primary} style={styles.loader} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundPrimary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 24,
  },
  logoBox: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    color: colors.backgroundPrimary,
    fontWeight: 'bold',
    fontSize: 32,
  },
  title: {
    ...typography.heading1,
    color: colors.textPrimary,
  },
  loader: {
    marginTop: 40,
  },
});

export default SplashScreen;
