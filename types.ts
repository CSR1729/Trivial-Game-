export interface Player {
  id: string;
  name: string;
  score: number;
  streak: number; // Consecutive correct answers
}

export enum Category {
  MOVIES = 'Movies',
  GEOGRAPHY = 'Geography',
  HISTORY = 'History',
  SCIENCE = 'Science',
  POP_CULTURE = 'Pop Culture',
  MIXED = 'Mixed',
}

export interface TriviaQuestion {
  question: string;
  answer: string;
  hint: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  options?: string[]; // Optional multiple choice logic if we wanted, but we are doing open ended judge style
}

export type GameStatus = 'SETUP' | 'PLAYING' | 'ENDED';

export interface GameState {
  status: GameStatus;
  category: Category;
  players: Player[];
  currentQuestion: TriviaQuestion | null;
  isLoadingQuestion: boolean;
  isHintRevealed: boolean;
  history: string[]; // Keep track of asked questions to avoid duplicates in session
}
