import type { Student, CustomQuestion, AttendanceRecord, TeacherProfile } from "@/types/quiz"

// LocalStorage keys
const STORAGE_KEYS = {
  STUDENTS: "judo-quiz-students",
  CUSTOM_QUESTIONS: "judo-quiz-custom-questions",
  ATTENDANCE: "judo-quiz-attendance",
  APP_MODE: "judo-quiz-app-mode",
  TEACHER_PROFILE: "judo-quiz-teacher-profile",
} as const

// Students Management
export function getStudents(): Student[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEYS.STUDENTS)
  return data ? JSON.parse(data) : []
}

export function saveStudent(student: Omit<Student, "id" | "createdAt">): Student {
  const students = getStudents()
  const newStudent: Student = {
    ...student,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }
  students.push(newStudent)
  localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students))
  return newStudent
}

export function updateStudent(id: string, updates: Partial<Student>): Student | null {
  const students = getStudents()
  const index = students.findIndex((s) => s.id === id)
  if (index === -1) return null

  students[index] = { ...students[index], ...updates }
  localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(students))
  return students[index]
}

export function deleteStudent(id: string): boolean {
  const students = getStudents()
  const filtered = students.filter((s) => s.id !== id)
  if (filtered.length === students.length) return false

  localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify(filtered))
  return true
}

export function getStudentById(id: string): Student | null {
  const students = getStudents()
  return students.find((s) => s.id === id) || null
}

// Initialize sample students if none exist
export function initializeSampleStudents(): void {
  const students = getStudents()
  if (students.length === 0) {
    const sampleStudents = [
      {
        name: "João Silva",
        age: 14,
        email: "joao@example.com",
        beltLevel: "0-kyu",
        enabledBelts: ["0-kyu", "11-kyu", "10-kyu"],
      },
      {
        name: "Maria Santos",
        age: 16,
        email: "maria@example.com", 
        beltLevel: "6-kyu",
        enabledBelts: ["0-kyu", "11-kyu", "10-kyu", "9-kyu", "8-kyu", "7-kyu", "6-kyu"],
      },
      {
        name: "Pedro Costa",
        age: 18,
        email: "pedro@example.com",
        beltLevel: "5-kyu", 
        enabledBelts: ["0-kyu", "11-kyu", "10-kyu", "9-kyu", "8-kyu", "7-kyu", "6-kyu", "5-kyu"],
      },
    ]
    
    sampleStudents.forEach(student => saveStudent(student))
    console.log("Sample students initialized:", sampleStudents.length)
  }
}

// Custom Questions Management
export function getCustomQuestions(): CustomQuestion[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEYS.CUSTOM_QUESTIONS)
  return data ? JSON.parse(data) : []
}

export function saveCustomQuestion(
  question: Omit<CustomQuestion, "id" | "isCustom" | "createdBy" | "createdAt">,
): CustomQuestion {
  const questions = getCustomQuestions()
  const newQuestion: CustomQuestion = {
    ...question,
    id: crypto.randomUUID(),
    isCustom: true,
    createdBy: "teacher",
    createdAt: new Date().toISOString(),
  }
  questions.push(newQuestion)
  localStorage.setItem(STORAGE_KEYS.CUSTOM_QUESTIONS, JSON.stringify(questions))
  return newQuestion
}

export function updateCustomQuestion(id: string, updates: Partial<CustomQuestion>): CustomQuestion | null {
  const questions = getCustomQuestions()
  const index = questions.findIndex((q) => q.id === id)
  if (index === -1) return null

  questions[index] = { ...questions[index], ...updates }
  localStorage.setItem(STORAGE_KEYS.CUSTOM_QUESTIONS, JSON.stringify(questions))
  return questions[index]
}

export function deleteCustomQuestion(id: string): boolean {
  const questions = getCustomQuestions()
  const filtered = questions.filter((q) => q.id !== id)
  if (filtered.length === questions.length) return false

  localStorage.setItem(STORAGE_KEYS.CUSTOM_QUESTIONS, JSON.stringify(filtered))
  return true
}

export function getCustomQuestionsByBelt(beltId: string): CustomQuestion[] {
  return getCustomQuestions().filter((q) => q.beltId === beltId)
}

// Attendance Management
export function getAttendanceRecords(): AttendanceRecord[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem(STORAGE_KEYS.ATTENDANCE)
  return data ? JSON.parse(data) : []
}

export function saveAttendanceRecord(record: Omit<AttendanceRecord, "id" | "createdAt">): AttendanceRecord {
  const records = getAttendanceRecords()
  const newRecord: AttendanceRecord = {
    ...record,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }
  records.push(newRecord)
  localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(records))
  return newRecord
}

export function getAttendanceByStudent(studentId: string): AttendanceRecord[] {
  return getAttendanceRecords().filter((r) => r.studentId === studentId)
}

export function getAttendanceByDate(date: string): AttendanceRecord[] {
  return getAttendanceRecords().filter((r) => r.date === date)
}

export function deleteAttendanceRecord(id: string): boolean {
  const records = getAttendanceRecords()
  const filtered = records.filter((r) => r.id !== id)
  if (filtered.length === records.length) return false

  localStorage.setItem(STORAGE_KEYS.ATTENDANCE, JSON.stringify(filtered))
  return true
}

// App Mode Management
export function getAppMode(): { mode: "teacher" | "student"; studentId?: string } {
  if (typeof window === "undefined") return { mode: "teacher" }
  const data = localStorage.getItem(STORAGE_KEYS.APP_MODE)
  return data ? JSON.parse(data) : { mode: "teacher" }
}

export function setAppMode(mode: "teacher" | "student", studentId?: string): void {
  localStorage.setItem(STORAGE_KEYS.APP_MODE, JSON.stringify({ mode, studentId }))
}

export function clearAppMode(): void {
  localStorage.removeItem(STORAGE_KEYS.APP_MODE)
}

// Teacher Profile Management
export function getTeacherProfile(): TeacherProfile | null {
  if (typeof window === "undefined") return null
  const data = localStorage.getItem(STORAGE_KEYS.TEACHER_PROFILE)
  return data ? JSON.parse(data) : null
}

export function saveTeacherProfile(profile: Omit<TeacherProfile, "id" | "createdAt">): TeacherProfile {
  const newProfile: TeacherProfile = {
    ...profile,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  }
  localStorage.setItem(STORAGE_KEYS.TEACHER_PROFILE, JSON.stringify(newProfile))
  return newProfile
}

export function updateTeacherProfile(updates: Partial<TeacherProfile>): TeacherProfile | null {
  const profile = getTeacherProfile()
  if (!profile) return null

  const updated = { ...profile, ...updates }
  localStorage.setItem(STORAGE_KEYS.TEACHER_PROFILE, JSON.stringify(updated))
  return updated
}

export function initializeTeacherProfile(): TeacherProfile {
  const existing = getTeacherProfile()
  if (existing) return existing

  return saveTeacherProfile({
    name: "Professor",
    email: "professor@judoquiz.com",
    plan: "free",
  })
}
