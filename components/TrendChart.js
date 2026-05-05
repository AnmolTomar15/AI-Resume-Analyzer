import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { colors, typography } from '../config/theme';
import GlassCard from './GlassCard';

const screenWidth = Dimensions.get('window').width;

export default function TrendChart({ history }) {
  if (!history || history.length < 2) {
    return (
      <GlassCard style={styles.emptyCard}>
        <Text style={styles.emptyTitle}>Score Trend</Text>
        <Text style={styles.emptySubtitle}>Complete at least 2 analyses to see your progress chart.</Text>
      </GlassCard>
    );
  }

  // Get last 5 analyses in chronological order (oldest to newest for the chart)
  const chartData = [...history].reverse().slice(-5);
  
  const data = {
    labels: chartData.map(item => {
      // Just show day/month like "10/24"
      const date = new Date(item.createdAt?.seconds * 1000 || item.createdAt);
      return `${date.getMonth()+1}/${date.getDate()}`;
    }),
    datasets: [
      {
        data: chartData.map(item => item.overallScore || item.score || 0),
        color: (opacity = 1) => `rgba(108, 99, 255, ${opacity})`, // primary color
        strokeWidth: 3
      }
    ],
  };

  const chartConfig = {
    backgroundColor: 'transparent',
    backgroundGradientFrom: colors.cardSurface,
    backgroundGradientFromOpacity: 0,
    backgroundGradientTo: colors.cardSurface,
    backgroundGradientToOpacity: 0,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(199, 196, 216, ${opacity})`, // textSecondary
    style: {
      borderRadius: 16
    },
    propsForDots: {
      r: "4",
      strokeWidth: "2",
      stroke: colors.primary
    }
  };

  // Calculate improvement
  const firstScore = chartData[0].overallScore || chartData[0].score || 0;
  const lastScore = chartData[chartData.length - 1].overallScore || chartData[chartData.length - 1].score || 0;
  const diff = lastScore - firstScore;
  const improvement = diff > 0 ? `+${diff}` : diff;

  return (
    <GlassCard style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>Score Trend</Text>
        {diff !== 0 && (
          <Text style={[styles.improvement, { color: diff > 0 ? colors.success : colors.danger }]}>
            {improvement} PTS OVERALL
          </Text>
        )}
      </View>
      
      <LineChart
        data={data}
        width={screenWidth - 72} // padding
        height={180}
        chartConfig={chartConfig}
        bezier
        style={styles.chart}
        withVerticalLines={false}
      />
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    marginBottom: 20,
  },
  emptyCard: {
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    ...typography.heading2,
    color: colors.textPrimary,
    marginBottom: 8,
  },
  emptySubtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  title: {
    ...typography.heading2,
    color: colors.textPrimary,
  },
  improvement: {
    ...typography.caption,
    fontWeight: '700',
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
    marginLeft: -10, // Adjust chart to fit better inside the card
  }
});
