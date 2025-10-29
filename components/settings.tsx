"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, User, CreditCard, Palette, Check, Upload, Moon, Sun } from "lucide-react"
import { updateTeacherProfile, initializeTeacherProfile } from "@/lib/storage"
import type { TeacherProfile, Plan } from "@/types/quiz"

interface SettingsProps {
  onBack: () => void
}

const plans: Plan[] = [
  {
    id: "free",
    name: "Gratuito",
    price: 0,
    features: ["Até 10 alunos", "Questões básicas", "Controle de frequência"],
    maxStudents: 10,
    customQuestions: false,
    attendanceTracking: true,
    analytics: false,
  },
  {
    id: "basic",
    name: "Básico",
    price: 29.9,
    features: ["Até 50 alunos", "Questões personalizadas", "Controle de frequência", "Relatórios básicos"],
    maxStudents: 50,
    customQuestions: true,
    attendanceTracking: true,
    analytics: false,
  },
  {
    id: "premium",
    name: "Premium",
    price: 59.9,
    features: [
      "Alunos ilimitados",
      "Questões personalizadas",
      "Controle de frequência",
      "Relatórios avançados",
      "Análise de desempenho",
    ],
    maxStudents: -1,
    customQuestions: true,
    attendanceTracking: true,
    analytics: true,
  },
]

const defaultAvatars = [
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Jasmine",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Max",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Luna",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Oliver",
]

