"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { QuizResult } from "@/types/quiz"
import { CheckCircle2, XCircle, Trophy, Medal, Star } from "lucide-react"
import { useEffect, useState } from "react"

interface ResultsProps {
  result: QuizResult
  onRetry: () => void
  onChangeBelt: () => void
}

export default function Results({ result, onRetry, onChangeBelt }: ResultsProps) {
  const percentage = (result.score / result.totalQuestions) * 100
  const passed = percentage >= 70
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    if (passed) {
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 3000)
    }
  }, [passed])

  const getFeedbackMessage = () => {
    if (percentage === 100) return "Perfeito! Você é um mestre!"
    if (percentage >= 90) return "Excelente! Desempenho excepcional!"
    if (percentage >= 80) return "Muito bom! Continue assim!"
    if (percentage >= 70) return "Bom trabalho! Você passou!"
    if (percentage >= 50) return "Continue treinando! Você está melhorando!"
    return "Não desista! A prática leva à perfeição!"
  }

  const getFeedbackIcon = () => {
    if (percentage >= 90) return <Trophy className="w-12 h-12 text-yellow-500 animate-bounce" />
    if (percentage >= 70) return <Medal className="w-12 h-12 text-blue-500 animate-bounce" />
    return <Star className="w-12 h-12 text-gray-500" />
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                backgroundColor: ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"][Math.floor(Math.random() * 5)],
              }}
            />
          ))}
        </div>
      )}

      <Card className="p-8 mb-8 animate-scale-in">
        <div className="text-center mb-8">
          <div className="mb-4 flex justify-center">{getFeedbackIcon()}</div>

          <div
            className={`w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center shadow-2xl border-4 border-white ${passed ? "animate-pulse-slow" : ""}`}
            style={{
              background: result.belt.color.includes("gradient") ? result.belt.color : result.belt.color,
              backgroundColor: !result.belt.color.includes("gradient") ? result.belt.color : undefined,
            }}
          >
            <span className="text-4xl font-bold text-white drop-shadow-lg">
              {result.score}/{result.totalQuestions}
            </span>
          </div>

          <h2 className="text-3xl font-bold text-foreground mb-2 animate-slide-in">{getFeedbackMessage()}</h2>
          <p className="text-muted-foreground text-lg mb-2 animate-slide-in" style={{ animationDelay: "100ms" }}>
            Você acertou {result.score} de {result.totalQuestions} questões ({percentage.toFixed(0)}%)
          </p>
          <p className="text-sm text-muted-foreground animate-slide-in" style={{ animationDelay: "200ms" }}>
            Faixa: {result.belt.name} - {result.belt.kyu}
          </p>
        </div>

        <div className="flex gap-4 justify-center">
          <Button
            onClick={onRetry}
            variant="default"
            className="transition-all hover:scale-105 animate-slide-up"
            style={{ animationDelay: "300ms" }}
          >
            Refazer Quiz
          </Button>
          <Button
            onClick={onChangeBelt}
            variant="outline"
            className="transition-all hover:scale-105 animate-slide-up bg-transparent"
            style={{ animationDelay: "400ms" }}
          >
            Mudar de Faixa
          </Button>
        </div>
      </Card>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-foreground mb-4 animate-slide-in">Revisão das Respostas</h3>
        {result.questions.map((question, index) => {
          const userAnswer = result.userAnswers[index]
          const isCorrect = userAnswer?.isCorrect

          return (
            <Card
              key={question.id}
              className="p-6 animate-slide-up hover:shadow-lg transition-all duration-300"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1">
                  {isCorrect ? (
                    <CheckCircle2 className="w-6 h-6 text-green-500 animate-scale-in" />
                  ) : (
                    <XCircle className="w-6 h-6 text-red-500 animate-scale-in" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-foreground mb-2">
                    {index + 1}. {question.question}
                  </p>
                  <div className="space-y-2 text-sm">
                    <p className="text-muted-foreground">
                      <span className="font-medium">Sua resposta:</span>{" "}
                      <span className={isCorrect ? "text-green-500 font-semibold" : "text-red-500 font-semibold"}>
                        {userAnswer?.selectedAnswer}
                      </span>
                    </p>
                    {!isCorrect && (
                      <p className="text-muted-foreground">
                        <span className="font-medium">Resposta correta:</span>{" "}
                        <span className="text-green-500 font-semibold">{question.correctAnswer}</span>
                      </p>
                    )}
                    {question.explanation && (
                      <p className="text-muted-foreground mt-2 p-3 bg-muted rounded-lg">
                        <span className="font-medium">Explicação:</span> {question.explanation}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
