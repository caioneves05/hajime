"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, BookOpen, Calendar, ArrowLeft, SettingsIcon } from "lucide-react"

interface TeacherDashboardProps {
  onNavigate: (view: "students" | "questions" | "attendance" | "settings" | null) => void
  onExit: () => void
}

export default function TeacherDashboard({ onNavigate, onExit }: TeacherDashboardProps) {
  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Painel do Professor</h2>
          <p className="text-muted-foreground">Gerencie alunos, questões e frequência</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => onNavigate("settings")} className="gap-2 bg-transparent">
            <SettingsIcon className="w-4 h-4" />
            Configurações
          </Button>
          <Button variant="outline" onClick={onExit} className="gap-2 bg-transparent">
            <ArrowLeft className="w-4 h-4" />
            Sair
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card
          className="cursor-pointer transition-all hover:scale-105 hover:shadow-lg border-2 hover:border-primary/50"
          onClick={() => onNavigate("students")}
        >
          <CardHeader>
            <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-blue-500" />
            </div>
            <CardTitle>Gerenciar Alunos</CardTitle>
            <CardDescription>Adicione, edite e controle os alunos e suas faixas habilitadas</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant="secondary">
              Acessar
            </Button>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer transition-all hover:scale-105 hover:shadow-lg border-2 hover:border-primary/50"
          onClick={() => onNavigate("questions")}
        >
          <CardHeader>
            <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-green-500" />
            </div>
            <CardTitle>Questões Personalizadas</CardTitle>
            <CardDescription>Crie e gerencie questões adicionais para cada faixa</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant="secondary">
              Acessar
            </Button>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer transition-all hover:scale-105 hover:shadow-lg border-2 hover:border-primary/50"
          onClick={() => onNavigate("attendance")}
        >
          <CardHeader>
            <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center mb-4">
              <Calendar className="w-6 h-6 text-orange-500" />
            </div>
            <CardTitle>Controle de Frequência</CardTitle>
            <CardDescription>Registre a presença dos alunos com data e observações</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant="secondary">
              Acessar
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-8 border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="text-lg">Dicas Rápidas</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>• Os alunos só podem estudar as faixas que você habilitar para eles</p>
          <p>• Questões personalizadas são integradas automaticamente aos quizzes</p>
          <p>• Use o controle de frequência para acompanhar a presença nas aulas</p>
        </CardContent>
      </Card>
    </div>
  )
}
