import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Typography } from '../atoms/Typography';
import { colors } from '../../constants/colors';

interface StatCardProps {
  number: string;
  label: string;
}

const { width } = Dimensions.get('window');
const cardWidth = (width - 64) / 2;

export const StatCard: React.FC<StatCardProps> = ({ number, label }) => {
  return (
    <View style={styles.container}>
      <Typography variant="h1" color="white" style={styles.number}>
        {number}
      </Typography>
      <Typography variant="body2" color="gray" style={styles.label}>
        {label}
      </Typography>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: cardWidth,
    backgroundColor: colors.primary.medium,
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 24,
    alignItems: 'flex-start',
    height: 120,
    justifyContent: 'space-between',
  },
  number: {
    fontSize: 40,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 44,
  },
  label: {
    fontSize: 14,
    color: '#9CA3AF',
    lineHeight: 16,
  },
});