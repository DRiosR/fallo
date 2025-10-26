# MathQuest - Juego de Matemáticas 1v1

Un juego de matemáticas multijugador en tiempo real desarrollado con React Native y Expo.

## 🎮 Características

- ✅ **Conexión automática al servidor** cuando el usuario inicia sesión
- ✅ **Sistema de cola de emparejamiento** automático
- ✅ **Juego 1v1 en tiempo real** con Socket.IO
- ✅ **6 categorías matemáticas**: Sumas, Restas, Multiplicación, División, Fracciones, TotalIn
- ✅ **Sistema de puntuación** y rondas
- ✅ **Avatares personalizables**
- ✅ **Persistencia de datos** con Supabase
- ✅ **Indicador de conexión** en tiempo real

## 🚀 Inicio Rápido

### 1. Instalar Dependencias

```bash
# Instalar dependencias del cliente
npm install

# Instalar dependencias del servidor
cd server
npm install
cd ..
```

### 2. Iniciar el Servidor

```bash
# Opción 1: Desde el directorio raíz
start-server.bat

# Opción 2: Desde el directorio del servidor
cd server
npm start
```

El servidor se ejecutará en `http://localhost:3001`

### 3. Iniciar la Aplicación

```bash
# Iniciar Expo
npm start

# O para Android/iOS específicamente
npm run android
npm run ios
```

## 🔧 Configuración

### Servidor

El servidor está configurado para ejecutarse en el puerto 3001. Para cambiar el puerto:

```bash
PORT=3002 npm start
```

### Cliente

La aplicación se conecta automáticamente al servidor cuando el usuario inicia sesión. La URL del servidor está configurada en:

`MathQuest-Expo/hooks/useWebSocket.ts`

```typescript
const SOCKET_URL = 'http://192.168.1.214:3001'; // Cambia por tu IP local
```

## 📱 Funcionalidades

### Conexión Automática

- **Al iniciar sesión**: La app se conecta automáticamente al servidor
- **Al cerrar sesión**: La app se desconecta del servidor
- **Indicador visual**: Muestra el estado de conexión en la pantalla principal
- **Reconexión automática**: Si se pierde la conexión, se intenta reconectar

### Sistema de Juego

1. **Emparejamiento**: Los jugadores se emparejan automáticamente
2. **Categoría aleatoria**: El servidor selecciona una categoría matemática
3. **6 rondas**: Cada partida tiene 6 rondas de 6 preguntas cada una
4. **Puntuación en tiempo real**: Los puntos se actualizan instantáneamente
5. **Resultados finales**: Al final se muestran las estadísticas completas

### Categorías de Juego

- **Sumas** ➕ - Operaciones de suma
- **Restas** ➖ - Operaciones de resta  
- **Multiplicación** ✖️ - Tablas de multiplicar
- **División** ➗ - Operaciones de división
- **Fracciones** 🔢 - Cálculos con fracciones
- **TotalIn** 🎯 - Mezcla de todas las categorías

## 🏗️ Arquitectura

### Cliente (React Native + Expo)

```
app/
├── (tabs)/           # Pantallas principales
├── matchmaking-screen.tsx  # Emparejamiento
├── roulette-screen.tsx     # Selección de categoría
├── quiz-screen.tsx         # Juego principal
└── ...

contexts/
├── AuthContext.tsx         # Autenticación
├── ServerConnectionContext.tsx  # Conexión al servidor
└── ...

components/
├── ConnectionStatus.tsx    # Indicador de conexión
└── ...
```

### Servidor (Node.js + Socket.IO)

```
server/
├── index.js          # Servidor principal
├── package.json      # Dependencias
└── README.md        # Documentación del servidor
```

## 🔌 Eventos Socket.IO

### Cliente → Servidor

- `find-player` - Buscar jugador para emparejamiento
- `cancel-search` - Cancelar búsqueda
- `start-game` - Iniciar juego
- `answer-exercise` - Enviar respuesta

### Servidor → Cliente

- `connected` - Confirmación de conexión
- `player-found` - Jugador encontrado
- `round-started` - Ronda iniciada
- `round-finished` - Ronda terminada
- `game-finished` - Juego terminado

## 📊 Estado de Conexión

El indicador de conexión muestra:

- 🟢 **Verde**: Conectado al servidor
- 🟠 **Naranja**: Conectando o buscando jugador
- 🔴 **Rojo**: Error de conexión
- ⚪ **Gris**: Desconectado

## 🛠️ Desarrollo

### Estructura del Proyecto

```
MathQuest-Expo/
├── app/                    # Pantallas de la app
├── components/             # Componentes reutilizables
├── contexts/               # Contextos de React
├── hooks/                  # Hooks personalizados
├── server/                 # Servidor WebSocket
├── assets/                 # Recursos (imágenes, fuentes)
└── README.md              # Este archivo
```

### Scripts Disponibles

```bash
npm start          # Iniciar Expo
npm run android    # Ejecutar en Android
npm run ios        # Ejecutar en iOS
npm run web        # Ejecutar en Web
```

## 🐛 Solución de Problemas

### Servidor no inicia

1. Verifica que el puerto 3001 esté libre
2. Instala las dependencias: `cd server && npm install`
3. Verifica que Node.js esté instalado

### Cliente no se conecta

1. Verifica que el servidor esté ejecutándose
2. Cambia la IP en `useWebSocket.ts` por tu IP local
3. Verifica que ambos dispositivos estén en la misma red

### Error de autenticación

1. Verifica las credenciales de Supabase
2. Asegúrate de que el usuario esté logueado
3. Revisa los logs del servidor

## 📝 Logs

### Servidor

El servidor muestra logs detallados de:
- Conexiones de clientes
- Emparejamientos
- Progreso del juego
- Errores

### Cliente

Los logs del cliente se pueden ver en:
- Metro bundler (terminal donde ejecutas `npm start`)
- React Native Debugger
- Consola del navegador (si usas web)

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.
