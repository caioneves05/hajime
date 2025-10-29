"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Plus, Pencil, Trash2, BookOpen, ImageIcon } from "lucide-react"
import { getCustomQuestions, saveCustomQuestion, updateCustomQuestion, deleteCustomQuestion } from "@/lib/storage"
import { belts } from "@/lib/quiz-data"
import type { CustomQuestion } from "@/types/quiz"

interface QuestionManagementProps {
  onBack: () => void
}

export default function QuestionManagement({ onBack }: QuestionManagementProps) {
  const [questions, setQuestions] = useState<CustomQuestion[]>([])
  const [selectedBelt, setSelectedBelt] = useState<string>("0-kyu")
  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    question: "",
    type: "multiple-choice" as "multiple-choice" | "true-false" | "image-identification",
    options: ["", "", "", ""],
    correctAnswer: "",
    explanation: "",
    image: "",
  })

  useEffect(() => {
    loadQuestions()
  }, [selectedBelt])

  const loadQuestions = () => {
    const allQuestions = getCustomQuestions()
    setQuestions(allQuestions.filter((q) => q.beltId === selectedBelt))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.question || !formData.correctAnswer) {
      alert("Pergunta e resposta correta são obrigatórias")
      return
    }

    const questionData = {
      beltId: selectedBelt,
      question: formData.question,
      type: formData.type,
      options: formData.type === "true-false" ? ["Verdadeiro", "Falso"] : formData.options.filter((o) => o.trim()),
      correctAnswer: formData.correctAnswer,
      explanation: formData.explanation || undefined,
      image: formData.image || undefined,
    }

    if (editingId) {
      updateCustomQuestion(editingId, questionData)
    } else {
      saveCustomQuestion(questionData)
    }

    resetForm()
    loadQuestions()
  }

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja remover esta questão?")) {
      deleteCustomQuestion(id)
      loadQuestions()
    }
  }

  const handleEdit = (question: CustomQuestion) => {
    setEditingId(question.id)
    setFormData({
      question: question.question,
      type: question.type,
      options: question.type === "true-false" ? ["", "", "", ""] : [...question.options, "", "", "", ""].slice(0, 4),
      correctAnswer: question.correctAnswer,
      explanation: question.explanation || "",
      image: question.image || "",
    })
    setIsAdding(true)
  }

  const resetForm = () => {
    setFormData({
      question: "",
      type: "multiple-choice",
      options: ["", "", "", ""],
      correctAnswer: "",
      explanation: "",
      image: "",
    })
    setIsAdding(false)
    setEditingId(null)
  }

  const updateOption = (index: number, value: string) => {
    const newOptions = [...formData.options]
    newOptions[index] = value
    setFormData({ ...formData, options: newOptions })
  }

  const currentBelt = belts.find((b) => b.id === selectedBelt)

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Questões Personalizadas</h2>
          <p className="text-muted-foreground">Crie questões adicionais para cada faixa</p>
        </div>
        <Button variant="outline" onClick={onBack} className="gap-2 bg-transparent">
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </Button>
      </div>

      {!isAdding ? (
        <>
          <div className="mb-6 space-y-4">
            <Label>Selecione a Faixa</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {belts.map((belt) => (
                <button
                  key={belt.id}
                  onClick={() => setSelectedBelt(belt.id)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    selectedBelt === belt.id
                      ? "border-primary bg-primary/10 scale-95"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="h-8 rounded mb-2" style={{ background: belt.color }} />
                  <p className="text-xs font-medium text-center">{belt.kyu}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-semibold">
                Questões para {currentBelt?.name} - {currentBelt?.kyu}
              </h3>
              <p className="text-sm text-muted-foreground">{questions.length} questões personalizadas</p>
            </div>
            <Button onClick={() => setIsAdding(true)} className="gap-2">
              <Plus className="w-4 h-4" />
              Nova Questão
            </Button>
          </div>

          <div className="space-y-4">
            {questions.map((question, index) => (
              <Card key={question.id} className="animate-slide-up hover:shadow-lg transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-base mb-2">
                        {index + 1}. {question.question}
                      </CardTitle>
                      <div className="flex flex-wrap gap-2 text-sm">
                        <span className="px-2 py-1 bg-primary/10 text-primary rounded">
                          {question.type === "multiple-choice"
                            ? "Múltipla Escolha"
                            : question.type === "true-false"
                              ? "Verdadeiro/Falso"
                              : "Identificação de Imagem"}
                        </span>
                        {question.image && (
                          <span className="px-2 py-1 bg-blue-500/10 text-blue-500 rounded flex items-center gap-1">
                            <ImageIcon className="w-3 h-3" />
                            Com imagem
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(question)}>
                        <Pencil className="w-3 h-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(question.id)}
                        className="text-red-500 hover:text-red-600"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Alternativas:</p>
                    <ul className="space-y-1 text-sm">
                      {question.options.map((option, i) => (
                        <li
                          key={i}
                          className={`pl-3 ${option === question.correctAnswer ? "text-green-600 font-medium" : "text-muted-foreground"}`}
                        >
                          {option === question.correctAnswer ? "✓ " : "• "}
                          {option}
                        </li>
                      ))}
                    </ul>
                    {question.explanation && (
                      <div className="mt-3 p-3 bg-muted rounded-md">
                        <p className="text-sm">
                          <span className="font-medium">Explicação:</span> {question.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {questions.length === 0 && (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <BookOpen className="w-12 h-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground text-center">
                  Nenhuma questão personalizada para esta faixa.
                  <br />
                  Clique em "Nova Questão" para adicionar.
                </p>
              </CardContent>
            </Card>
          )}
        </>
      ) : (
        <Card className="animate-slide-up">
          <CardHeader>
            <CardTitle>{editingId ? "Editar Questão" : "Nova Questão"}</CardTitle>
            <CardDescription>
              Criando questão para {currentBelt?.name} - {currentBelt?.kyu}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="question">Pergunta *</Label>
                <Textarea
                  id="question"
                  value={formData.question}
                  onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                  placeholder="Digite a pergunta..."
                  rows={3}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="type">Tipo de Questão *</Label>
                <select
                  id="type"
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      type: e.target.value as "multiple-choice" | "true-false" | "image-identification",
                    })
                  }
                  className="w-full h-10 px-3 rounded-md border border-input bg-background"
                  required
                >
                  <option value="multiple-choice">Múltipla Escolha</option>
                  <option value="true-false">Verdadeiro/Falso</option>
                  <option value="image-identification">Identificação de Imagem</option>
                </select>
              </div>

              {formData.type !== "true-false" && (
                <div className="space-y-3">
                  <Label>Alternativas *</Label>
                  {formData.options.map((option, index) => (
                    <Input
                      key={index}
                      value={option}
                      onChange={(e) => updateOption(index, e.target.value)}
                      placeholder={`Alternativa ${index + 1}`}
                      required={index < 2}
                    />
                  ))}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="correctAnswer">Resposta Correta *</Label>
                {formData.type === "true-false" ? (
                  <select
                    id="correctAnswer"
                    value={formData.correctAnswer}
                    onChange={(e) => setFormData({ ...formData, correctAnswer: e.target.value })}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background"
                    required
                  >
                    <option value="">Selecione...</option>
                    <option value="Verdadeiro">Verdadeiro</option>
                    <option value="Falso">Falso</option>
                  </select>
                ) : (
                  <select
                    id="correctAnswer"
                    value={formData.correctAnswer}
                    onChange={(e) => setFormData({ ...formData, correctAnswer: e.target.value })}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background"
                    required
                  >
                    <option value="">Selecione a alternativa correta...</option>
                    {formData.options
                      .filter((o) => o.trim())
                      .map((option, index) => (
                        <option key={index} value={option}>
                          {option}
                        </option>
                      ))}
                  </select>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="explanation">Explicação (opcional)</Label>
                <Textarea
                  id="explanation"
                  value={formData.explanation}
                  onChange={(e) => setFormData({ ...formData, explanation: e.target.value })}
                  placeholder="Explique por que esta é a resposta correta..."
                  rows={2}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">URL da Imagem (opcional)</Label>
                <Input
                  id="image"
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://exemplo.com/imagem.jpg"
                />
                <p className="text-xs text-muted-foreground">Cole a URL de uma imagem ilustrativa para a questão</p>
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1">
                  {editingId ? "Salvar Alterações" : "Adicionar Questão"}
                </Button>
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
