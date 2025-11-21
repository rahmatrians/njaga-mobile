import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BackgroundDecoration } from '../organisms/BackgroundDecoration';
import { colors } from '../../constants/colors';

interface AuthTemplateProps {
  children: React.ReactNode;
}

export const AuthTemplate: React.FC<AuthTemplateProps> = ({ children }) => {
  return (
    <LinearGradient
      colors={[colors.primary.dark, colors.primary.medium, colors.primary.light]}
      style={styles.container}
    >
      <BackgroundDecoration />
      <View style={styles.content}>
        {children}
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 40,
    zIndex: 3,
  },
});