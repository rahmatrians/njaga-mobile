import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { NavIcon } from '../atoms/NavIcon';
import { colors } from '../../constants/colors';

export const BottomNavigation: React.FC = () => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.navItem}>
        <NavIcon name="home" active />
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem}>
        <NavIcon name="lock" />
      </TouchableOpacity>
      <View style={styles.spacer} />
      <TouchableOpacity style={styles.navItem}>
        <NavIcon name="grid" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.navItem}>
        <NavIcon name="settings" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 90,
    backgroundColor: colors.primary.medium,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingBottom: 25,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
  },
  spacer: {
    flex: 1,
  },
});