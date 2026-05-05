import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, typography } from '../config/theme';

const ResumeHistoryItem = ({ item, onPress }) => {
  const score = item.overallScore || item.score || 0;
  
  const getMatchColor = () => {
    if (item.jobMatchScore >= 80) return colors.success;
    if (item.jobMatchScore >= 60) return colors.warning;
    return colors.danger;
  };

  const getAtsStatus = () => {
    const ats = item.atsScore || 0;
    if (ats >= 80) return { text: 'ATS PASSED', color: colors.success };
    if (ats >= 60) return { text: 'ATS WARNING', color: colors.warning };
    return { text: 'ATS FAILED', color: colors.danger };
  };

  const atsStatus = getAtsStatus();
  const kwCount = item.keywordSuggestions?.length || 0;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.header}>
        <View style={styles.titleInfo}>
          <Text style={styles.fileName} numberOfLines={1}>{item.fileName || 'resume.pdf'}</Text>
          <Text style={styles.jobTitle} numberOfLines={1}>{item.jobTitle || 'General Resume'}</Text>
        </View>
        {item.jobMatchScore != null && (
          <View style={[styles.matchBadge, { borderColor: getMatchColor() + '40', backgroundColor: getMatchColor() + '15' }]}>
            <Text style={[styles.matchText, { color: getMatchColor() }]}>{item.jobMatchScore}% MATCH</Text>
          </View>
        )}
      </View>

      <View style={styles.footer}>
        <View style={styles.tagsContainer}>
          <View style={[styles.tag, { backgroundColor: atsStatus.color + '20' }]}>
            <Text style={[styles.tagText, { color: atsStatus.color }]}>{atsStatus.text}</Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>KEYWORDS: {kwCount}</Text>
          </View>
        </View>
        <Text style={styles.date}>{item.date}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(26, 26, 46, 0.7)',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleInfo: {
    flex: 1,
    paddingRight: 12,
  },
  fileName: {
    ...typography.body,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  jobTitle: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  matchBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 9999,
    borderWidth: 1,
  },
  matchText: {
    fontSize: 10,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tagsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  tag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  tagText: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  date: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textTertiary,
  },
});

export default React.memo(ResumeHistoryItem);
