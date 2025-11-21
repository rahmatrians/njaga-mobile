import React from 'react';
import { View, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { Typography } from '../components/atoms/Typography';
import { StatsGrid } from '../components/organisms/StatsGrid';
import { RecentlyAccessed } from '../components/organisms/RecentlyAccessed';
import { FilterTabs } from '../components/molecules/FilterTabs';
import { FloatingAddButton } from '../components/atoms/FloatingAddButton';
import { BottomNavigation } from '../components/organisms/BottomNavigation';
import { colors } from '../constants/colors';

export const HomeScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Typography variant="h1" color="white" style={styles.title}>
            Njaga
          </Typography>
        </View>

        <StatsGrid />
        
        <View style={styles.section}>
          <Typography variant="h3" color="white" style={styles.sectionTitle}>
            Recently Accessed
          </Typography>
          <RecentlyAccessed />
        </View>

        <View style={styles.filterSection}>
          <FilterTabs />
        </View>
        
        <View style={styles.bottomSpacing} />
      </ScrollView>

      <FloatingAddButton />
      <BottomNavigation />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary.dark,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  filterSection: {
    paddingHorizontal: 24,
    marginTop: 32,
  },
  bottomSpacing: {
    height: 140,
  },
});