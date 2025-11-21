import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';

interface NavIconProps {
  name: 'home' | 'lock' | 'grid' | 'settings';
  active?: boolean;
}

export const NavIcon: React.FC<NavIconProps> = ({ name, active = false }) => {
  const getIconPath = () => {
    switch (name) {
      case 'home':
        return (
          <View style={styles.homeIcon}>
            <View style={[styles.homeBase, active && styles.activeIcon]} />
            <View style={[styles.homeRoof, active && styles.activeIcon]} />
          </View>
        );
      case 'lock':
        return (
          <View style={styles.lockIcon}>
            <View style={[styles.lockBody, active && styles.activeIcon]} />
            <View style={[styles.lockShackle, active && styles.activeIcon]} />
          </View>
        );
      case 'grid':
        return (
          <View style={styles.gridIcon}>
            <View style={[styles.gridDot, active && styles.activeIcon]} />
            <View style={[styles.gridDot, active && styles.activeIcon]} />
            <View style={[styles.gridDot, active && styles.activeIcon]} />
            <View style={[styles.gridDot, active && styles.activeIcon]} />
          </View>
        );
      case 'settings':
        return (
          <View style={[styles.settingsIcon, active && styles.activeIcon]} />
        );
      default:
        return null;
    }
  };

  return <View style={styles.container}>{getIconPath()}</View>;
};

const styles = StyleSheet.create({
  container: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  homeIcon: {
    width: 20,
    height: 18,
  },
  homeBase: {
    width: 16,
    height: 12,
    backgroundColor: '#6B7280',
    borderRadius: 2,
    position: 'absolute',
    bottom: 0,
    left: 2,
  },
  homeRoof: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#6B7280',
    position: 'absolute',
    top: 0,
  },
  lockIcon: {
    width: 16,
    height: 20,
  },
  lockBody: {
    width: 16,
    height: 12,
    backgroundColor: '#6B7280',
    borderRadius: 3,
    position: 'absolute',
    bottom: 0,
  },
  lockShackle: {
    width: 10,
    height: 8,
    borderWidth: 2,
    borderColor: '#6B7280',
    borderRadius: 5,
    borderBottomWidth: 0,
    position: 'absolute',
    top: 0,
    left: 3,
  },
  gridIcon: {
    width: 16,
    height: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridDot: {
    width: 6,
    height: 6,
    backgroundColor: '#6B7280',
    borderRadius: 3,
    marginBottom: 4,
  },
  settingsIcon: {
    width: 18,
    height: 18,
    backgroundColor: '#6B7280',
    borderRadius: 9,
    position: 'relative',
  },
  activeIcon: {
    backgroundColor: colors.accent.blue,
    borderColor: colors.accent.blue,
  },
});