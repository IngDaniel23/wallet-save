import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Input, Button, Text } from 'react-native-elements';
import { FontAwesome } from '@expo/vector-icons';
import { COLORS } from '../config/constants';
import { login } from '../api/auth';
import { setToken } from '../utils/storage';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!email) newErrors.email = 'El correo electrónico es requerido';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'El correo electrónico no es válido';
    if (!password) newErrors.password = 'La contraseña es requerida';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    try {
      if (!validateForm()) return;
      
      setLoading(true);
      const response = await login({ email, password });
      
      if (!response || !response.token) {
        throw new Error('No se recibió el token de autenticación');
      }
      
      await setToken(response.token);
      console.log('Token guardado:', response.token);
      
      navigation.reset({
        index: 0,
        routes: [{ name: 'Main' }],
      });
    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      Alert.alert(
        'Error de inicio de sesión',
        error.message || error.error || 'Error al intentar iniciar sesión. Por favor, intenta de nuevo.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.formContainer}>
        <Text h3 style={styles.title}>Iniciar Sesión</Text>
        
        <Input
          placeholder="Correo electrónico"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            if (errors.email) setErrors(prev => ({ ...prev, email: null }));
          }}
          autoCapitalize="none"
          keyboardType="email-address"
          leftIcon={<FontAwesome name="envelope" size={24} color={COLORS.gray} />}
          errorMessage={errors.email}
          errorStyle={styles.errorText}
        />

        <Input
          placeholder="Contraseña"
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            if (errors.password) setErrors(prev => ({ ...prev, password: null }));
          }}
          secureTextEntry
          leftIcon={<FontAwesome name="lock" size={24} color={COLORS.gray} />}
          errorMessage={errors.password}
          errorStyle={styles.errorText}
        />

        <Button
          title="Iniciar Sesión"
          onPress={handleLogin}
          loading={loading}
          disabled={loading}
          buttonStyle={styles.loginButton}
        />

        <Button
          title="¿No tienes cuenta? Regístrate"
          type="clear"
          onPress={() => navigation.navigate('Register')}
          titleStyle={styles.registerButtonText}
          disabled={loading}
        />

        <Button
          title="¿Olvidaste tu contraseña?"
          type="clear"
          onPress={() => navigation.navigate('ForgotPassword')}
          titleStyle={styles.forgotButtonText}
          disabled={loading}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    padding: 20,
  },
  formContainer: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 10,
    elevation: 3,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  title: {
    textAlign: 'center',
    marginBottom: 30,
    color: COLORS.primary,
  },
  loginButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 25,
    marginVertical: 10,
    paddingVertical: 12,
  },
  registerButtonText: {
    color: COLORS.primary,
  },
  forgotButtonText: {
    color: COLORS.gray,
  },
  errorText: {
    color: COLORS.danger,
    fontSize: 12,
  },
});

export default LoginScreen; 