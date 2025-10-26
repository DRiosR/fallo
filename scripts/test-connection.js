const http = require('http');

/**
 * Script para probar la conexión al servidor
 * Útil para debugging y verificar que el servidor esté funcionando
 */

async function testServerConnection(ip, port) {
  return new Promise((resolve) => {
    const options = {
      hostname: ip,
      port: port,
      path: '/api/status',
      method: 'GET',
      timeout: 5000
    };

    const req = http.request(options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          console.log('📊 Respuesta del servidor:', response);
          resolve(true);
        } catch (error) {
          console.log('❌ Error parseando respuesta:', error);
          resolve(false);
        }
      });
    });

    req.on('error', (error) => {
      console.log('❌ Error de conexión:', error.message);
      resolve(false);
    });

    req.on('timeout', () => {
      console.log('⏰ Timeout de conexión');
      req.destroy();
      resolve(false);
    });

    req.end();
  });
}

async function detectServerIP() {
  const os = require('os');
  const interfaces = os.networkInterfaces();
  
  // Buscar IPs locales
  const localIPs = [];
  for (const interfaceName in interfaces) {
    const networkInterface = interfaces[interfaceName];
    for (const connection of networkInterface) {
      if (connection.family === 'IPv4' && !connection.internal) {
        localIPs.push(connection.address);
      }
    }
  }
  
  // Probar cada IP encontrada
  for (const ip of localIPs) {
    console.log(`🔍 Probando IP: ${ip}`);
    const isWorking = await testServerConnection(ip, 3001);
    if (isWorking) {
      return ip;
    }
  }
  
  return null;
}

async function testConnection() {
  console.log('🧪 Probando conexión al servidor...');
  console.log('');

  // Detectar servidor automáticamente
  const detectedIP = await detectServerIP();

  if (detectedIP) {
    console.log(`✅ Servidor encontrado en: ${detectedIP}`);
    console.log(`🔗 URL de conexión: http://${detectedIP}:3001`);
    console.log(`📊 Estado del servidor: http://${detectedIP}:3001/api/status`);
    
    // Probar conexión específica
    const isWorking = await testServerConnection(detectedIP, 3001);
    
    if (isWorking) {
      console.log('✅ Conexión exitosa - El servidor está funcionando correctamente');
    } else {
      console.log('❌ Error de conexión - El servidor no responde correctamente');
    }
  } else {
    console.log('❌ No se pudo encontrar el servidor');
    console.log('');
    console.log('💡 Posibles soluciones:');
    console.log('   • Asegúrate de que el servidor esté ejecutándose');
    console.log('   • Verifica que estés en la misma red WiFi');
    console.log('   • Comprueba que el puerto 3001 esté disponible');
    console.log('   • Ejecuta: node server/index.js');
  }
}

// Ejecutar prueba
testConnection().catch(error => {
  console.error('❌ Error durante la prueba:', error);
});