export default function Settings({ onBack }: SettingsProps) {
  const [profile, setProfile] = useState<TeacherProfile | null>(null)
  const [activeTab, setActiveTab] = useState<"profile" | "plan" | "appearance">("profile")
  const [formData, setFormData] = useState({ name: "", email: "", password: "" })
  const [showAvatarPicker, setShowAvatarPicker] = useState(false)
  const [saved, setSaved] = useState(false)
  const [theme, setTheme] = useState<"light" | "dark">("light")

  useEffect(() => {
    const teacherProfile = initializeTeacherProfile()
    setProfile(teacherProfile)
    setFormData({ name: teacherProfile.name, email: teacherProfile.email, password: "" })
    
    // Get current theme from localStorage or system preference
    const savedTheme = localStorage.getItem("theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    const currentTheme = savedTheme || (prefersDark ? "dark" : "light")
    setTheme(currentTheme as "light" | "dark")
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light"
    setTheme(newTheme)
    localStorage.setItem("theme", newTheme)
    document.documentElement.classList.toggle("dark", newTheme === "dark")
  }

  const handleSaveProfile = () => {
    if (!profile) return

    updateTeacherProfile({
      name: formData.name,
      email: formData.email,
    })

    setProfile({ ...profile, name: formData.name, email: formData.email })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleAvatarSelect = (avatar: string) => {
    if (!profile) return
    updateTeacherProfile({ avatar })
    setProfile({ ...profile, avatar })
    setShowAvatarPicker(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handlePlanChange = (planId: "free" | "basic" | "premium") => {
    if (!profile) return
    updateTeacherProfile({ plan: planId })
    setProfile({ ...profile, plan: planId })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  if (!profile) return null

  const currentPlan = plans.find((p) => p.id === profile.plan)

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Configurações</h2>
          <p className="text-muted-foreground">Gerencie seu perfil, plano e preferências</p>
        </div>
        <Button variant="outline" onClick={onBack} className="gap-2 bg-transparent">
          <ArrowLeft className="w-4 h-4" />
          Voltar
        </Button>
      </div>

      {saved && (
        <div className="mb-4 p-4 bg-green-500/10 border border-green-500/20 rounded-lg animate-slide-up flex items-center gap-2 text-green-600 dark:text-green-400">
          <Check className="w-5 h-5" />
          <span>Alterações salvas com sucesso!</span>
        </div>
      )}

      <div className="flex gap-2 mb-6 border-b border-border">
        <button
          onClick={() => setActiveTab("profile")}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === "profile"
              ? "text-primary border-b-2 border-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <User className="w-4 h-4 inline mr-2" />
          Perfil
        </button>
        <button
          onClick={() => setActiveTab("plan")}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === "plan"
              ? "text-primary border-b-2 border-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <CreditCard className="w-4 h-4 inline mr-2" />
          Plano
        </button>
        <button
          onClick={() => setActiveTab("appearance")}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === "appearance"
              ? "text-primary border-b-2 border-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Palette className="w-4 h-4 inline mr-2" />
          Aparência
        </button>
      </div>

      {activeTab === "profile" && (
        <div className="space-y-6 animate-fade-in">
          <Card>
            <CardHeader>
              <CardTitle>Informações Pessoais</CardTitle>
              <CardDescription>Atualize seus dados de perfil</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                    {profile.avatar ? (
                      <img
                        src={profile.avatar || "/placeholder.svg"}
                        alt="Avatar"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-12 h-12 text-primary" />
                    )}
                  </div>
                  <Button
                    size="sm"
                    variant="secondary"
                    className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0"
                    onClick={() => setShowAvatarPicker(!showAvatarPicker)}
                  >
                    <Upload className="w-4 h-4" />
                  </Button>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{profile.name}</h3>
                  <p className="text-sm text-muted-foreground">{profile.email}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Plano: <span className="font-medium text-primary">{currentPlan?.name}</span>
                  </p>
                </div>
              </div>

              {showAvatarPicker && (
                <Card className="animate-slide-up border-primary/20">
                  <CardHeader>
                    <CardTitle className="text-base">Escolha um Avatar</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                      {defaultAvatars.map((avatar, index) => (
                        <button
                          key={index}
                          onClick={() => handleAvatarSelect(avatar)}
                          className="w-16 h-16 rounded-full overflow-hidden border-2 border-border hover:border-primary transition-all hover:scale-110"
                        >
                          <img
                            src={avatar || "/placeholder.svg"}
                            alt={`Avatar ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nome</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Seu nome completo"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="seu@email.com"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Nova Senha (opcional)</Label>
                  <Input
                    id="password"
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="••••••••"
                  />
                  <p className="text-xs text-muted-foreground">Deixe em branco para manter a senha atual</p>
                </div>
              </div>

              <Button onClick={handleSaveProfile} className="w-full">
                Salvar Alterações
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "plan" && (
        <div className="space-y-6 animate-fade-in">
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle>Plano Atual: {currentPlan?.name}</CardTitle>
              <CardDescription>
                {currentPlan?.price === 0 ? "Gratuito" : `R$ ${currentPlan?.price}/mês`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {currentPlan?.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-500" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {plans.map((plan) => (
              <Card
                key={plan.id}
                className={`transition-all hover:shadow-lg ${
                  profile.plan === plan.id ? "border-2 border-primary" : "hover:border-primary/50"
                }`}
              >
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {plan.name}
                    {profile.plan === plan.id && (
                      <span className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded-full">Atual</span>
                    )}
                  </CardTitle>
                  <CardDescription className="text-2xl font-bold text-foreground">
                    {plan.price === 0 ? "Grátis" : `R$ ${plan.price}`}
                    {plan.price > 0 && <span className="text-sm font-normal text-muted-foreground">/mês</span>}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    onClick={() => handlePlanChange(plan.id)}
                    disabled={profile.plan === plan.id}
                    className="w-full"
                    variant={profile.plan === plan.id ? "secondary" : "default"}
                  >
                    {profile.plan === plan.id ? "Plano Atual" : plan.price === 0 ? "Usar Gratuito" : "Fazer Upgrade"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === "appearance" && (
        <div className="space-y-6 animate-fade-in">
          <Card>
            <CardHeader>
              <CardTitle>Tema da Aplicação</CardTitle>
              <CardDescription>Escolha entre modo claro ou escuro</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => theme === "dark" && toggleTheme()}
                  className={`p-6 rounded-lg border-2 transition-all ${
                    theme === "light" ? "border-primary bg-primary/5 scale-95" : "border-border hover:border-primary/50"
                  }`}
                >
                  <Sun className="w-8 h-8 mx-auto mb-3 text-yellow-500" />
                  <p className="font-medium">Modo Claro</p>
                  <p className="text-xs text-muted-foreground mt-1">Interface clara e vibrante</p>
                </button>

                <button
                  onClick={() => theme === "light" && toggleTheme()}
                  className={`p-6 rounded-lg border-2 transition-all ${
                    theme === "dark" ? "border-primary bg-primary/5 scale-95" : "border-border hover:border-primary/50"
                  }`}
                >
                  <Moon className="w-8 h-8 mx-auto mb-3 text-blue-500" />
                  <p className="font-medium">Modo Escuro</p>
                  <p className="text-xs text-muted-foreground mt-1">Interface escura e confortável</p>
                </button>
              </div>

              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">
                  O tema será aplicado em toda a aplicação, incluindo o painel do professor, telas de estudo e
                  gerenciamento de alunos.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pré-visualização</CardTitle>
              <CardDescription>Veja como a interface aparece no tema selecionado</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 p-4 bg-background border border-border rounded-lg">
                <div className="h-8 bg-primary rounded w-1/3" />
                <div className="h-4 bg-muted rounded w-2/3" />
                <div className="h-4 bg-muted rounded w-1/2" />
                <div className="flex gap-2 mt-4">
                  <div className="h-10 bg-primary rounded flex-1" />
                  <div className="h-10 bg-secondary rounded flex-1" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
