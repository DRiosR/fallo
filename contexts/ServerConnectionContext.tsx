import { useWebSocket } from '@/hooks/useWebSocket';
import { useAuth } from '@/contexts/AuthContext';
import { useAvatar } from '@/contexts/AvatarContext';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

interface ServerConnectionContextType {
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
  matchData: any;
  roundData: any;
  roundResult: any;
  gameFinishedData: any;
  timeRemaining: number;
  isPlayerReady: boolean;
  playerDisconnected: string | null;
  opponentFinished: boolean;
  showOpponentFinishAnimation: boolean;
  showResults: boolean;
  opponentFinishedData: any;
  bothPlayersReadyForResults: boolean;
  resultsDelay: number;
  isWaitingForPlayer: boolean;
  queuePosition: number;
  
  // Actions
  findPlayer: () => void;
  cancelSearch: () => void;
  startGame: () => void;
  submitAnswer: (exerciseId: string, answer: number, responseTime: number) => void;
  connect: () => void;
  disconnect: () => void;
}

const ServerConnectionContext = createContext<ServerConnectionContextType | undefined>(undefined);

interface ServerConnectionProviderProps {
  children: ReactNode;
}

export const ServerConnectionProvider: React.FC<ServerConnectionProviderProps> = ({ children }) => {
  const { user } = useAuth();
  const { avatar: userAvatar } = useAvatar();
  const [shouldConnect, setShouldConnect] = useState(false);

  // WebSocket connection using the new service
  const webSocketData = useWebSocket(
    user?.id,
    user?.username || 'Player',
    userAvatar,
    undefined,
    shouldConnect
  );

  // Auto-connect when user logs in (con verificación para evitar reconexiones múltiples)
  useEffect(() => {
    if (user && userAvatar && !webSocketData.isConnected && !webSocketData.isConnecting && !shouldConnect) {
      console.log('🔌 Usuario autenticado, conectando al servidor...');
      setShouldConnect(true);
    } else if (!user && webSocketData.isConnected) {
      console.log('🔌 Usuario desconectado, desconectando del servidor...');
      setShouldConnect(false);
      webSocketData.disconnect();
    }
  }, [user, userAvatar, webSocketData.isConnected, webSocketData.isConnecting, shouldConnect]);

  // Log connection status
  useEffect(() => {
    if (webSocketData.isConnected) {
      console.log('✅ Conectado al servidor de juego');
    } else if (webSocketData.error) {
      console.log('❌ Error de conexión:', webSocketData.error);
    }
  }, [webSocketData.isConnected, webSocketData.error]);

  const value: ServerConnectionContextType = {
    ...webSocketData,
    // Override connect/disconnect to manage shouldConnect state
    connect: () => {
      setShouldConnect(true);
      webSocketData.connect();
    },
    disconnect: () => {
      setShouldConnect(false);
      webSocketData.disconnect();
    }
  };

  return (
    <ServerConnectionContext.Provider value={value}>
      {children}
    </ServerConnectionContext.Provider>
  );
};

export const useServerConnection = (): ServerConnectionContextType => {
  const context = useContext(ServerConnectionContext);
  if (context === undefined) {
    throw new Error('useServerConnection must be used within a ServerConnectionProvider');
  }
  return context;
};

export default ServerConnectionContext;
