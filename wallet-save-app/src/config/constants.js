import { Platform } from 'react-native';
import getEnvVars from '../../env';

// Obtener variables de entorno
export const ENV = getEnvVars();

// Colors
export const COLORS = {
  primary: '#4CAF50',
  primaryLight: '#81C784',
  primaryDark: '#388E3C',
  secondary: '#2196F3',
  secondaryLight: '#64B5F6',
  secondaryDark: '#1976D2',
  background: '#F5F5F5',
  surface: '#FFFFFF',
  error: '#F44336',
  warning: '#FFC107',
  info: '#2196F3',
  success: '#4CAF50',
  text: {
    primary: '#212121',
    secondary: '#757575',
    disabled: '#9E9E9E',
    hint: '#9E9E9E',
  },
  white: '#FFFFFF',
  black: '#000000',
  border: '#E0E0E0',
  divider: '#BDBDBD',
  gray: '#757575',
  darkGray: '#424242',
  lightGray: '#E0E0E0',
  danger: '#F44336',
};

// Tipos de transacción
export const TRANSACTION_TYPES = {
  INCOME: 'income',
  EXPENSE: 'expense',
};

// Categorías predefinidas
export const DEFAULT_CATEGORIES = {
  [TRANSACTION_TYPES.INCOME]: [
    { id: 'salary', name: 'Salario', icon: 'money', color: COLORS.success },
    { id: 'investment', name: 'Inversiones', icon: 'line-chart', color: '#9C27B0' },
    { id: 'gift', name: 'Regalos', icon: 'gift', color: '#E91E63' },
    { id: 'other_income', name: 'Otros Ingresos', icon: 'plus-circle', color: '#607D8B' },
  ],
  [TRANSACTION_TYPES.EXPENSE]: [
    { id: 'food', name: 'Alimentación', icon: 'cutlery', color: '#FF9800' },
    { id: 'transport', name: 'Transporte', icon: 'car', color: '#795548' },
    { id: 'home', name: 'Hogar', icon: 'home', color: '#3F51B5' },
    { id: 'entertainment', name: 'Entretenimiento', icon: 'film', color: '#673AB7' },
    { id: 'health', name: 'Salud', icon: 'medkit', color: '#F44336' },
    { id: 'education', name: 'Educación', icon: 'graduation-cap', color: '#009688' },
    { id: 'shopping', name: 'Compras', icon: 'shopping-cart', color: '#FF4081' },
    { id: 'bills', name: 'Servicios', icon: 'file-text', color: '#FFC107' },
  ],
};

// Mantener CATEGORY_ICONS para compatibilidad con el código existente
export const CATEGORY_ICONS = [
  { name: 'money', label: 'Dinero' },
  { name: 'line-chart', label: 'Inversiones' },
  { name: 'cutlery', label: 'Comida' },
  { name: 'car', label: 'Transporte' },
  { name: 'home', label: 'Hogar' },
  { name: 'film', label: 'Entretenimiento' },
  { name: 'medkit', label: 'Salud' },
  { name: 'graduation-cap', label: 'Educación' },
  { name: 'shopping-cart', label: 'Compras' },
  { name: 'credit-card', label: 'Tarjetas' },
  { name: 'gift', label: 'Regalos' },
  { name: 'coffee', label: 'Café' },
  { name: 'file-text', label: 'Documentos' },
  { name: 'plus-circle', label: 'Otros' },
];

// Colores disponibles para categorías personalizadas
export const AVAILABLE_COLORS = [
  '#F44336', // Rojo
  '#E91E63', // Rosa
  '#9C27B0', // Púrpura
  '#673AB7', // Morado profundo
  '#3F51B5', // Índigo
  '#2196F3', // Azul
  '#03A9F4', // Azul claro
  '#00BCD4', // Cian
  '#009688', // Verde azulado
  '#4CAF50', // Verde
  '#8BC34A', // Verde claro
  '#CDDC39', // Lima
  '#FFEB3B', // Amarillo
  '#FFC107', // Ámbar
  '#FF9800', // Naranja
  '#FF5722', // Naranja profundo
  '#795548', // Marrón
  '#607D8B', // Azul grisáceo
];

// Configuración de la aplicación
export const APP_CONFIG = {
  maxCustomCategories: 20,
  maxTransactionNote: 200,
  currency: 'USD',
  dateFormat: 'DD/MM/YYYY',
  supportEmail: 'support@walletsave.com',
}; 