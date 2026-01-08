export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'simple' | 'medium' | 'hard';
}

export interface LearningRecord {
  id: string;
  topic: string;
  score: number;
  totalQuestions: number;
  correctCount: number;
  duration: number;
  createdAt: Date;
  questions: QuestionResult[];
}

export interface QuestionResult {
  id: string;
  question: string;
  userAnswer: number;
  correctAnswer: number;
  isCorrect: boolean;
  explanation: string;
}

export interface User {
  id: string;
  nickname: string;
  avatar: string;
  level: number;
  totalScore: number;
  createdAt: Date;
}

export interface TopicSettings {
  topic: string;
  difficulty: 'simple' | 'medium' | 'hard';
  count: number;
}

export interface QuizState {
  questions: Question[];
  currentQuestionIndex: number;
  answers: number[];
  startTime: number;
  isCompleted: boolean;
}