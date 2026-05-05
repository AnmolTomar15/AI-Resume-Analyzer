import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';
import axios from 'axios';
import { colors, typography } from '../config/theme';
import GlassCard from '../components/GlassCard';
import PrimaryButton from '../components/PrimaryButton';
import CustomInput from '../components/CustomInput';
import StepProgress from '../components/StepProgress';
import { useAuth } from '../context/AuthContext';

export default function UploadScreen() {
  const [file, setFile] = useState(null);
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0); // 0: Idle, 1: Parsing, 2: Analyzing, 3: Complete
  const navigation = useNavigation();
  const { user } = useAuth();

  const handlePickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
        copyToCacheDirectory: true,
      });

      if (result.canceled) return;
      
      const pickedFile = result.assets[0];
      if (pickedFile.size > 5 * 1024 * 1024) {
        Alert.alert('File too large', 'Please select a file smaller than 5MB.');
        return;
      }
      setFile(pickedFile);
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to pick document.');
    }
  };

  const handleAnalyze = async () => {
    if (!file) return Alert.alert('Error', 'Please upload a resume first.');
    if (!jobTitle) return Alert.alert('Error', 'Job title is required.');

    setLoading(true);
    setStep(1); // Parsing...

    try {
      // 1. Convert file to base64
      const base64 = await FileSystem.readAsStringAsync(file.uri, { encoding: 'base64' });
      
      setStep(2); // Analyzing...
      
      // 2. Send to backend
      const response = await axios.post('http://192.168.29.3:3000/api/analyze', {
        base64,
        mimeType: file.mimeType,
        fileName: file.name,
        jobTitle,
        jobDescription,
        userId: user?.uid || 'anonymous'
      });

      setStep(3); // Complete
      
      // 3. Navigate to results
      setTimeout(() => {
        setLoading(false);
        setStep(0);
        navigation.navigate('AnalysisResult', { result: response.data, fileName: file.name, jobTitle });
      }, 500);

    } catch (error) {
      console.error('Analysis error:', error?.response?.data || error);
      Alert.alert('Analysis Failed', error?.response?.data?.error || 'An unexpected error occurred.');
      setLoading(false);
      setStep(0);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>Analyze Resume</Text>
      <Text style={styles.subtitle}>Upload your resume for AI-driven feedback.</Text>
      
      <GlassCard style={styles.card}>
        {file ? (
          <View style={styles.fileInfo}>
            <Text style={styles.fileName}>{file.name}</Text>
            <Text style={styles.fileMeta}>{(file.size / 1024 / 1024).toFixed(1)} MB · Ready to analyze</Text>
            <PrimaryButton title="Change File" onPress={handlePickDocument} style={styles.changeBtn} />
          </View>
        ) : (
          <PrimaryButton title="Select PDF or DOCX" onPress={handlePickDocument} />
        )}
      </GlassCard>

      <CustomInput
        label="Job Title"
        placeholder="e.g. Senior Frontend Engineer"
        value={jobTitle}
        onChangeText={setJobTitle}
      />

      <CustomInput
        label="Job Description (Optional)"
        placeholder="Paste the job description here for a custom match analysis..."
        value={jobDescription}
        onChangeText={setJobDescription}
        multiline
      />

      {loading ? (
        <StepProgress step={step} />
      ) : (
        <PrimaryButton title="Analyze Resume" onPress={handleAnalyze} />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundPrimary,
  },
  content: {
    padding: 20,
    paddingTop: 40,
  },
  header: {
    ...typography.heading1,
    color: colors.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginBottom: 24,
  },
  card: {
    marginBottom: 24,
    alignItems: 'center',
    paddingVertical: 32,
  },
  fileInfo: {
    alignItems: 'center',
  },
  fileName: {
    ...typography.body,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  fileMeta: {
    ...typography.caption,
    color: colors.textTertiary,
    marginBottom: 16,
  },
  changeBtn: {
    width: 'auto',
  }
});
