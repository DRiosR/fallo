const { spawn } = require('child_process');
const { getLocalIP } = require('./get-ip');

/**
 * Script para iniciar el servidor con la IP correcta
 * Detecta automáticamente la IP y muestra las instrucciones de conexión
 */

console.log('🚀 Iniciando servidor WebSocket...');
console.log('🔍 Detectando IP del servidor...');

const ip = getLocalIP();
console.log(`📍 IP detectada: ${ip}`);
console.log(`🔗 URL de conexión: http://${ip}:3001`);
console.log('');

// Iniciar el servidor
const serverProcess = spawn('node', ['index.js'], {
  cwd: '../server',
  stdio: 'inherit',
  shell: true
});

// Manejar eventos del proceso
serverProcess.on('error', (error) => {
  console.error('❌ Error al iniciar el servidor:', error);
});

serverProcess.on('close', (code) => {
  console.log(`🔚 Servidor terminado con código: ${code}`);
});

// Manejar Ctrl+C
process.on('SIGINT', () => {
  console.log('\n🛑 Deteniendo servidor...');
  serverProcess.kill('SIGINT');
  process.exit(0);
});

console.log('✅ Servidor iniciado correctamente');
console.log('📱 Para conectar desde móvil, usa la IP mostrada arriba');
console.log('🛑 Presiona Ctrl+C para detener el servidor');

