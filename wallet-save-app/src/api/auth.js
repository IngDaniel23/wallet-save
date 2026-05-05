import axios from 'axios';
import { ENV } from '../config/constants';

// Configuración global de axios
const axiosInstance = axios.create({
  timeout: 10000, // 10 segundos de timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

export const register = async (userData) => {
  try {
    const response = await axiosInstance.post(`${ENV.API_AUTH_URL}/register`, userData);
    return response.data;
  } catch (error) {
    console.log('Error en registro:', error);
    if (error.code === 'ECONNABORTED') {
      throw { error: 'Tiempo de espera agotado. Por favor, verifica tu conexión.' };
    }
    if (!error.response) {
      throw { error: 'Error de conexión. Verifica que el servidor esté activo y accesible.' };
    }
    throw error.response?.data || { error: 'Error de conexión con el servidor' };
  }
};

export const login = async (credentials) => {
  try {
    console.log('Intentando iniciar sesión con:', credentials.email);
    const response = await axiosInstance.post(`${ENV.API_AUTH_URL}/login`, credentials);
    console.log('Respuesta del servidor:', response.data);
    
    if (!response.data.token) {
      console.error('No se recibió token en la respuesta:', response.data);
      throw new Error('No se recibió el token de autenticación');
    }
    
    return response.data;
  } catch (error) {
    console.log('Error completo en login:', error);
    if (error.code === 'ECONNABORTED') {
      throw { error: 'Tiempo de espera agotado. Por favor, verifica tu conexión.' };
    }
    if (!error.response) {
      throw { error: 'Error de conexión. Verifica que el servidor esté activo y accesible.' };
    }
    throw error.response?.data || { error: 'Error de conexión con el servidor' };
  }
};

export const forgotPassword = async (email) => {
  try {
    const response = await axiosInstance.post(`${ENV.API_AUTH_URL}/forgot-password`, { email });
    return response.data;
  } catch (error) {
    if (error.code === 'ECONNABORTED') {
      throw { error: 'Tiempo de espera agotado. Por favor, verifica tu conexión.' };
    }
    if (!error.response) {
      throw { error: 'Error de conexión. Verifica que el servidor esté activo y accesible.' };
    }
    throw error.response?.data || { error: 'Error de conexión con el servidor' };
  }
};

export const resetPassword = async (email, password) => {
  try {
    const response = await axiosInstance.patch(`${ENV.API_AUTH_URL}/reset-password`, { email, password });
    return response.data;
  } catch (error) {
    if (error.code === 'ECONNABORTED') {
      throw { error: 'Tiempo de espera agotado. Por favor, verifica tu conexión.' };
    }
    if (!error.response) {
      throw { error: 'Error de conexión. Verifica que el servidor esté activo y accesible.' };
    }
    throw error.response?.data || { error: 'Error de conexión con el servidor' };
  }
}; 