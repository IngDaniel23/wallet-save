const path = require('path');
const dotenv = require('dotenv');

// Determinar el ambiente
const ENV = process.env.APP_ENV || 'development';
const envPath = path.resolve(__dirname, `.env.${ENV}`);

// Cargar variables de entorno
dotenv.config({ path: envPath });

module.exports = {
  name: process.env.APP_NAME || 'WalletSave',
  version: '1.0.0',
  extra: {
    apiUrl: process.env.API_URL,
    apiUrlIos: process.env.API_URL_IOS,
    apiUrlAndroid: process.env.API_URL_ANDROID,
    appEnv: ENV,
  },
}; 