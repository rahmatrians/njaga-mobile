import React from 'react';
import { View, StyleSheet } from 'react-native';
import { StatCard } from '../molecules/StatCard';

export const StatsGrid: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <StatCard number="17" label="Social Media" />
        <StatCard number="2" label="E-Commerce" />
      </View>
      <View style={styles.row}>
        <StatCard number="4" label="Bank" />
        <StatCard number="26" label="Work" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    marginBottom: 0,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
});