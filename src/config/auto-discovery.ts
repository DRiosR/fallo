// Función para detectar automáticamente la IP del servidor
export async function getAutoServerURL(): Promise<string> {
  const possibleIPs = [
    'localhost',
    '127.0.0.1',
    '192.168.1.214',
    '192.168.56.1',
    '10.0.2.2', // Para emulador Android
  ];

  for (const ip of possibleIPs) {
    try {
      const url = `http://${ip}:3001/api/status`;
      console.log(`🔍 Probando conexión a: ${url}`);
      
      const response = await fetch(url, {
        method: 'GET',
        timeout: 3000,
      });
      
      if (response.ok) {
        console.log(`✅ Servidor encontrado en: ${ip}`);
        return `http://${ip}:3001`;
      }
    } catch (error) {
      console.log(`❌ No se pudo conectar a ${ip}:`, error.message);
    }
  }
  
  throw new Error('No se pudo encontrar el servidor en ninguna IP conocida');
}
