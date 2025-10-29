"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  ArrowLeft,
  Shield,
  CheckCircle2,
  User,
  Phone,
  MapPin
} from "lucide-react"
import Link from "next/link"

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dojoName: "",
    city: "",
    password: "",
    confirmPassword: ""
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [acceptTerms, setAcceptTerms] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      alert("As senhas não coincidem!")
      return
    }
    
    setIsLoading(true)
    
    // Simulate signup API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    console.log("Signup attempt:", formData)
    alert("Conta criada com sucesso! Bem-vindo ao Hajime!")
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-background to-muted/30 flex items-center justify-center p-4">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10 overflow-hidden">
        <div className="absolute top-20 left-20 text-9xl font-bold text-foreground rotate-12">柔道</div>
        <div className="absolute bottom-20 right-20 text-9xl font-bold text-foreground -rotate-12">柔道</div>
        <div className="absolute top-1/2 left-10 text-6xl font-bold text-foreground opacity-30">始</div>
        <div className="absolute top-1/3 right-10 text-6xl font-bold text-foreground opacity-30">道</div>
      </div>

      {/* Main signup container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Back to home button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="mb-6"
        >
          <Link href="/">
            <Button 
              variant="ghost" 
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao início
            </Button>
          </Link>
        </motion.div>

        {/* Logo and welcome */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-foreground mb-2">
            <span className="text-[#E63946]">Hajime</span>
          </h1>
          <p className="text-muted-foreground">
            Crie sua conta e comece a gerenciar seu dojo
          </p>
        </motion.div>

        {/* Signup form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Card className="border-2 border-border shadow-xl bg-card/95 backdrop-blur-sm">
            <CardHeader className="space-y-1 pb-4">
              <CardTitle className="text-2xl font-bold text-center text-foreground">
                Criar Conta
              </CardTitle>
              <p className="text-sm text-muted-foreground text-center">
                Comece seu teste grátis de 14 dias
              </p>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name field */}
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground font-medium">
                    Nome completo
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="Seu nome completo"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      required
                      className="pl-10 border-2 focus:border-[#E63946] transition-colors"
                    />
                  </div>
                </div>

                {/* Email field */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground font-medium">
                    E-mail
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      required
                      className="pl-10 border-2 focus:border-[#E63946] transition-colors"
                    />
                  </div>
                </div>

                {/* Phone field */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-foreground font-medium">
                    Telefone
                  </Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="(11) 99999-9999"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      required
                      className="pl-10 border-2 focus:border-[#E63946] transition-colors"
                    />
                  </div>
                </div>

                {/* Dojo name field */}
                <div className="space-y-2">
                  <Label htmlFor="dojoName" className="text-foreground font-medium">
                    Nome do Dojo
                  </Label>
                  <div className="relative">
                    <span className="absolute left-3 top-3 text-sm text-muted-foreground">🥋</span>
                    <Input
                      id="dojoName"
                      type="text"
                      placeholder="Ex: Academia Bushido"
                      value={formData.dojoName}
                      onChange={(e) => handleInputChange("dojoName", e.target.value)}
                      required
                      className="pl-10 border-2 focus:border-[#E63946] transition-colors"
                    />
                  </div>
                </div>

                {/* City field */}
                <div className="space-y-2">
                  <Label htmlFor="city" className="text-foreground font-medium">
                    Cidade
                  </Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="city"
                      type="text"
                      placeholder="Ex: São Paulo - SP"
                      value={formData.city}
                      onChange={(e) => handleInputChange("city", e.target.value)}
                      required
                      className="pl-10 border-2 focus:border-[#E63946] transition-colors"
                    />
                  </div>
                </div>

                {/* Password field */}
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-foreground font-medium">
                    Senha
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Mínimo 8 caracteres"
                      value={formData.password}
                      onChange={(e) => handleInputChange("password", e.target.value)}
                      required
                      minLength={8}
                      className="pl-10 pr-10 border-2 focus:border-[#E63946] transition-colors"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-1 top-1 h-8 w-8 p-0 hover:bg-transparent"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                </div>

                {/* Confirm Password field */}
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-foreground font-medium">
                    Confirmar senha
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Digite a senha novamente"
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                      required
                      className="pl-10 pr-10 border-2 focus:border-[#E63946] transition-colors"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-1 top-1 h-8 w-8 p-0 hover:bg-transparent"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                </div>

                {/* Terms acceptance */}
                <div className="flex items-start space-x-2">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    className="w-4 h-4 text-[#E63946] border-2 border-border rounded focus:ring-[#E63946] focus:ring-2 mt-1"
                    required
                  />
                  <Label 
                    htmlFor="terms" 
                    className="text-sm text-muted-foreground cursor-pointer leading-relaxed"
                  >
                    Aceito os{" "}
                    <Link href="/terms" className="text-[#E63946] hover:text-[#d62839] transition-colors">
                      Termos de Uso
                    </Link>
                    {" "}e{" "}
                    <Link href="/privacy" className="text-[#E63946] hover:text-[#d62839] transition-colors">
                      Política de Privacidade
                    </Link>
                  </Label>
                </div>

                {/* Signup button */}
                <Button
                  type="submit"
                  disabled={isLoading || !acceptTerms}
                  className="w-full bg-[#E63946] hover:bg-[#d62839] text-white font-medium py-3 text-base transition-all duration-300 relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      />
                      Criando conta...
                    </div>
                  ) : (
                    <>
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className="mr-2"
                      >
                        🥋
                      </motion.div>
                      Começar teste grátis
                    </>
                  )}
                </Button>
              </form>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">
                    Ou
                  </span>
                </div>
              </div>

              {/* Login link */}
              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  Já tem uma conta?{" "}
                  <Link 
                    href="/login" 
                    className="text-[#E63946] hover:text-[#d62839] font-medium transition-colors"
                  >
                    Fazer login
                  </Link>
                </p>
              </div>

              {/* Security note */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-[#FFD700] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-foreground mb-1">
                      Teste grátis por 14 dias
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Sem cartão de crédito • Cancele quando quiser • Suporte completo
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Features reminder */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-8"
        >
          <Card className="border border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-4">
              <h3 className="text-sm font-medium text-foreground mb-3">
                O que você vai conseguir fazer:
              </h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <CheckCircle2 className="w-3 h-3 text-[#FFD700]" />
                  Gerenciar até 30 alunos no plano básico
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <CheckCircle2 className="w-3 h-3 text-[#FFD700]" />
                  Controlar presença e graduações
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <CheckCircle2 className="w-3 h-3 text-[#FFD700]" />
                  Criar questões para exames de faixa
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  )
}