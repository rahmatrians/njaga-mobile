import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { AuthTemplate } from '../components/templates/AuthTemplate';
import { Logo } from '../components/molecules/Logo';
import { HeroText } from '../components/molecules/HeroText';
import { Button } from '../components/atoms/Button';
import { useAuth } from '../contexts/AuthContext';

const { width } = Dimensions.get('window');

export const LoginScreen: React.FC = () => {
  const { signInWithGoogle, loading } = useAuth();

  return (
    <AuthTemplate>
      <View style={styles.topSection}>
        <Logo />
      </View>
      
      <View style={styles.middleSection} />
      
      <View style={styles.bottomSection}>
        <HeroText />
        <Button
          title="Sign in with Google"
          onPress={signInWithGoogle}
          style={styles.button}
        />
      </View>
    </AuthTemplate>
  );
};

const styles = StyleSheet.create({
  topSection: {
    alignItems: 'center',
    paddingTop: 80,
  },
  middleSection: {
    flex: 1,
  },
  bottomSection: {
    alignItems: 'center',
    paddingBottom: 50,
  },
  button: {
    width: width - 80,
    marginTop: 50,
  },
});