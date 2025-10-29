"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { getStudents } from "@/lib/storage"
import { belts } from "@/lib/quiz-data"
import { User, ArrowLeft } from "lucide-react"

interface StudentLoginProps {
  onLogin: (studentId: string) => void
  onBack: () => void
}

export default function StudentLogin({ onLogin, onBack }: StudentLoginProps) {
  const students = getStudents()

  if (students.length === 0) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <User className="w-12 h-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground text-center mb-4">
              Nenhum aluno cadastrado ainda.
              <br />
              Peça ao professor para cadastrar você primeiro.
            </p>
            <Button variant="outline" onClick={onBack} className="gap-2 bg-transparent">
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-semibold">Selecione seu nome</h2>
        <Button variant="outline" onClick={onBack} className="gap-2 bg-transparent">
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {students.map((student, index) => {
          const currentBelt = belts.find((b) => b.id === student.beltLevel)
          return (
            <Card
              key={student.id}
              className="cursor-pointer hover:border-primary hover:shadow-xl hover:scale-105 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` }}
              onClick={() => onLogin(student.id)}
            >
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{student.name}</CardTitle>
                    <CardDescription>{student.age} anos</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-sm font-medium">Faixa Atual:</p>
                  <div
                    className="h-8 rounded-md flex items-center justify-center text-sm font-medium text-white shadow-sm"
                    style={{ background: currentBelt?.color }}
                  >
                    {currentBelt?.kyu}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
