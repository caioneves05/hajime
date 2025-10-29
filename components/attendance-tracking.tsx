"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, CalendarIcon, Check, X } from "lucide-react"
import {
  getStudents,
  getAttendanceRecords,
  saveAttendanceRecord,
  deleteAttendanceRecord,
  getAttendanceByDate,
} from "@/lib/storage"
import type { Student, AttendanceRecord } from "@/types/quiz"

interface AttendanceTrackingProps {
  onBack: () => void
}

export default function AttendanceTracking({ onBack }: AttendanceTrackingProps) {
  const [students, setStudents] = useState<Student[]>([])
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split("T")[0])
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([])
  const [observations, setObservations] = useState<Record<string, string>>({})

  useEffect(() => {
    setStudents(getStudents())
  }, [])

  useEffect(() => {
    loadAttendance()
  }, [selectedDate])

  const loadAttendance = () => {
    const records = getAttendanceByDate(selectedDate)
    setAttendanceRecords(records)

    // Load observations
    const obs: Record<string, string> = {}
    records.forEach((record) => {
      if (record.observations) {
        obs[record.studentId] = record.observations
      }
    })
    setObservations(obs)
  }

  const isPresent = (studentId: string): boolean => {
    return attendanceRecords.some((record) => record.studentId === studentId)
  }

  const toggleAttendance = (studentId: string) => {
    const existingRecord = attendanceRecords.find((r) => r.studentId === studentId)

    if (existingRecord) {
      // Remove attendance
      deleteAttendanceRecord(existingRecord.id)
      setObservations((prev) => {
        const newObs = { ...prev }
        delete newObs[studentId]
        return newObs
      })
    } else {
      // Add attendance
      saveAttendanceRecord({
        studentId,
        date: selectedDate,
        observations: observations[studentId] || undefined,
      })
    }

    loadAttendance()
  }

  const updateObservation = (studentId: string, value: string) => {
    setObservations((prev) => ({
      ...prev,
      [studentId]: value,
    }))

    // Update existing record if present
    const existingRecord = attendanceRecords.find((r) => r.studentId === studentId)
    if (existingRecord) {
      const allRecords = getAttendanceRecords()
      const recordToUpdate = allRecords.find((r) => r.id === existingRecord.id)
      if (recordToUpdate) {
        deleteAttendanceRecord(existingRecord.id)
        saveAttendanceRecord({
          studentId,
          date: selectedDate,
          observations: value || undefined,
        })
        loadAttendance()
      }
    }
  }

  const presentCount = attendanceRecords.length
  const totalStudents = students.length
  const attendanceRate = totalStudents > 0 ? Math.round((presentCount / totalStudents) * 100) : 0

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Controle de Frequência</h2>
          <p className="text-muted-foreground">Registre a presença dos alunos nas aulas</p>
        </div>
        <Button variant="outline" onClick={onBack} className="gap-2 bg-transparent">
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Data da Aula</CardDescription>
            <CardTitle className="text-2xl">
              {new Date(selectedDate + "T00:00:00").toLocaleDateString("pt-BR")}
            </CardTitle>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Presentes</CardDescription>
            <CardTitle className="text-2xl text-green-600">
              {presentCount} / {totalStudents}
            </CardTitle>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardDescription>Taxa de Presença</CardDescription>
            <CardTitle className="text-2xl text-primary">{attendanceRate}%</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-lg">Selecionar Data</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <CalendarIcon className="w-5 h-5 text-muted-foreground" />
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="max-w-xs"
            />
          </div>
        </CardContent>
      </Card>

      {students.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <CalendarIcon className="w-12 h-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground text-center">
              Nenhum aluno cadastrado ainda.
              <br />
              Adicione alunos primeiro para registrar frequência.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold mb-4">Lista de Alunos</h3>
          {students.map((student) => {
            const present = isPresent(student.id)
            return (
              <Card
                key={student.id}
                className={`transition-all animate-slide-up ${present ? "border-green-500 bg-green-50/50 dark:bg-green-950/20" : ""}`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <button
                      onClick={() => toggleAttendance(student.id)}
                      className={`flex-shrink-0 w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all ${
                        present
                          ? "bg-green-500 border-green-500 text-white scale-95"
                          : "border-border hover:border-primary"
                      }`}
                    >
                      {present ? <Check className="w-6 h-6" /> : <X className="w-6 h-6 text-muted-foreground" />}
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-lg">{student.name}</h4>
                          <p className="text-sm text-muted-foreground">{student.age} anos</p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            present ? "bg-green-500 text-white" : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {present ? "Presente" : "Ausente"}
                        </span>
                      </div>

                      {present && (
                        <div className="mt-3 animate-slide-up">
                          <Label htmlFor={`obs-${student.id}`} className="text-sm">
                            Observações (opcional)
                          </Label>
                          <Textarea
                            id={`obs-${student.id}`}
                            value={observations[student.id] || ""}
                            onChange={(e) => updateObservation(student.id, e.target.value)}
                            placeholder="Adicione observações sobre o desempenho, comportamento, etc..."
                            rows={2}
                            className="mt-1"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
