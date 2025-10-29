"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Plus, Pencil, Trash2, User, Calendar, TrendingUp } from "lucide-react"
import { getStudents, saveStudent, updateStudent, deleteStudent, getAttendanceByStudent } from "@/lib/storage"
import { belts } from "@/lib/quiz-data"
import type { Student } from "@/types/quiz"

interface StudentManagementProps {
  onBack: () => void
}

export default function StudentManagement({ onBack }: StudentManagementProps) {
  const [students, setStudents] = useState<Student[]>([])
  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [viewingStudent, setViewingStudent] = useState<Student | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    beltLevel: "0-kyu",
    enabledBelts: ["0-kyu"],
  })

  useEffect(() => {
    loadStudents()
  }, [])

  const loadStudents = () => {
    setStudents(getStudents())
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.age) {
      alert("Nome e idade são obrigatórios")
      return
    }

    const studentData = {
      name: formData.name,
      age: Number.parseInt(formData.age),
      email: formData.email || undefined,
      beltLevel: formData.beltLevel,
      enabledBelts: formData.enabledBelts,
    }

    if (editingId) {
      updateStudent(editingId, studentData)
    } else {
      saveStudent(studentData)
    }

    resetForm()
    loadStudents()
  }

  const handleDelete = (id: string) => {
    if (confirm("Tem certeza que deseja remover este aluno?")) {
      deleteStudent(id)
      loadStudents()
    }
  }

  const handleEdit = (student: Student) => {
    setEditingId(student.id)
    setFormData({
      name: student.name,
      age: student.age.toString(),
      email: student.email || "",
      beltLevel: student.beltLevel,
      enabledBelts: student.enabledBelts,
    })
    setIsAdding(true)
  }

  const resetForm = () => {
    setFormData({
      name: "",
      age: "",
      email: "",
      beltLevel: "0-kyu",
      enabledBelts: ["0-kyu"],
    })
    setIsAdding(false)
    setEditingId(null)
  }

  const toggleEnabledBelt = (beltId: string) => {
    setFormData((prev) => ({
      ...prev,
      enabledBelts: prev.enabledBelts.includes(beltId)
        ? prev.enabledBelts.filter((id) => id !== beltId)
        : [...prev.enabledBelts, beltId],
    }))
  }

  const handleViewStudent = (student: Student) => {
    setViewingStudent(student)
  }

  if (viewingStudent) {
    const attendance = getAttendanceByStudent(viewingStudent.id)
    const currentBelt = belts.find((b) => b.id === viewingStudent.beltLevel)
    const attendanceRate =
      attendance.length > 0
        ? Math.round((attendance.filter((a) => a.observations !== undefined).length / attendance.length) * 100)
        : 0

    return (
      <div className="animate-fade-in">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Detalhes do Aluno</h2>
            <p className="text-muted-foreground">Informações e histórico de presença</p>
          </div>
          <Button variant="outline" onClick={() => setViewingStudent(null)} className="gap-2 bg-transparent">
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-1">
            <CardHeader>
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <User className="w-10 h-10 text-primary" />
              </div>
              <CardTitle className="text-center">{viewingStudent.name}</CardTitle>
              <CardDescription className="text-center">{viewingStudent.age} anos</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {viewingStudent.email && (
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Email</p>
                  <p className="text-sm">{viewingStudent.email}</p>
                </div>
              )}
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Faixa Atual</p>
                <div
                  className="h-10 rounded-md flex items-center justify-center text-sm font-medium text-white shadow-sm"
                  style={{ background: currentBelt?.color }}
                >
                  {currentBelt?.kyu}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">
                  Faixas Habilitadas ({viewingStudent.enabledBelts.length})
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {viewingStudent.enabledBelts.map((beltId) => {
                    const belt = belts.find((b) => b.id === beltId)
                    return (
                      <div key={beltId} className="h-6 rounded" style={{ background: belt?.color }} title={belt?.kyu} />
                    )
                  })}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Histórico de Presença</CardTitle>
                  <CardDescription>Registro de frequência nas aulas</CardDescription>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <TrendingUp className="w-4 h-4 text-green-500" />
                  <span className="font-medium">{attendanceRate}% de presença</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {attendance.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Nenhum registro de presença ainda</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {attendance
                    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                    .map((record) => (
                      <div
                        key={record.id}
                        className="p-4 border border-border rounded-lg hover:bg-accent/50 transition-colors"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                              <Calendar className="w-5 h-5 text-green-500" />
                            </div>
                            <div>
                              <p className="font-medium">
                                {new Date(record.date).toLocaleDateString("pt-BR", {
                                  day: "2-digit",
                                  month: "long",
                                  year: "numeric",
                                })}
                              </p>
                              {record.observations && (
                                <p className="text-sm text-muted-foreground mt-1">{record.observations}</p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Gerenciar Alunos</h2>
          <p className="text-muted-foreground">Adicione e controle os alunos e suas faixas habilitadas</p>
        </div>
        <Button variant="outline" onClick={onBack} className="gap-2 bg-transparent">
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </Button>
      </div>

      {!isAdding ? (
        <>
          <Button onClick={() => setIsAdding(true)} className="mb-6 gap-2">
            <Plus className="w-4 h-4" />
            Adicionar Aluno
          </Button>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {students.map((student) => {
              const currentBelt = belts.find((b) => b.id === student.beltLevel)
              return (
                <Card key={student.id} className="animate-slide-up hover:shadow-lg transition-all">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <User className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{student.name}</CardTitle>
                          <CardDescription>{student.age} anos</CardDescription>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {student.email && (
                        <p className="text-sm text-muted-foreground truncate">Email: {student.email}</p>
                      )}
                      <div>
                        <p className="text-sm font-medium mb-1">Faixa Atual:</p>
                        <div
                          className="h-8 rounded-md flex items-center justify-center text-sm font-medium text-white shadow-sm"
                          style={{ background: currentBelt?.color }}
                        >
                          {currentBelt?.kyu}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium mb-1">Faixas Habilitadas: {student.enabledBelts.length}</p>
                      </div>
                      <div className="flex gap-2 pt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewStudent(student)}
                          className="flex-1"
                        >
                          <Calendar className="w-3 h-3 mr-1" />
                          Ver Detalhes
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleEdit(student)}>
                          <Pencil className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDelete(student.id)}
                          className="text-red-500 hover:text-red-600"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {students.length === 0 && (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <User className="w-12 h-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground text-center">
                  Nenhum aluno cadastrado ainda.
                  <br />
                  Clique em "Adicionar Aluno" para começar.
                </p>
              </CardContent>
            </Card>
          )}
        </>
      ) : (
        <Card className="animate-slide-up">
          <CardHeader>
            <CardTitle>{editingId ? "Editar Aluno" : "Adicionar Novo Aluno"}</CardTitle>
            <CardDescription>Preencha os dados do aluno e selecione as faixas habilitadas</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Nome completo"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="age">Idade *</Label>
                  <Input
                    id="age"
                    type="number"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    placeholder="Idade"
                    min="1"
                    max="100"
                    required
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="email">Email (opcional)</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@exemplo.com"
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="beltLevel">Faixa Atual *</Label>
                  <select
                    id="beltLevel"
                    value={formData.beltLevel}
                    onChange={(e) => setFormData({ ...formData, beltLevel: e.target.value })}
                    className="w-full h-10 px-3 rounded-md border border-input bg-background"
                    required
                  >
                    {belts.map((belt) => (
                      <option key={belt.id} value={belt.id}>
                        {belt.name} - {belt.kyu}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Faixas Habilitadas para Estudo *</Label>
                <p className="text-sm text-muted-foreground">Selecione quais faixas o aluno pode estudar no quiz</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {belts.map((belt) => (
                    <button
                      key={belt.id}
                      type="button"
                      onClick={() => toggleEnabledBelt(belt.id)}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        formData.enabledBelts.includes(belt.id)
                          ? "border-primary bg-primary/10 scale-95"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="h-6 rounded mb-2" style={{ background: belt.color }} />
                      <p className="text-xs font-medium text-center">{belt.kyu}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1">
                  {editingId ? "Salvar Alterações" : "Adicionar Aluno"}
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
