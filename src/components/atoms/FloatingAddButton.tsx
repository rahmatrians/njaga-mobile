import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Typography } from './Typography';
import { colors } from '../../constants/colors';

export const FloatingAddButton: React.FC = () => {
  return (
    <TouchableOpacity style={styles.container}>
      <Typography variant="h2" color="white" style={styles.icon}>
        +
      </Typography>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 100,
    alignSelf: 'center',
    left: '50%',
    marginLeft: -28,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.accent.blue,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  icon: {
    fontSize: 24,
    fontWeight: '300',
  },
});