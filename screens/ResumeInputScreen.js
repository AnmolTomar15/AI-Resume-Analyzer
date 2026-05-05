import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { colors, typography } from '../config/theme';
import CustomInput from '../components/CustomInput';
import PrimaryButton from '../components/PrimaryButton';
import { analyzeResume } from '../services/api';

const ResumeInputScreen = ({ navigation }) => {
  const [jobTitle, setJobTitle] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const unsubscribeNetInfo = NetInfo.addEventListener(state => {
      setIsOffline(!state.isConnected);
    });
    return () => unsubscribeNetInfo();
  }, []);

  const handleAnalyze = async () => {
    setError('');
    
    if (isOffline) {
      setError("You are currently offline. Please connect to the internet to analyze your resume.");
      return;
    }

    // Basic validation mock
    if (resumeText.length < 100) {
      setError("Please paste at least 100 characters of your resume.");
      return;
    }

    setIsAnalyzing(true);
    
    try {
      const result = await analyzeResume(resumeText, jobTitle);
      navigation.navigate('AnalysisResult', { analysisData: result, jobTitle });
    } catch (err) {
      Alert.alert("Analysis Failed", err.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {isOffline && (
        <View style={styles.offlineBanner}>
          <Text style={styles.offlineText}>No Internet Connection</Text>
        </View>
      )}
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <Text style={styles.instruction}>
          Paste your resume text below. We'll analyze it against industry standards and provide you with actionable feedback.
        </Text>

        <CustomInput
          label="Target Job Title (Optional)"
          placeholder="e.g. Frontend Developer"
          value={jobTitle}
          onChangeText={setJobTitle}
        />

        <CustomInput
          label="Resume Text"
          placeholder="Paste your full resume here..."
          value={resumeText}
          onChangeText={setResumeText}
          multiline
          numberOfLines={12}
          error={error}
        />

        <PrimaryButton 
          title="Analyze Resume" 
          onPress={handleAnalyze} 
          loading={isAnalyzing}
          style={styles.submitBtn}
          disabled={isOffline}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundPrimary,
  },
  scrollContent: {
    padding: 24,
    flexGrow: 1,
  },
  instruction: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: 24,
    lineHeight: 22,
  },
  submitBtn: {
    marginTop: 12,
    marginBottom: 40,
  },
  offlineBanner: {
    backgroundColor: colors.danger,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  offlineText: {
    ...typography.caption,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default ResumeInputScreen;
