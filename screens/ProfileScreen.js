import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { colors, typography } from '../config/theme';
import GlassCard from '../components/GlassCard';
import { collection, query, getDocs } from 'firebase/firestore';
import { db } from '../config/firebase';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const [stats, setStats] = useState({ total: 0, bestScore: 0, avgScore: 0 });

  useEffect(() => {
    if (!user) return;
    
    const fetchStats = async () => {
      try {
        const historyRef = collection(db, 'users', user.uid, 'history');
        const q = query(historyRef);
        const querySnapshot = await getDocs(q);
        
        let total = 0;
        let maxScore = 0;
        let sumScore = 0;

        querySnapshot.forEach((doc) => {
          total++;
          const score = doc.data().overallScore || doc.data().score || 0;
          sumScore += score;
          if (score > maxScore) maxScore = score;
        });

        setStats({
          total,
          bestScore: maxScore,
          avgScore: total > 0 ? Math.round(sumScore / total) : 0,
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    fetchStats();
  }, [user]);

  // Generate initials
  const getInitials = () => {
    if (!user?.email) return "AI";
    return user.email.substring(0, 2).toUpperCase();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{getInitials()}</Text>
        </View>
        <Text style={styles.name}>{user?.displayName || 'Resume Pro User'}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.statsRow}>
        <GlassCard style={styles.statCard}>
          <Text style={styles.statLabel}>ANALYSES</Text>
          <Text style={styles.statValue}>{stats.total}</Text>
        </GlassCard>
        
        <GlassCard style={styles.statCard}>
          <Text style={styles.statLabel}>BEST SCORE</Text>
          <Text style={styles.statValue}>{stats.bestScore}</Text>
        </GlassCard>

        <GlassCard style={styles.statCard}>
          <Text style={styles.statLabel}>AVG SCORE</Text>
          <Text style={styles.statValue}>{stats.avgScore}</Text>
        </GlassCard>
      </View>

      <Text style={styles.sectionTitle}>PREFERENCES</Text>
      
      <GlassCard style={styles.menuCard}>
        <TouchableOpacity style={styles.menuItem} onPress={toggleTheme} activeOpacity={0.7}>
          <Text style={styles.menuText}>🌙 Dark Mode</Text>
          <Text style={styles.menuStatus}>{isDarkMode ? 'ON' : 'OFF'}</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.menuItem, styles.menuItemBorder]} 
          onPress={() => alert('Notifications coming in the next update!')}
          activeOpacity={0.7}
        >
          <Text style={styles.menuText}>🔔 Notifications</Text>
          <Text style={styles.menuStatus}>OFF</Text>
        </TouchableOpacity>
      </GlassCard>

      <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
        <Text style={styles.logoutText}>↩ Logout</Text>
      </TouchableOpacity>

      <Text style={styles.version}>V2.0.0 — AI RESUME PRO</Text>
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
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(108, 99, 255, 0.2)',
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatarText: {
    ...typography.heading1,
    color: colors.primary,
  },
  name: {
    ...typography.heading2,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  email: {
    ...typography.body,
    color: colors.textSecondary,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
    gap: 8,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
  },
  statLabel: {
    ...typography.caption,
    fontSize: 10,
    color: colors.textTertiary,
    marginBottom: 8,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  statValue: {
    ...typography.heading2,
    color: colors.success,
  },
  sectionTitle: {
    ...typography.caption,
    color: colors.textTertiary,
    marginBottom: 12,
    marginLeft: 4,
    fontWeight: '700',
    letterSpacing: 1,
  },
  menuCard: {
    padding: 0,
    marginBottom: 32,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
  },
  menuItemBorder: {
    borderTopWidth: 1,
    borderTopColor: colors.borderTertiary,
  },
  menuText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  menuStatus: {
    ...typography.caption,
    color: colors.textTertiary,
    fontWeight: '600',
  },
  logoutBtn: {
    backgroundColor: 'rgba(255, 180, 171, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 180, 171, 0.2)',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 24,
  },
  logoutText: {
    ...typography.body,
    color: colors.danger,
    fontWeight: '600',
  },
  version: {
    ...typography.caption,
    fontSize: 10,
    color: colors.textTertiary,
    textAlign: 'center',
    letterSpacing: 1,
  }
});
