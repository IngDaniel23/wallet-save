import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Text } from 'react-native-elements';
import { colors } from '../theme/colors';

const Logo = ({ size = 'large' }) => {
  const logoSize = size === 'large' ? 120 : size === 'medium' ? 80 : 50;
  const fontSize = size === 'large' ? 32 : size === 'medium' ? 24 : 18;

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/icon.png')}
        style={[styles.logo, { width: logoSize, height: logoSize }]}
      />
      <Text h1 style={[styles.text, { fontSize }]}>Wallet Save</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  logo: {
    resizeMode: 'contain',
    marginBottom: 10,
  },
  text: {
    color: colors.primary,
    fontWeight: 'bold',
  },
});

export default Logo; 