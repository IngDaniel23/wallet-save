import axios from 'axios';
import { ENV } from '../config/constants';
import { getToken } from '../utils/storage';

// Obtener todas las transacciones con paginación
export const getTransactions = async (page = 1, limit = 10, startDate, endDate) => {
  try {
    let url = `${ENV.API_TRANSACTIONS_URL}?page=${page}&limit=${limit}`;
    if (startDate && endDate) {
      url += `&startDate=${startDate}&endDate=${endDate}`;
    }
    
    const token = await getToken();
    console.log('URL de la petición:', url);
    console.log('Token:', token);

    if (!token) {
      throw new Error('No se encontró el token de autenticación');
    }

    const response = await axios.get(url, {
      headers: {
        token: token
      }
    });

    console.log('Respuesta del servidor:', response.data);

    if (!response.data) {
      throw new Error('La respuesta del servidor está vacía');
    }

    return response.data;
  } catch (error) {
    console.error('Error completo:', error);
    console.error('Detalles del error:', {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status
    });
    
    if (error.response?.status === 401) {
      throw new Error('Sesión expirada o token inválido');
    }
    
    throw error.response?.data?.error || error.message || 'Error al obtener las transacciones';
  }
};

// Obtener balance y estadísticas
export const getBalance = async (startDate, endDate) => {
  try {
    let url = `${ENV.API_TRANSACTIONS_URL}/balance`;
    if (startDate && endDate) {
      url += `?startDate=${startDate}&endDate=${endDate}`;
    }
    
    const token = await getToken();
    const response = await axios.get(url, {
      headers: {
        token: token
      }
    });
    return response.data;
  } catch (error) {
    throw error.response?.data?.error || 'Error al obtener el balance';
  }
};

// Crear una nueva transacción
export const createTransaction = async (transactionData) => {
  try {
    const token = await getToken();
    const response = await axios.post(`${ENV.API_TRANSACTIONS_URL}`, transactionData, {
      headers: {
        token: token
      }
    });
    return response.data;
  } catch (error) {
    throw error.response?.data?.error || 'Error al crear la transacción';
  }
};

// Actualizar una transacción
export const updateTransaction = async (transactionId, transactionData) => {
  try {
    const token = await getToken();
    const response = await axios.put(`${ENV.API_TRANSACTIONS_URL}/${transactionId}`, transactionData, {
      headers: {
        token: token
      }
    });
    return response.data;
  } catch (error) {
    throw error.response?.data?.error || 'Error al actualizar la transacción';
  }
};

// Eliminar una transacción
export const deleteTransaction = async (transactionId) => {
  try {
    const token = await getToken();
    const response = await axios.delete(`${ENV.API_TRANSACTIONS_URL}/${transactionId}`, {
      headers: {
        token: token
      }
    });
    return response.data;
  } catch (error) {
    throw error.response?.data?.error || 'Error al eliminar la transacción';
  }
}; 