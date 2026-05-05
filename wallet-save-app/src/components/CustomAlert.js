import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Overlay, Text, Button } from 'react-native-elements';
import { colors } from '../theme/colors';

const CustomAlert = ({ isVisible, title, message, onConfirm, confirmText = 'OK' }) => {
  return (
    <Overlay
      isVisible={isVisible}
      onBackdropPress={onConfirm}
      overlayStyle={styles.overlay}
    >
      <View style={styles.container}>
        <Text h4 style={styles.title}>{title}</Text>
        <Text style={styles.message}>{message}</Text>
        <Button
          title={confirmText}
          onPress={onConfirm}
          containerStyle={styles.buttonContainer}
          buttonStyle={[styles.button, { backgroundColor: colors.primary }]}
        />
      </View>
    </Overlay>
  );
};

const styles = StyleSheet.create({
  overlay: {
    width: '80%',
    borderRadius: 10,
    padding: 20,
    backgroundColor: colors.background,
  },
  container: {
    alignItems: 'center',
  },
  title: {
    marginBottom: 10,
    textAlign: 'center',
    color: colors.black,
  },
  message: {
    marginBottom: 20,
    textAlign: 'center',
    color: colors.gray,
  },
  buttonContainer: {
    width: '100%',
  },
  button: {
    borderRadius: 25,
  },
});

export default CustomAlert; 