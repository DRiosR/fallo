/**
 * Socket.IO Hook for MathQuest 1v1 Online Game
 * Simplified version that uses the websocketService
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { websocketService } from '@/services/websocketService';

// Socket.IO Event Types
export const SOCKET_EVENTS = {
  // Client to Server
  FIND_PLAYER: 'find-player',
  CANCEL_SEARCH: 'cancel-search',
  START_GAME: 'start-game',
  ANSWER_EXERCISE: 'answer-exercise',
  
  // Server to Client
  CONNECTED: 'connected',
  PLAYER_FOUND: 'player-found',
  WAITING_FOR_PLAYER: 'waiting-for-player',
  SEARCH_CANCELLED: 'search-cancelled',
  ROUND_STARTED: 'round-started',
  ROUND_FINISHED: 'round-finished',
  GAME_FINISHED: 'game-finished',
  PLAYER_COMPLETED: 'player-completed',
  TIMER_STARTED: 'timer-started',
  ANSWER_RESULT: 'answer-result',
  ERROR: 'error'
};

// Interfaces
export interface WebSocketMessage {
  type: string;
  data: any;
  timestamp: number;
}

export interface MatchData {
  roomId: string;
  users: Array<{
    id: string;
    username: string;
    socketId: string;
    joinedAt: string;
  }>;
  messages: any[];
  selectedCategory?: {
    id: string;
    name: string;
    emoji: string;
    color: string;
  };
}

export interface RoundData {
  roundNumber: number;
  category: {
    id: string;
    name: string;
    emoji: string;
    color: string;
  };
  exercises: Array<{
    id: string;
    question: string;
    answer: number;
    options: number[];
    category: string;
  }>;
  totalRounds: number;
}

export interface RoundResult {
  roundNumber: number;
  player1Score: number;
  player2Score: number;
  winner: string;
  player1TotalScore: number;
  player2TotalScore: number;
  player1RoundsWon: number;
  player2RoundsWon: number;
  tiebreaker?: string;
}

export interface GameFinishedData {
  winner: string;
  player1TotalScore: number;
  player2TotalScore: number;
  rounds: any[];
  globalPointsUpdate: {
    winner: number;
    loser: number;
  };
}

export interface WebSocketState {
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
  matchData: MatchData | null;
  roundData: RoundData | null;
  roundResult: RoundResult | null;
  gameFinishedData: GameFinishedData | null;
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
}

export const useWebSocket = (playerId?: string, username?: string, avatar?: any, initialMatchData?: any, shouldConnect: boolean = true) => {
  const [state, setState] = useState<WebSocketState>({
    isConnected: false,
    isConnecting: false,
    error: null,
    matchData: initialMatchData || null,
    roundData: null,
    roundResult: null,
    gameFinishedData: null,
    timeRemaining: 0,
    isPlayerReady: false,
    playerDisconnected: null,
    opponentFinished: false,
    showOpponentFinishAnimation: false,
    showResults: false,
    opponentFinishedData: null,
    bothPlayersReadyForResults: false,
    resultsDelay: 0,
    isWaitingForPlayer: false,
    queuePosition: 0
  });

  const reconnectAttemptsRef = useRef(0);
  const isManualDisconnectRef = useRef(false);

  // Handle incoming messages
  const handleMessage = useCallback((message: WebSocketMessage) => {
    console.log('📨 Mensaje recibido:', message);
    
    switch (message.type) {
      case SOCKET_EVENTS.CONNECTED:
        setState(prev => ({
          ...prev,
          isConnected: true,
          isConnecting: false,
          error: null
        }));
        break;
        
      case SOCKET_EVENTS.PLAYER_FOUND:
        setState(prev => ({
          ...prev,
          matchData: message.data,
          isWaitingForPlayer: false,
          queuePosition: 0
        }));
        break;
        
      case SOCKET_EVENTS.WAITING_FOR_PLAYER:
        setState(prev => ({
          ...prev,
          isWaitingForPlayer: true,
          queuePosition: message.data.position || 0
        }));
        break;
        
      case SOCKET_EVENTS.SEARCH_CANCELLED:
        setState(prev => ({
          ...prev,
          isWaitingForPlayer: false,
          queuePosition: 0
        }));
        break;
        
      case SOCKET_EVENTS.ROUND_STARTED:
        setState(prev => ({
          ...prev,
          roundData: message.data,
          isPlayerReady: false
        }));
        break;
        
      case SOCKET_EVENTS.ROUND_FINISHED:
        setState(prev => ({
          ...prev,
          roundResult: message.data,
          showResults: true
        }));
        break;
        
      case SOCKET_EVENTS.GAME_FINISHED:
        setState(prev => ({
          ...prev,
          gameFinishedData: message.data,
          showResults: true
        }));
        break;
        
      case SOCKET_EVENTS.PLAYER_COMPLETED:
        setState(prev => ({
          ...prev,
          opponentFinished: true,
          showOpponentFinishAnimation: true
        }));
        break;
        
      case SOCKET_EVENTS.TIMER_STARTED:
        setState(prev => ({
          ...prev,
          timeRemaining: message.data.timeLeft || 30
        }));
        break;
        
      case SOCKET_EVENTS.ANSWER_RESULT:
        // Handle answer result if needed
        break;
        
      case SOCKET_EVENTS.ERROR:
        setState(prev => ({
          ...prev,
          error: message.data.message
        }));
        Alert.alert('Error', message.data.message);
        break;
        
      default:
        console.log('📨 Evento no manejado:', message.type);
    }
  }, []);

  // Connect to WebSocket
  const connect = useCallback(async () => {
    if (websocketService.connected) {
      return;
    }

    setState(prev => ({ ...prev, isConnecting: true, error: null }));

    try {
      await websocketService.connect();
      
      // Set up event listeners
      websocketService.onConnection((connected) => {
        setState(prev => ({
          ...prev,
          isConnected: connected,
          isConnecting: false,
          error: connected ? null : prev.error
        }));
      });

      websocketService.onPlayerFound((data) => {
        handleMessage({ type: SOCKET_EVENTS.PLAYER_FOUND, data, timestamp: Date.now() });
      });

      websocketService.onWaitingForPlayer((data) => {
        handleMessage({ type: SOCKET_EVENTS.WAITING_FOR_PLAYER, data, timestamp: Date.now() });
      });

      websocketService.onSearchCancelled((data) => {
        handleMessage({ type: SOCKET_EVENTS.SEARCH_CANCELLED, data, timestamp: Date.now() });
      });

      websocketService.onRoundStarted((data) => {
        handleMessage({ type: SOCKET_EVENTS.ROUND_STARTED, data, timestamp: Date.now() });
      });

      websocketService.onRoundFinished((data) => {
        handleMessage({ type: SOCKET_EVENTS.ROUND_FINISHED, data, timestamp: Date.now() });
      });

      websocketService.onGameFinished((data) => {
        handleMessage({ type: SOCKET_EVENTS.GAME_FINISHED, data, timestamp: Date.now() });
      });

      websocketService.onPlayerCompleted((data) => {
        handleMessage({ type: SOCKET_EVENTS.PLAYER_COMPLETED, data, timestamp: Date.now() });
      });

      websocketService.onTimerStarted((data) => {
        handleMessage({ type: SOCKET_EVENTS.TIMER_STARTED, data, timestamp: Date.now() });
      });

      websocketService.onAnswerResult((data) => {
        handleMessage({ type: SOCKET_EVENTS.ANSWER_RESULT, data, timestamp: Date.now() });
      });

      websocketService.onError((error) => {
        handleMessage({ type: SOCKET_EVENTS.ERROR, data: error, timestamp: Date.now() });
      });

    } catch (error) {
      console.error('Error connecting to WebSocket:', error);
      setState(prev => ({
        ...prev,
        error: 'Failed to connect',
        isConnecting: false
      }));
    }
  }, [handleMessage]);

  // Disconnect from WebSocket
  const disconnect = useCallback(() => {
    isManualDisconnectRef.current = true;
    websocketService.disconnect();
    setState(prev => ({
      ...prev,
      isConnected: false,
      isConnecting: false,
      matchData: null,
      roundData: null,
      roundResult: null,
      gameFinishedData: null
    }));
  }, []);

  // Send message
  const sendMessage = useCallback((type: string, data: any) => {
    if (websocketService.connected) {
      console.log('Sending message:', { type, data });
      websocketService.emit(type, data);
    } else {
      console.warn('WebSocket is not connected');
    }
  }, []);

  // Join queue for matchmaking
  const findPlayer = useCallback(() => {
    if (playerId && username && websocketService.connected) {
      console.log('🔍 Buscando jugador...');
      websocketService.findPlayer(playerId, username);
    } else {
      console.warn('Cannot find player: missing data or not connected');
    }
  }, [playerId, username]);

  // Cancel search
  const cancelSearch = useCallback(() => {
    if (playerId && websocketService.connected) {
      console.log('❌ Cancelando búsqueda...');
      websocketService.cancelSearch(playerId);
    }
  }, [playerId]);

  // Start game
  const startGame = useCallback(() => {
    if (state.matchData && playerId && username) {
      console.log('🎮 Iniciando juego...');
      sendMessage(SOCKET_EVENTS.START_GAME, {
        roomId: state.matchData.roomId,
        userId: playerId,
        username: username
      });
    }
  }, [state.matchData, playerId, username, sendMessage]);

  // Submit answer
  const submitAnswer = useCallback((exerciseId: string, answer: number, responseTime: number) => {
    if (state.matchData && playerId) {
      console.log('📝 Enviando respuesta...');
      sendMessage(SOCKET_EVENTS.ANSWER_EXERCISE, {
        roomId: state.matchData.roomId,
        userId: playerId,
        exerciseId,
        answer,
        responseTime
      });
    }
  }, [state.matchData, playerId, sendMessage]);

  // Auto-connect when player data is available and shouldConnect is true
  useEffect(() => {
    if (shouldConnect && playerId && username && !state.isConnected && !state.isConnecting) {
      const connectTimeout = setTimeout(() => {
        connect();
      }, 500);
      
      return () => clearTimeout(connectTimeout);
    }
  }, [shouldConnect, playerId, username, state.isConnected, state.isConnecting, connect]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      disconnect();
    };
  }, [disconnect]);

  return {
    // State
    ...state,
    
    // Actions
    connect,
    disconnect,
    sendMessage,
    findPlayer,
    cancelSearch,
    startGame,
    submitAnswer
  };
};