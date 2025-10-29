export interface Belt {
  id: string
  name: string
  kyu: string
  color: string
  description: string
}

export interface Question {
  id: string
  beltId: string
  question: string
  options: string[]
  correctAnswer: string
  explanation?: string
  image?: string
  type: "multiple-choice" | "true-false" | "image-identification"
}

export interface UserAnswer {
  questionId: string
  selectedAnswer: string
  isCorrect: boolean
}

export interface QuizResult {
  belt: Belt
  questions: Question[]
  userAnswers: UserAnswer[]
  score: number
  totalQuestions: number
}

export interface Student {
  id: string
  name: string
  age: number
  email?: string
  beltLevel: string // Current belt ID
  enabledBelts: string[] // Belt IDs the student can study
  createdAt: string
}

export interface CustomQuestion extends Question {
  isCustom: true
  createdBy: "teacher"
  createdAt: string
}

export interface AttendanceRecord {
  id: string
  studentId: string
  date: string
  observations?: string
  createdAt: string
}

export interface AppMode {
  mode: "teacher" | "student"
  studentId?: string
}

export interface TeacherProfile {
  id: string
  name: string
  email: string
  avatar?: string
  plan: "free" | "basic" | "premium"
  createdAt: string
}

export interface Plan {
  id: "free" | "basic" | "premium"
  name: string
  price: number
  features: string[]
  maxStudents: number
  customQuestions: boolean
  attendanceTracking: boolean
  analytics: boolean
}
