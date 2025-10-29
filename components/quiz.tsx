"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { getQuestionsForBelt } from "@/lib/quiz-data"
import type { Belt, Question, QuizResult, UserAnswer } from "@/types/quiz"
import Image from "next/image"

interface QuizProps {
  belt: Belt
  onComplete: (result: QuizResult) => void
  studentId?: string
}

export default function Quiz({ belt, onComplete, studentId }: QuizProps) {
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([])
  const [isAnswered, setIsAnswered] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(true)
    const quizQuestions = getQuestionsForBelt(belt.id)
    setQuestions(quizQuestions)
    setIsLoading(false)
  }, [belt.id])

  const handleAnswerSelect = (answer: string) => {
    if (!isAnswered) {
      setSelectedAnswer(answer)
    }
  }

  const handleConfirm = () => {
    if (!selectedAnswer || !currentQuestion) return

    const isCorrect = selectedAnswer === currentQuestion.correctAnswer
    setUserAnswers([
      ...userAnswers,
      {
        questionId: currentQuestion.id,
        selectedAnswer,
        isCorrect,
      },
    ])
    setIsAnswered(true)
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentQuestionIndex(currentQuestionIndex + 1)
        setSelectedAnswer(null)
        setIsAnswered(false)
        setIsTransitioning(false)
      }, 300)
    } else {
      // Quiz complete
      const score =
        userAnswers.filter((a) => a.isCorrect).length +
        (isAnswered && selectedAnswer === currentQuestion.correctAnswer ? 1 : 0)
      onComplete({
        belt,
        questions,
        userAnswers: isAnswered
          ? [
              ...userAnswers,
              {
                questionId: currentQuestion.id,
                selectedAnswer: selectedAnswer!,
                isCorrect: selectedAnswer === currentQuestion.correctAnswer,
              },
            ]
          : userAnswers,
        score,
        totalQuestions: questions.length,
      })
    }
  }

  // Show loading state
  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="animate-pulse">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Carregando perguntas...</p>
        </div>
      </div>
    )
  }

  // Show error if no questions found
  if (questions.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="mb-4">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">⚠️</span>
          </div>
          <h3 className="text-lg font-semibold mb-2">Nenhuma pergunta encontrada</h3>
          <p className="text-muted-foreground">
            Não há perguntas disponíveis para a faixa {belt.name}.
          </p>
        </div>
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100

  // This should not happen if questions.length > 0, but just in case
  if (!currentQuestion) {
    return (
      <div className="text-center py-12">
        <div className="mb-4">
          <div className="w-16 h-16 rounded-full bg-yellow-100 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🤔</span>
          </div>
          <h3 className="text-lg font-semibold mb-2">Erro ao carregar pergunta</h3>
          <p className="text-muted-foreground">
            Ocorreu um erro ao carregar a pergunta atual.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">
            Questão {currentQuestionIndex + 1} de {questions.length}
          </span>
          <div className="flex items-center gap-2">
            <div
              className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
              style={{
                background: belt.color.includes("gradient") ? belt.color : belt.color,
                backgroundColor: !belt.color.includes("gradient") ? belt.color : undefined,
              }}
            />
            <span className="text-sm font-medium text-foreground">{belt.name}</span>
          </div>
        </div>
        <Progress value={progress} className="h-2 transition-all duration-500" />
      </div>

      <Card
        className={`p-8 transition-all duration-300 ${isTransitioning ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}
      >
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-foreground mb-4 text-balance animate-slide-in">
            {currentQuestion.question}
          </h2>
          {currentQuestion.image && (
            <div className="relative w-full h-64 mb-6 rounded-lg overflow-hidden bg-muted shadow-lg animate-fade-in">
              <Image
                src={currentQuestion.image || "/placeholder.svg"}
                alt="Técnica de Judô"
                fill
                className="object-contain"
              />
            </div>
          )}
        </div>

        <div className="space-y-3 mb-6">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === option
            const isCorrect = option === currentQuestion.correctAnswer
            const showCorrect = isAnswered && isCorrect
            const showIncorrect = isAnswered && isSelected && !isCorrect

            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(option)}
                disabled={isAnswered}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-300 animate-slide-up ${
                  showCorrect
                    ? "border-green-500 bg-green-500/10 scale-105"
                    : showIncorrect
                      ? "border-red-500 bg-red-500/10 shake"
                      : isSelected
                        ? "border-primary bg-primary/10 scale-105"
                        : "border-border hover:border-primary/50 hover:scale-102"
                } ${isAnswered ? "cursor-not-allowed" : "cursor-pointer"}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="text-foreground font-medium">{option}</span>
              </button>
            )
          })}
        </div>

        {isAnswered && currentQuestion.explanation && (
          <div className="mb-6 p-4 rounded-lg bg-muted animate-slide-in">
            <p className="text-sm font-semibold text-foreground mb-2">Explicação:</p>
            <p className="text-sm text-muted-foreground">{currentQuestion.explanation}</p>
          </div>
        )}

        <div className="flex gap-3">
          {!isAnswered ? (
            <Button
              onClick={handleConfirm}
              disabled={!selectedAnswer}
              className="flex-1 transition-all hover:scale-105"
            >
              Confirmar
            </Button>
          ) : (
            <Button onClick={handleNext} className="flex-1 transition-all hover:scale-105">
              {currentQuestionIndex < questions.length - 1 ? "Próxima" : "Ver Resultado"}
            </Button>
          )}
        </div>
      </Card>
    </div>
  )
}
