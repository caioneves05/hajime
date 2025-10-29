"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import BeltSelection from "@/components/belt-selection"
import Quiz from "@/components/quiz"
import Results from "@/components/results"
import TeacherDashboard from "@/components/teacher-dashboard"
import StudentManagement from "@/components/student-management"
import QuestionManagement from "@/components/question-management"
import AttendanceTracking from "@/components/attendance-tracking"
import StudentLogin from "@/components/student-login"
import Settings from "@/components/settings"
import Header from "@/components/header"
import AuthGuard from "@/components/auth-guard"
import type { Belt, QuizResult } from "@/types/quiz"
import { getAppMode, setAppMode, clearAppMode, getStudentById } from "@/lib/storage"
import { User, GraduationCap } from "lucide-react"

export default function JudoQuizApp() {
  const router = useRouter()
  const [mode, setMode] = useState<"select" | "teacher" | "student" | null>(null)
  const [teacherView, setTeacherView] = useState<
    "dashboard" | "students" | "questions" | "attendance" | "settings" | null
  >("dashboard")
  const [selectedBelt, setSelectedBelt] = useState<Belt | null>(null)
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null)
  const [studentId, setStudentId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check user authentication and type from login system
    const isAuthenticated = localStorage.getItem("isAuthenticated")
    const userType = localStorage.getItem("userType")
    
    if (isAuthenticated !== "true") {
      router.push("/login")
      return
    }

    if (userType === "student") {
      router.push("/student-dashboard")
      return
    }

    // If teacher, continue with teacher mode
    if (userType === "teacher") {
      setMode("teacher")
      setAppMode("teacher")
    } else {
      // Fallback to selection mode if no userType
      setMode("select")
    }
    
    setIsLoading(false)
  }, [router])

  // Show loading while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#E63946] mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando dashboard...</p>
        </div>
      </div>
    )
  }

  const handleModeSelect = (selectedMode: "teacher" | "student") => {
    if (selectedMode === "teacher") {
      // Redirect to login to authenticate as teacher
      localStorage.setItem("requestedRole", "teacher")
      router.push("/login")
    } else {
      // Redirect to login to authenticate as student
      localStorage.setItem("requestedRole", "student")
      router.push("/login")
    }
  }

  const handleStudentLogin = (id: string) => {
    setStudentId(id)
    setAppMode("student", id)
  }

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("userType")
    clearAppMode()
    router.push("/login")
  }

  const handleExitMode = () => {
    handleLogout()
  }

  const handleBeltSelect = (belt: Belt) => {
    setSelectedBelt(belt)
    setQuizResult(null)
  }

  const handleQuizComplete = (result: QuizResult) => {
    setQuizResult(result)
  }

  const handleRetry = () => {
    setQuizResult(null)
  }

  const handleChangeBelt = () => {
    setSelectedBelt(null)
    setQuizResult(null)
  }

  const handleTeacherNavigate = (view: "students" | "questions" | "attendance" | "settings" | null) => {
    setTeacherView(view || "dashboard")
  }

  // Mode selection screen - should only show if not authenticated
  if (mode === null || mode === "select") {
    return (
      <main className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3 text-balance">Hajime</h1>
            <p className="text-muted-foreground text-lg">Prepare-se para os exames de faixas Kyū da CBJ</p>
          </header>

          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-semibold text-center mb-8">Selecione o modo de acesso</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button
                onClick={() => handleModeSelect("teacher")}
                className="p-8 rounded-xl border-2 border-border hover:border-primary hover:shadow-xl transition-all duration-300 group bg-card"
              >
                <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">Professor</h3>
                <p className="text-sm text-muted-foreground">Gerencie alunos, questões e controle de frequência</p>
              </button>

              <button
                onClick={() => handleModeSelect("student")}
                className="p-8 rounded-xl border-2 border-border hover:border-primary hover:shadow-xl transition-all duration-300 group bg-card"
              >
                <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <User className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">Aluno</h3>
                <p className="text-sm text-muted-foreground">Faça login e estude para os exames de faixa</p>
              </button>
            </div>
          </div>
        </div>
      </main>
    )
  }

  // Teacher mode
  if (mode === "teacher") {
    return (
      <AuthGuard>
        <div className="min-h-screen bg-background">
          <Header userType="teacher" onLogout={handleLogout} />
          
          <main className="container mx-auto px-4 py-8 pt-20">
            <header className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3 text-balance">Hajime</h1>
              <p className="text-muted-foreground text-lg">Painel do Professor</p>
            </header>

            {teacherView === "dashboard" && (
              <TeacherDashboard onNavigate={handleTeacherNavigate} onExit={handleLogout} />
            )}
            {teacherView === "students" && <StudentManagement onBack={() => setTeacherView("dashboard")} />}
            {teacherView === "questions" && <QuestionManagement onBack={() => setTeacherView("dashboard")} />}
            {teacherView === "attendance" && <AttendanceTracking onBack={() => setTeacherView("dashboard")} />}
            {teacherView === "settings" && <Settings onBack={() => setTeacherView("dashboard")} />}
          </main>
        </div>
      </AuthGuard>
    )
  }

  // Student mode should redirect to student dashboard
  if (mode === "student") {
    router.push("/student-dashboard")
    return null
  }

  // This should never render since students are redirected
  return null
}
