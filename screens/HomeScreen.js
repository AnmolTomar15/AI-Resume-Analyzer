import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, typography } from '../config/theme';
import PrimaryButton from '../components/PrimaryButton';
import ResumeHistoryItem from '../components/ResumeHistoryItem';
import TrendChart from '../components/TrendChart';
import { useAuth } from '../context/AuthContext';
import { collection, query, onSnapshot, orderBy, getDoc, doc } from 'firebase/firestore';
import { db } from '../config/firebase';
import NetInfo from '@react-native-community/netinfo';

const HomeScreen = ({ navigation }) => {
  const { user, logout } = useAuth();
  const [history, setHistory] = useState([]);
  const [userName, setUserName] = useState('');
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    if (!user) return;

    // Fetch user name
    const fetchUser = async () => {
      try {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
          setUserName(userDoc.data().name || '');
        }
      } catch (error) {
        console.error("Error fetching user data", error);
      }
    };
    fetchUser();

    // Subscribe to history
    const historyRef = collection(db, 'users', user.uid, 'history');
    const q = query(historyRef, orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const historyData = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        historyData.push({
          id: docSnap.id,
          ...data,
          date: data.createdAt ? data.createdAt.toDate().toLocaleDateString() : 'N/A'
        });
      });
      setHistory(historyData);
    });

    return () => unsubscribe();
  }, [user]);

  useEffect(() => {
    const unsubscribeNetInfo = NetInfo.addEventListener(state => {
      setIsOffline(!state.isConnected);
    });
    return () => unsubscribeNetInfo();
  }, []);

  const renderItem = useCallback(({ item }) => (
    <ResumeHistoryItem 
      item={item} 
      onPress={() => navigation.navigate('AnalysisResult', { result: item, jobTitle: item.jobTitle, fileName: item.fileName })} 
    />
  ), [navigation]);

  const getItemLayout = useCallback((data, index) => (
    { length: 85, offset: 85 * index, index }
  ), []);

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>No Analyses Yet</Text>
      <Text style={styles.emptySubtitle}>
        Submit your first resume to see AI feedback here.
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      {isOffline && (
        <View style={styles.offlineBanner}>
          <Text style={styles.offlineText}>No Internet Connection</Text>
        </View>
      )}
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.title}>Good morning{userName ? `, ${userName}` : ''} 👋</Text>
              <Text style={styles.subtitle}>Ready to optimize?</Text>
            </View>
          </View>
        </View>

        <FlatList
          ListHeaderComponent={
            <View style={styles.content}>
              <TrendChart history={history} />
              
              <PrimaryButton 
                title="Quick Analyze" 
                onPress={() => navigation.navigate('ResumeInput')} 
                style={styles.actionBtn}
              />
              
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Recent Analyses</Text>
                <TouchableOpacity onPress={() => {/* Navigation to full history if needed */}}>
                  <Text style={styles.viewAllText}>View All</Text>
                </TouchableOpacity>
              </View>
            </View>
          }
          data={history.slice(0, 10)} // Show only recent 10 on home
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          getItemLayout={getItemLayout}
          ListEmptyComponent={renderEmptyState}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.backgroundPrimary,
  },
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  title: {
    ...typography.heading2,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  content: {
    paddingHorizontal: 20,
  },
  actionBtn: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    ...typography.heading2,
    fontSize: 18,
    color: colors.textPrimary,
  },
  viewAllText: {
    ...typography.caption,
    color: colors.primary,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: colors.cardSurface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderTertiary,
    marginTop: 8,
  },
  emptyTitle: {
    ...typography.heading2,
    fontSize: 16,
    color: colors.textPrimary,
    marginBottom: 8,
  },
  emptySubtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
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

export default HomeScreen;
