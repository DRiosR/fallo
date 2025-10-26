// Configuración del servidor
export const SERVER_CONFIG = {
  // URL del servidor Socket.IO
  // Para desarrollo local, usa localhost
  // Para dispositivos móviles, usa tu IP local
  SOCKET_URL: 'http://192.168.100.3:3001',
  
  // URLs alternativas (descomenta la que necesites)
  // SOCKET_URL: 'http://192.168.1.214:3001',  // IP local común
  // SOCKET_URL: 'http://10.0.2.2:3001',       // Para emulador Android
  // SOCKET_URL: 'http://127.0.0.1:3001',      // Localhost alternativo
  
  // Configuración de reconexión
  RECONNECT_INTERVAL: 3000,
  MAX_RECONNECT_ATTEMPTS: 5,
  
  // Endpoints del servidor
  ENDPOINTS: {
    STATUS: '/api/status',
    SOCKET_IO: '/socket.io/',
  }
};

// Función para obtener la IP local automáticamente (solo para desarrollo)
export const getLocalIP = (): string => {
  // Esta función se puede expandir para detectar automáticamente la IP local
  // Por ahora, devuelve la IP local detectada
  return '192.168.100.3';
};

export default SERVER_CONFIG;
