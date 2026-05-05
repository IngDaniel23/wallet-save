import axios from 'axios';
import { ENV } from '../config/constants';
import { getToken } from '../utils/storage';

// Obtener todas las categorías
export const getCategories = async () => {
  try {
    console.log("URL: "+ENV.API_CATEGORIES_URL);
    const token = await getToken();
    console.log("Token para la petición:", token);
    
    if (!token) {
      throw new Error('No hay token de autenticación');
    }

    const response = await axios.get(`${ENV.API_CATEGORIES_URL}`, {
      headers: {
        token: token
      }
    });
    return response.data;
  } catch (error) {
    console.log("Error completo:", error);
    if (error.response) {
      // Error de respuesta del servidor
      console.log("Estado:", error.response.status);
      console.log("Datos:", error.response.data);
      console.log("Headers:", error.response.headers);
      
      if (error.response.status === 403) {
        throw new Error('No autorizado. Por favor, inicie sesión nuevamente.');
      }
    } else if (error.request) {
      // Error de red
      console.log("Error de red:", error.request);
      throw new Error('Error de conexión. Verifique su conexión a internet.');
    }
    throw error.response?.data?.error || error.message || 'Error al obtener las categorías';
  }
};

// Crear una nueva categoría
export const createCategory = async (categoryData) => {
  try {
    const token = await getToken();
    if (!token) {
      throw new Error('No hay token de autenticación');
    }

    const response = await axios.post(`${ENV.API_CATEGORIES_URL}`, categoryData, {
      headers: {
        token: token
      }
    });
    return response.data;
  } catch (error) {
    console.log("Error completo:", error);
    if (error.response?.status === 403) {
      throw new Error('No autorizado. Por favor, inicie sesión nuevamente.');
    }
    throw error.response?.data?.error || error.message || 'Error al crear la categoría';
  }
};

// Actualizar una categoría
export const updateCategory = async (categoryId, categoryData) => {
  try {
    const token = await getToken();
    if (!token) {
      throw new Error('No hay token de autenticación');
    }

    const response = await axios.put(`${ENV.API_CATEGORIES_URL}/${categoryId}`, categoryData, {
      headers: {
        token: token
      }
    });
    return response.data;
  } catch (error) {
    console.log("Error completo:", error);
    if (error.response?.status === 403) {
      throw new Error('No autorizado. Por favor, inicie sesión nuevamente.');
    }
    throw error.response?.data?.error || error.message || 'Error al actualizar la categoría';
  }
};

// Eliminar una categoría
export const deleteCategory = async (categoryId) => {
  try {
    const token = await getToken();
    if (!token) {
      throw new Error('No hay token de autenticación');
    }

    const response = await axios.delete(`${ENV.API_CATEGORIES_URL}/${categoryId}`, {
      headers: {
        token: token
      }
    });
    return response.data;
  } catch (error) {
    console.log("Error completo:", error);
    if (error.response?.status === 403) {
      throw new Error('No autorizado. Por favor, inicie sesión nuevamente.');
    }
    throw error.response?.data?.error || error.message || 'Error al eliminar la categoría';
  }
}; 