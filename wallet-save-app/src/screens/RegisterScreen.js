import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { Input, Button, Text } from 'react-native-elements';
import { FontAwesome } from '@expo/vector-icons';
import { register } from '../api/auth';
import { COLORS } from '../config/constants';

const RegisterScreen = ({ navigation }) => {
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{2,30}$/;
    const phoneRegex = /^\+?[\d\s-]{10,}$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;

    if (!formData.firstname) newErrors.firstname = 'El nombre es requerido';
    else if (!nameRegex.test(formData.firstname)) newErrors.firstname = 'Nombre inválido';

    if (!formData.lastname) newErrors.lastname = 'El apellido es requerido';
    else if (!nameRegex.test(formData.lastname)) newErrors.lastname = 'Apellido inválido';

    if (!formData.email) newErrors.email = 'El correo electrónico es requerido';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Correo electrónico inválido';

    if (!formData.phone) newErrors.phone = 'El teléfono es requerido';
    else if (!phoneRegex.test(formData.phone)) newErrors.phone = 'Teléfono inválido';

    if (!formData.password) newErrors.password = 'La contraseña es requerida';
    else if (!passwordRegex.test(formData.password)) {
      newErrors.password = 'La contraseña debe tener al menos 8 caracteres, una letra y un número';
    }

    if (!formData.confirmPassword) newErrors.confirmPassword = 'Confirma tu contraseña';
    else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    try {
      if (!validateForm()) return;

      setLoading(true);
      const { confirmPassword, ...registerData } = formData;
      await register(registerData);
      
      Alert.alert(
        '¡Registro exitoso!',
        'Tu cuenta ha sido creada correctamente. Por favor, inicia sesión.',
        [{ text: 'OK', onPress: () => navigation.replace('Login') }]
      );
    } catch (error) {
      Alert.alert(
        'Error de registro',
        error.error || 'Ha ocurrido un error al crear tu cuenta. Por favor, intenta de nuevo.'
      );
    } finally {
      setLoading(false);
    }
  };

  const updateFormData = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors(prev => ({ ...prev, [key]: null }));
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView 
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.formContainer}>
          <Text h3 style={styles.title}>Crear Cuenta</Text>
          <Text style={styles.subtitle}>Ingresa tus datos para registrarte</Text>

          <Input
            placeholder="Nombre"
            value={formData.firstname}
            onChangeText={(value) => updateFormData('firstname', value)}
            errorMessage={errors.firstname}
            autoCapitalize="words"
            leftIcon={<FontAwesome name="user" size={24} color={COLORS.gray} />}
          />

          <Input
            placeholder="Apellido"
            value={formData.lastname}
            onChangeText={(value) => updateFormData('lastname', value)}
            errorMessage={errors.lastname}
            autoCapitalize="words"
            leftIcon={<FontAwesome name="user" size={24} color={COLORS.gray} />}
          />

          <Input
            placeholder="Correo electrónico"
            value={formData.email}
            onChangeText={(value) => updateFormData('email', value)}
            errorMessage={errors.email}
            autoCapitalize="none"
            keyboardType="email-address"
            leftIcon={<FontAwesome name="envelope" size={24} color={COLORS.gray} />}
          />

          <Input
            placeholder="Teléfono"
            value={formData.phone}
            onChangeText={(value) => updateFormData('phone', value)}
            errorMessage={errors.phone}
            keyboardType="phone-pad"
            leftIcon={<FontAwesome name="phone" size={24} color={COLORS.gray} />}
          />

          <Input
            placeholder="Contraseña"
            value={formData.password}
            onChangeText={(value) => updateFormData('password', value)}
            errorMessage={errors.password}
            secureTextEntry={!showPassword}
            leftIcon={<FontAwesome name="lock" size={24} color={COLORS.gray} />}
            rightIcon={
              <FontAwesome
                name={showPassword ? 'eye-slash' : 'eye'}
                size={24}
                color={COLORS.gray}
                onPress={() => setShowPassword(!showPassword)}
              />
            }
          />

          <Input
            placeholder="Confirmar contraseña"
            value={formData.confirmPassword}
            onChangeText={(value) => updateFormData('confirmPassword', value)}
            errorMessage={errors.confirmPassword}
            secureTextEntry={!showConfirmPassword}
            leftIcon={<FontAwesome name="lock" size={24} color={COLORS.gray} />}
            rightIcon={
              <FontAwesome
                name={showConfirmPassword ? 'eye-slash' : 'eye'}
                size={24}
                color={COLORS.gray}
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              />
            }
          />

          <Button
            title="Registrarse"
            onPress={handleRegister}
            loading={loading}
            disabled={loading}
            buttonStyle={styles.registerButton}
            containerStyle={styles.buttonContainer}
          />

          <Button
            title="¿Ya tienes cuenta? Inicia sesión"
            type="clear"
            onPress={() => navigation.navigate('Login')}
            titleStyle={styles.loginButtonText}
            disabled={loading}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContainer: {
    flexGrow: 1,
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
    marginBottom: 10,
    color: COLORS.primary,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 20,
    color: COLORS.gray,
    fontSize: 16,
  },
  registerButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 25,
    paddingVertical: 12,
  },
  buttonContainer: {
    marginVertical: 10,
  },
  loginButtonText: {
    color: COLORS.primary,
  },
});

export default RegisterScreen; 