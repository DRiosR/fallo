/**
 * Script de prueba para verificar que el servidor funciona correctamente
 * Ejecutar con: node test-server.js
 */

const io = require('socket.io-client');

const SERVER_URL = 'http://localhost:3001';

console.log('🧪 Iniciando pruebas del servidor MathQuest...');
console.log('📡 URL del servidor:', SERVER_URL);
console.log('');

// Probar conexión HTTP
async function testHttpConnection() {
  try {
    console.log('1️⃣ Probando conexión HTTP...');
    const response = await fetch(`${SERVER_URL}/api/status`);
    const data = await response.json();
    
    console.log('✅ Conexión HTTP exitosa');
    console.log('📊 Estado del servidor:', data);
    console.log('');
    return true;
  } catch (error) {
    console.log('❌ Error en conexión HTTP:', error.message);
    console.log('');
    return false;
  }
}

// Probar conexión Socket.IO
function testSocketConnection() {
  return new Promise((resolve) => {
    console.log('2️⃣ Probando conexión Socket.IO...');
    
    const socket = io(SERVER_URL, {
      transports: ['websocket'],
      timeout: 5000
    });

    const timeout = setTimeout(() => {
      console.log('❌ Timeout en conexión Socket.IO');
      socket.disconnect();
      resolve(false);
    }, 10000);

    socket.on('connect', () => {
      console.log('✅ Conexión Socket.IO exitosa');
      console.log('🆔 ID del socket:', socket.id);
      clearTimeout(timeout);
      socket.disconnect();
      resolve(true);
    });

    socket.on('connect_error', (error) => {
      console.log('❌ Error en conexión Socket.IO:', error.message);
      clearTimeout(timeout);
      resolve(false);
    });

    socket.on('disconnect', (reason) => {
      console.log('🔌 Desconectado:', reason);
    });
  });
}

// Probar eventos del juego
function testGameEvents() {
  return new Promise((resolve) => {
    console.log('3️⃣ Probando eventos del juego...');
    
    const socket = io(SERVER_URL, {
      transports: ['websocket'],
      timeout: 5000
    });

    const timeout = setTimeout(() => {
      console.log('❌ Timeout en eventos del juego');
      socket.disconnect();
      resolve(false);
    }, 15000);

    socket.on('connect', () => {
      console.log('✅ Conectado para pruebas de eventos');
      
      // Simular búsqueda de jugador
      socket.emit('find-player', {
        playerId: 'test-player-1',
        username: 'TestPlayer',
        avatar: { 
          skin_asset: 'skin01',
          hair_asset: 'none',
          eyes_asset: 'eyes01',
          mouth_asset: 'none',
          clothes_asset: 'clothes01'
        }
      });
      
      console.log('📤 Enviado: find-player');
      
      // Escuchar respuesta
      socket.on('player-found', (data) => {
        console.log('✅ Evento player-found recibido:', data);
        clearTimeout(timeout);
        socket.disconnect();
        resolve(true);
      });
      
      socket.on('error', (error) => {
        console.log('❌ Error del servidor:', error);
        clearTimeout(timeout);
        socket.disconnect();
        resolve(false);
      });
    });

    socket.on('connect_error', (error) => {
      console.log('❌ Error de conexión:', error.message);
      clearTimeout(timeout);
      resolve(false);
    });
  });
}

// Ejecutar todas las pruebas
async function runAllTests() {
  console.log('🚀 Iniciando pruebas completas del servidor...');
  console.log('='.repeat(50));
  
  const httpOk = await testHttpConnection();
  const socketOk = await testSocketConnection();
  const eventsOk = await testGameEvents();
  
  console.log('='.repeat(50));
  console.log('📋 RESUMEN DE PRUEBAS:');
  console.log(`HTTP Connection: ${httpOk ? '✅' : '❌'}`);
  console.log(`Socket.IO Connection: ${socketOk ? '✅' : '❌'}`);
  console.log(`Game Events: ${eventsOk ? '✅' : '❌'}`);
  
  const allPassed = httpOk && socketOk && eventsOk;
  console.log('');
  console.log(allPassed ? '🎉 ¡Todas las pruebas pasaron!' : '⚠️ Algunas pruebas fallaron');
  
  if (!allPassed) {
    console.log('');
    console.log('💡 Soluciones comunes:');
    console.log('- Verifica que el servidor esté ejecutándose: node server/index.js');
    console.log('- Verifica que el puerto 3001 esté libre');
    console.log('- Verifica la configuración de red');
  }
  
  process.exit(allPassed ? 0 : 1);
}

// Ejecutar si es llamado directamente
if (require.main === module) {
  runAllTests().catch(console.error);
}

module.exports = { testHttpConnection, testSocketConnection, testGameEvents };
