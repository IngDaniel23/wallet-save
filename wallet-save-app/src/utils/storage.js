import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

export const TOKEN_KEY = '@wallet_token';

const isWeb = Platform.OS === 'web';

export const getToken = async () => {
  try {
    if (isWeb) {
      const token = localStorage.getItem(TOKEN_KEY);
      console.log('Token obtenido (Web):', token);
      return token;
    } else {
      const token = await AsyncStorage.getItem(TOKEN_KEY);
      console.log('Token obtenido (Mobile):', token);
      return token;
    }
  } catch (error) {
    console.error('Error al obtener el token:', error);
    return null;
  }
};

export const setToken = async (token) => {
  try {
    if (isWeb) {
      localStorage.setItem(TOKEN_KEY, token);
      console.log('Token guardado (Web):', token);
    } else {
      await AsyncStorage.setItem(TOKEN_KEY, token);
      console.log('Token guardado (Mobile):', token);
    }
  } catch (error) {
    console.error('Error al guardar el token:', error);
  }
};

export const removeToken = async () => {
  try {
    if (isWeb) {
      localStorage.removeItem(TOKEN_KEY);
      console.log('Token eliminado (Web)');
    } else {
      await AsyncStorage.removeItem(TOKEN_KEY);
      console.log('Token eliminado (Mobile)');
    }
  } catch (error) {
    console.error('Error al eliminar el token:', error);
  }
}; 