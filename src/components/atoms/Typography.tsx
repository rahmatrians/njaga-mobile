import React from 'react';
import { Text, StyleSheet, TextStyle } from 'react-native';
import { colors } from '../../constants/colors';

interface TypographyProps {
  children: React.ReactNode;
  variant?: 'h1' | 'h2' | 'body' | 'caption';
  color?: string;
  style?: TextStyle;
}

export const Typography: React.FC<TypographyProps> = ({
  children,
  variant = 'body',
  color = colors.neutral.white,
  style,
}) => {
  return (
    <Text style={[styles[variant], { color }, style]}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  h1: {
    fontSize: 32,
    fontFamily: 'Poppins-Bold',
    letterSpacing: 1,
  },
  h2: {
    fontSize: 24,
    fontFamily: 'Poppins-SemiBold',
    lineHeight: 32,
  },
  body: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
  },
  caption: {
    fontSize: 14,
    fontFamily: 'Poppins-Light',
  },
});