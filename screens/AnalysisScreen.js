import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert, Text } from 'react-native';
import { colors, typography } from '../config/theme';
import ScoreRing from '../components/ScoreRing';
import ScoreRow from '../components/ScoreRow';
import AnalysisCard from '../components/AnalysisCard';
import SkillChip from '../components/SkillChip';
import KeywordChip from '../components/KeywordChip';
import PrimaryButton from '../components/PrimaryButton';
import GlassCard from '../components/GlassCard';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { useAuth } from '../context/AuthContext';
import * as Sharing from 'expo-sharing';

const AnalysisScreen = ({ route, navigation }) => {
  const { user } = useAuth();
  
  // result comes from the API response
  const analysisData = route.params?.result || {};
  const jobTitle = route.params?.jobTitle || "Analyzed Resume";
  const fileName = route.params?.fileName || "resume.pdf";
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!user) return;
    setIsSaving(true);
    try {
      const historyRef = collection(db, 'users', user.uid, 'history');
      await addDoc(historyRef, {
        overallScore: analysisData.overallScore,
        atsScore: analysisData.atsScore,
        jobMatchScore: analysisData.jobMatchScore || null,
        jobTitle: jobTitle,
        fileName: fileName,
        createdAt: new Date(),
        strengths: analysisData.strengths || [],
        weaknesses: analysisData.weaknesses || [],
        suggestions: analysisData.suggestions || [],
        foundSkills: analysisData.foundSkills || [],
        missingSkills: analysisData.missingSkills || [],
        keywordSuggestions: analysisData.keywordSuggestions || [],
      });
      navigation.navigate('Home');
    } catch (error) {
      console.error("Save failed", error);
      Alert.alert("Error", "Failed to save analysis.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleShare = async () => {
    // Basic share functionality - would be expanded with expo-print for PDF export in a real scenario
    Alert.alert("Share", "Share functionality will generate a PDF summary to share.");
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <GlassCard style={styles.scoreSection}>
          <Text style={styles.scoreLabel}>OVERALL SCORE</Text>
          <ScoreRing score={analysisData.overallScore || 0} size={150} strokeWidth={12} />
          <ScoreRow atsScore={analysisData.atsScore || 0} matchScore={analysisData.jobMatchScore} />
        </GlassCard>

        {/* Skills Gap Analysis */}
        {((analysisData.foundSkills?.length > 0) || (analysisData.missingSkills?.length > 0)) && (
          <GlassCard style={styles.cardsSection}>
            <Text style={styles.sectionTitle}>Skills Gap Analysis</Text>
            <View style={styles.chipsContainer}>
              {analysisData.foundSkills?.map((skill, index) => (
                <SkillChip key={`found-${index}`} skill={skill} isMissing={false} />
              ))}
              {analysisData.missingSkills?.map((skill, index) => (
                <SkillChip key={`missing-${index}`} skill={skill} isMissing={true} />
              ))}
            </View>
          </GlassCard>
        )}

        <View style={styles.cardsSection}>
          <AnalysisCard 
            title="Strengths" 
            items={analysisData.strengths || []} 
            type="strengths" 
          />
          <AnalysisCard 
            title="Weaknesses" 
            items={analysisData.weaknesses || []} 
            type="weaknesses" 
          />
          <AnalysisCard 
            title="Suggestions" 
            items={analysisData.suggestions || []} 
            type="suggestions" 
          />
        </View>

        {/* Keywords */}
        {analysisData.keywordSuggestions?.length > 0 && (
          <GlassCard style={styles.cardsSection}>
            <Text style={styles.sectionTitle}>Keywords to Add</Text>
            <Text style={styles.subtitle}>Tap to copy a keyword.</Text>
            <View style={styles.chipsContainer}>
              {analysisData.keywordSuggestions.map((kw, index) => (
                <KeywordChip key={index} keyword={kw} />
              ))}
            </View>
          </GlassCard>
        )}

        <PrimaryButton 
          title="Save Analysis" 
          onPress={handleSave} 
          loading={isSaving}
          style={styles.actionBtn}
        />
        
        <PrimaryButton 
          title="Share Report" 
          onPress={handleShare} 
          style={styles.shareBtn}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundPrimary,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 40,
    paddingBottom: 60,
  },
  scoreSection: {
    alignItems: 'center',
    marginBottom: 20,
    paddingVertical: 24,
  },
  scoreLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: 16,
    letterSpacing: 1,
  },
  cardsSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    ...typography.heading2,
    color: colors.textPrimary,
    marginBottom: 12,
  },
  subtitle: {
    ...typography.caption,
    color: colors.textTertiary,
    marginBottom: 16,
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  actionBtn: {
    marginTop: 8,
  },
  shareBtn: {
    marginTop: 12,
    opacity: 0.8,
  }
});

export default AnalysisScreen;
