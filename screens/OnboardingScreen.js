import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography } from '../config/theme';
import PrimaryButton from '../components/PrimaryButton';

export default function OnboardingScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to AI Resume Pro</Text>
      <PrimaryButton 
        title="Get Started" 
        onPress={() => navigation.replace('Login')} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundPrimary,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    ...typography.heading1,
    color: colors.textPrimary,
    marginBottom: 20,
    textAlign: 'center',
  },
});
