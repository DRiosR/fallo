import { useServerConnection } from '@/contexts/ServerConnectionContext';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface ConnectionStatusProps {
  showDetails?: boolean;
}

export const ConnectionStatus: React.FC<ConnectionStatusProps> = ({ showDetails = false }) => {
  const { isConnected, isConnecting, error, isWaitingForPlayer, queuePosition } = useServerConnection();

  if (!showDetails && isConnected) {
    return null; // Don't show anything if connected and not showing details
  }

  const getStatusText = () => {
    if (isConnecting) return 'Conectando...';
    if (error) return 'Error de conexión';
    if (isWaitingForPlayer) return `Buscando jugador... (${queuePosition})`;
    if (isConnected) return 'Conectado';
    return 'Desconectado';
  };

  const getStatusColor = () => {
    if (isConnecting) return '#FFA500'; // Orange
    if (error) return '#FF0000'; // Red
    if (isWaitingForPlayer) return '#FFA500'; // Orange
    if (isConnected) return '#00FF00'; // Green
    return '#808080'; // Gray
  };

  return (
    <View style={[styles.container, { backgroundColor: getStatusColor() }]}>
      <Text style={styles.text}>{getStatusText()}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    right: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    zIndex: 1000,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default ConnectionStatus;
