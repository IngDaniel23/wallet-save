import React from 'react';
import { View, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { COLORS } from '../config/constants';

const CategoryIcon = ({ name, color, size = 24, style }) => {
  return (
    <View style={[styles.container, { backgroundColor: color }, style]}>
      <FontAwesome name={name} size={size} color={COLORS.white} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CategoryIcon; 