# Guía de Inicio - Wallet App

## Requisitos Previos
- Node.js instalado
- npm (Node Package Manager) instalado
- Expo CLI instalado globalmente (`npm install -g expo-cli`)

## Iniciar el Backend (Server)

1. Abre una terminal y navega al directorio del servidor:
```bash
cd server
```

2. Instala las dependencias (solo la primera vez):
```bash
npm install
```

3. Inicia el servidor en modo desarrollo:
```bash
npm run dev
```

El backend estará corriendo en `http://localhost:8000`

## Iniciar el Frontend (Wallet Save App)

1. Abre una nueva terminal (mantén la del backend corriendo) y navega al directorio de la aplicación:
```bash
cd wallet-save-app
```

2. Instala las dependencias (solo la primera vez):
```bash
npm install
```

3. Inicia la aplicación con Expo:
```bash
npx expo start --clear --tunnel
```

4. Una vez iniciado:
   - Escanea el código QR con la app Expo Go en tu dispositivo móvil
   - Presiona 'w' para abrir en el navegador web
   - Presiona 'a' para abrir en un emulador de Android
   - Presiona 'i' para abrir en un simulador de iOS

## Notas Importantes
- Asegúrate de que el backend esté corriendo antes de iniciar el frontend
- El flag `--tunnel` permite acceder a la app desde tu dispositivo móvil a través de internet
- El flag `--clear` limpia la caché de Expo, útil si encuentras problemas
