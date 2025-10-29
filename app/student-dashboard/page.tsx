"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import BeltSelection from "@/components/belt-selection"
import Quiz from "@/components/quiz"
import Results from "@/components/results"
import Header from "@/components/header"
import AuthGuard from "@/components/auth-guard"
import type { Belt, QuizResult } from "@/types/quiz"
import { getAppMode, setAppMode, clearAppMode, getStudentById, initializeSampleStudents, getStudents } from "@/lib/storage"
import { ArrowLeft } from "lucide-react"

export default function StudentDashboard() {
  const router = useRouter()
  const [selectedBelt, setSelectedBelt] = useState<Belt | null>(null)
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null)
  const [studentId, setStudentId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Initialize sample students if none exist
    initializeSampleStudents()
    
    // Check user authentication
    const isAuthenticated = localStorage.getItem("isAuthenticated")
    const userType = localStorage.getItem("userType")
    
    if (isAuthenticated !== "true" || userType !== "student") {
      router.push("/login")
      return
    }

    // Auto-login with a random student (since we don't have backend)
    const savedMode = getAppMode()
    if (savedMode.mode === "student" && savedMode.studentId) {
      // If already has a student logged in, use it
      setStudentId(savedMode.studentId)
    } else {
      // Auto-login with a random student
      const students = getStudents()
      if (students.length > 0) {
        const randomIndex = Math.floor(Math.random() * students.length)
        const randomStudent = students[randomIndex]
        setStudentId(randomStudent.id)
        setAppMode("student", randomStudent.id)
      }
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

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("userType")
    clearAppMode()
    setStudentId(null)
    router.push("/login")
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

  const handleReturnToSelection = () => {
    setSelectedBelt(null)
    setQuizResult(null)
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <Header userType="student" onLogout={handleLogout} />
        
        <main className="container mx-auto px-4 py-8 pt-20">
          <div className="space-y-6">
            {!selectedBelt && !quizResult && (
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-[#E63946] mb-2">Quiz de Judô</h1>
                <p className="text-muted-foreground">Prepare-se para os exames de faixas Kyū da CBJ</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Logado como: <span className="font-medium">{getStudentById(studentId!)?.name}</span>
                </p>
              </div>
            )}

            {!selectedBelt && !quizResult && (
              <BeltSelection onSelectBelt={handleBeltSelect} studentId={studentId} />
            )}

            {selectedBelt && !quizResult && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-6">
                  <Button
                    variant="outline"
                    onClick={handleReturnToSelection}
                    size="sm"
                    className="gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Voltar
                  </Button>
                  <h2 className="text-xl font-semibold">
                    Quiz - {selectedBelt.name}
                  </h2>
                </div>
                <Quiz
                  belt={selectedBelt}
                  onComplete={handleQuizComplete}
                  studentId={studentId!}
                />
              </div>
            )}

            {quizResult && (
              <div className="space-y-4">
                <Results
                  result={quizResult}
                  onRetry={handleRetry}
                  onChangeBelt={handleChangeBelt}
                />
              </div>
            )}
          </div>
        </main>
      </div>
    </AuthGuard>
  )
}