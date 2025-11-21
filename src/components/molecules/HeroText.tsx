import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Typography } from '../atoms/Typography';

export const HeroText: React.FC = () => {
  return (
    <View style={styles.container}>
      <Typography variant="h2" style={styles.text}>
        Help you to remember
      </Typography>
      <Typography variant="h2" style={styles.text}>
        your account
      </Typography>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  text: {
    textAlign: 'center',
  },
});