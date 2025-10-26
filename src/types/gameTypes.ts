export interface Exercise {
  id: string;
  question: string;
  answer: number;
  options: number[];
  category: string;
}

export interface Round {
  id: string;
  roundNumber: number;
  category: string;
  exercises: Exercise[];
  player1Score: number;
  player2Score: number;
  player1Completed: boolean;
  player2Completed: boolean;
  winner?: string;
}

export interface Game {
  id: string;
  roomId: string;
  player1: string;
  player2: string;
  rounds: Round[];
  currentRound: number;
  totalRounds: number;
  player1TotalScore: number;
  player2TotalScore: number;
  gameStatus: 'waiting' | 'playing' | 'finished';
  winner?: string;
}

export interface PlayerAnswer {
  exerciseId: string;
  answer: number;
  isCorrect: boolean;
  timestamp: number;
}
