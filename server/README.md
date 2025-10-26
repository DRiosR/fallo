# MathQuest WebSocket Server

Servidor WebSocket para el juego MathQuest 1v1 online con Socket.IO.

## 🚀 Inicio Rápido

### 1. Instalación
```bash
npm install
```

### 2. Configuración
Crea un archivo `.env` en el directorio del servidor:
```env
SUPABASE_URL=tu_supabase_url
SUPABASE_ANON_KEY=tu_supabase_anon_key
PORT=3001
```

### 3. Ejecutar
```bash
# Desarrollo (con auto-reload)
npm run dev

# Producción
npm start

# Verificar estado
npm run test-connection
```

## 📊 Estado del Servidor

### Verificar que funciona
```bash
# Desde el directorio raíz del proyecto
npm run test-server

# O directamente
curl http://localhost:3001/api/status
```

### Respuesta esperada
```json
{
  "status": "online",
  "connectedUsers": 0,
  "usersInRooms": 0,
  "usersWaiting": 0,
  "activeRooms": 0,
  "waitingPlayers": 0,
  "queueDetails": [],
  "timestamp": "2025-10-22T02:11:56.686Z"
}
```

## 🎮 Características

- ✅ **Sistema de cola de emparejamiento** automático
- ✅ **Juego 1v1 en tiempo real** con Socket.IO
- ✅ **6 categorías matemáticas**: Sumas, Restas, Multiplicación, División, Fracciones, TotalIn
- ✅ **Sistema de puntuación** y rondas
- ✅ **Persistencia de datos** con Supabase
- ✅ **Reconexión automática**
- ✅ **Manejo de errores** robusto
- ✅ **Logs detallados** para debugging

## 🔧 Scripts Disponibles

```bash
npm start              # Iniciar servidor
npm run dev           # Desarrollo con auto-reload
npm run install-deps  # Instalar dependencias
npm run test-connection # Probar conexión HTTP
npm run check-port    # Verificar puerto 3001
```

## 🌐 Endpoints HTTP

### GET /api/status
Obtiene el estado actual del servidor.

**URL:** `http://localhost:3001/api/status`

**Respuesta:**
```json
{
  "status": "online",
  "connectedUsers": 0,
  "usersInRooms": 0,
  "usersWaiting": 0,
  "activeRooms": 0,
  "waitingPlayers": 0,
  "queueDetails": [],
  "timestamp": "2025-10-22T02:11:56.686Z"
}
```

## 🔌 Eventos Socket.IO

### Cliente → Servidor

#### `find-player`
Buscar jugador para emparejamiento.

**Datos requeridos:**
```json
{
  "playerId": "string",
  "username": "string",
  "avatar": {
    "skin_asset": "string",
    "hair_asset": "string", 
    "eyes_asset": "string",
    "mouth_asset": "string",
    "clothes_asset": "string"
  }
}
```

#### `cancel-search`
Cancelar búsqueda de jugador.

#### `start-game`
Iniciar el juego.

**Datos:**
```json
{
  "roomId": "string",
  "userId": "string",
  "username": "string"
}
```

#### `answer-exercise`
Enviar respuesta a un ejercicio.

**Datos:**
```json
{
  "exerciseId": "string",
  "answer": "number",
  "responseTime": "number"
}
```

### Servidor → Cliente

#### `connected`
Confirmación de conexión exitosa.

#### `player-found`
Jugador encontrado para emparejamiento.

**Datos:**
```json
{
  "roomId": "string",
  "users": [
    {
      "id": "string",
      "username": "string",
      "avatar": "object"
    }
  ]
}
```

#### `round-started`
Ronda iniciada con categoría y ejercicios.

**Datos:**
```json
{
  "category": {
    "id": "string",
    "name": "string", 
    "color": "string"
  },
  "exercises": [
    {
      "id": "string",
      "pregunta": "string",
      "respuestaCorrecta": "string",
      "opciones": ["string"]
    }
  ]
}
```

#### `round-finished`
Ronda terminada con resultados.

**Datos:**
```json
{
  "results": {
    "player1": {
      "id": "string",
      "score": "number",
      "totalTime": "number"
    },
    "player2": {
      "id": "string", 
      "score": "number",
      "totalTime": "number"
    }
  },
  "winner": "string"
}
```

#### `game-finished`
Juego terminado con resultados finales.

**Datos:**
```json
{
  "finalResults": {
    "player1": {
      "id": "string",
      "totalScore": "number",
      "roundsWon": "number"
    },
    "player2": {
      "id": "string",
      "totalScore": "number", 
      "roundsWon": "number"
    }
  },
  "winner": "string"
}
```

## 🏗️ Arquitectura

### Flujo del Juego

1. **Conexión**: Cliente se conecta al servidor
2. **Emparejamiento**: Cliente busca jugador con `find-player`
3. **Sala**: Se crea una sala cuando se encuentran 2 jugadores
4. **Rondas**: Se ejecutan 6 rondas de 6 preguntas cada una
5. **Resultados**: Se calculan y envían los resultados finales

### Gestión de Estado

- **`connectedUsers`**: Usuarios conectados
- **`waitingQueue`**: Cola de espera para emparejamiento
- **`activeGames`**: Juegos activos
- **`rooms`**: Salas de juego

## 🐛 Solución de Problemas

### Puerto 3001 en uso
```bash
# Verificar qué proceso usa el puerto
netstat -ano | findstr :3001

# Terminar proceso (reemplaza PID)
taskkill /PID <PID> /F
```

### Error de conexión a Supabase
1. Verifica las credenciales en `.env`
2. Asegúrate de que la URL y clave sean correctas
3. Verifica que el proyecto de Supabase esté activo

### Error de dependencias
```bash
# Limpiar e reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Servidor no responde
1. Verifica que esté ejecutándose: `npm start`
2. Revisa los logs en la consola
3. Verifica la configuración de red

## 📝 Logs

El servidor muestra logs detallados de:
- ✅ Conexiones de clientes
- ✅ Emparejamientos
- ✅ Progreso del juego
- ❌ Errores y excepciones

## 🔧 Desarrollo

### Agregar nueva categoría

1. Agrega la categoría en `gameCategories`
2. Implementa la función de generación de ejercicios
3. Actualiza la lógica de selección

### Agregar nuevo evento

1. Define el evento en `SOCKET_EVENTS`
2. Implementa el manejador en el servidor
3. Actualiza la documentación

## 📄 Licencia

MIT