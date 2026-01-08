import { create } from 'zustand'
import { Question, LearningRecord, TopicSettings, QuizState, User } from '@/types'

interface AppState {
  // 用户状态
  user: User | null
  setUser: (user: User | null) => void
  
  // 主题设置
  topicSettings: TopicSettings
  setTopicSettings: (settings: TopicSettings) => void
  
  // 问答状态
  quizState: QuizState
  setQuizState: (state: QuizState) => void
  startQuiz: (questions: Question[]) => void
  answerQuestion: (answerIndex: number) => void
  nextQuestion: () => void
  completeQuiz: () => LearningRecord
  
  // 学习记录
  learningRecords: LearningRecord[]
  addLearningRecord: (record: LearningRecord) => void
  
  // 加载状态
  isLoading: boolean
  setIsLoading: (loading: boolean) => void
  
  // 错误状态
  error: string | null
  setError: (error: string | null) => void
}

export const useStore = create<AppState>((set, get) => ({
  // 用户状态
  user: null,
  setUser: (user) => set({ user }),
  
  // 主题设置
  topicSettings: {
    topic: '',
    difficulty: 'medium',
    count: 10
  },
  setTopicSettings: (settings) => set({ topicSettings: settings }),
  
  // 问答状态
  quizState: {
    questions: [],
    currentQuestionIndex: 0,
    answers: [],
    startTime: 0,
    isCompleted: false
  },
  setQuizState: (state) => set({ quizState: state }),
  
  startQuiz: (questions) => set({
    quizState: {
      questions,
      currentQuestionIndex: 0,
      answers: [],
      startTime: Date.now(),
      isCompleted: false
    }
  }),
  
  answerQuestion: (answerIndex) => set((state) => ({
    quizState: {
      ...state.quizState,
      answers: [...state.quizState.answers, answerIndex]
    }
  })),
  
  nextQuestion: () => set((state) => ({
    quizState: {
      ...state.quizState,
      currentQuestionIndex: state.quizState.currentQuestionIndex + 1
    }
  })),
  
  completeQuiz: () => {
    const { quizState, topicSettings } = get()
    const duration = Math.floor((Date.now() - quizState.startTime) / 1000)
    const correctCount = quizState.answers.filter((answer, index) => 
      answer === quizState.questions[index].correctAnswer
    ).length
    const score = Math.round((correctCount / quizState.questions.length) * 100)
    
    const record: LearningRecord = {
      id: Date.now().toString(),
      topic: topicSettings.topic,
      score,
      totalQuestions: quizState.questions.length,
      correctCount,
      duration,
      createdAt: new Date(),
      questions: quizState.questions.map((q, index) => ({
        id: q.id,
        question: q.question,
        userAnswer: quizState.answers[index],
        correctAnswer: q.correctAnswer,
        isCorrect: quizState.answers[index] === q.correctAnswer,
        explanation: q.explanation
      }))
    }
    
    set((state) => ({
      learningRecords: [record, ...state.learningRecords],
      quizState: {
        ...state.quizState,
        isCompleted: true
      }
    }))
    
    return record
  },
  
  // 学习记录
  learningRecords: [],
  addLearningRecord: (record) => set((state) => ({
    learningRecords: [record, ...state.learningRecords]
  })),
  
  // 加载状态
  isLoading: false,
  setIsLoading: (isLoading) => set({ isLoading }),
  
  // 错误状态
  error: null,
  setError: (error) => set({ error })
}))