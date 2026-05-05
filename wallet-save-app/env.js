import { Platform } from 'react-native';
import Constants from 'expo-constants';

const getEnvVars = () => {
  const env = Constants.expoConfig?.extra || {};
  
  // Variables de entorno por ambiente
  const envVars = {
    development: {
      API_BASE_URL: env.apiUrl || 'http://localhost:8000',
      API_BASE_URL_IOS: env.apiUrlIos || 'http://localhost:8000',
      API_BASE_URL_ANDROID: env.apiUrlAndroid || 'http://10.0.2.2:8000',
    },
    production: {
      API_BASE_URL: env.apiUrl || 'https://api.walletsave.com',
      API_BASE_URL_IOS: env.apiUrlIos || 'https://api.walletsave.com',
      API_BASE_URL_ANDROID: env.apiUrlAndroid || 'https://api.walletsave.com',
    },
  };

  // Obtener las variables del ambiente actual
  const currentEnv = envVars[env.appEnv || 'development'];

  // Determinar la URL de la API según la plataforma
  const API_BASE_URL = Platform.select({
    ios: currentEnv.API_BASE_URL_IOS,
    android: currentEnv.API_BASE_URL_ANDROID,
    default: currentEnv.API_BASE_URL,
  });

  return {
    API_BASE_URL,
    API_AUTH_URL: `${API_BASE_URL}/auth`,
    API_CATEGORIES_URL: `${API_BASE_URL}/categories`,
    API_TRANSACTIONS_URL: `${API_BASE_URL}/transactions`,
    APP_ENV: env.appEnv || 'development',
    APP_NAME: Constants.expoConfig?.name || 'WalletSave',
  };
};

export default getEnvVars; 