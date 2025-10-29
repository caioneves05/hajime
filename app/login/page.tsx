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
  CheckCircle2
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [userType, setUserType] = useState<"student" | "teacher">("teacher")
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      // Simulate login API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      console.log("Login attempt:", { email, password, rememberMe, userType })
      
      // Simulate successful login
      // In a real app, you would validate credentials with your backend
      if (email && password) {
        // Store authentication state
        localStorage.setItem('isAuthenticated', 'true')
        localStorage.setItem('userEmail', email)
        localStorage.setItem('userType', userType)
        
        // Redirect based on user type
        if (userType === "teacher") {
          router.push('/dashboard')
        } else {
          router.push('/student-dashboard')
        }
      } else {
        throw new Error('Credenciais inválidas')
      }
    } catch (error) {
      alert('Erro no login. Verifique suas credenciais.')
      setIsLoading(false)
    }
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

      {/* Main login container */}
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
            Entre na sua conta para gerenciar seu dojo
          </p>
        </motion.div>

        {/* Login form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Card className="border-2 border-border shadow-xl bg-card/95 backdrop-blur-sm">
            <CardHeader className="space-y-1 pb-4">
              <CardTitle className="text-2xl font-bold text-center text-foreground">
                Entrar
              </CardTitle>
              <p className="text-sm text-muted-foreground text-center">
                Acesse sua conta do Hajime
              </p>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* User Type Selection */}
              <div className="space-y-3">
                <Label className="text-foreground font-medium">
                  Tipo de Usuário
                </Label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setUserType("teacher")}
                    className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                      userType === "teacher"
                        ? "border-[#E63946] bg-[#E63946]/10 text-[#E63946]"
                        : "border-border bg-background text-muted-foreground hover:border-[#E63946]/50"
                    }`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <div className="text-2xl">👨‍🏫</div>
                      <span className="text-sm font-medium">Professor</span>
                      <span className="text-xs opacity-70">Gerenciar dojo</span>
                    </div>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => setUserType("student")}
                    className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                      userType === "student"
                        ? "border-[#E63946] bg-[#E63946]/10 text-[#E63946]"
                        : "border-border bg-background text-muted-foreground hover:border-[#E63946]/50"
                    }`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <div className="text-2xl">🥋</div>
                      <span className="text-sm font-medium">Aluno</span>
                      <span className="text-xs opacity-70">Área do aluno</span>
                    </div>
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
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
                      placeholder="Sua senha"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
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

                {/* Remember me and forgot password */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="remember"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 text-[#E63946] border-2 border-border rounded focus:ring-[#E63946] focus:ring-2"
                    />
                    <Label 
                      htmlFor="remember" 
                      className="text-sm text-muted-foreground cursor-pointer"
                    >
                      Lembrar de mim
                    </Label>
                  </div>
                  <Link 
                    href="/forgot-password" 
                    className="text-sm text-[#E63946] hover:text-[#d62839] transition-colors"
                  >
                    Esqueceu a senha?
                  </Link>
                </div>

                {/* Login button */}
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#E63946] hover:bg-[#d62839] text-white font-medium py-3 text-base transition-all duration-300 relative overflow-hidden group"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      />
                      Entrando...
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
                        {userType === "teacher" ? "👨‍🏫" : "🥋"}
                      </motion.div>
                      Entrar como {userType === "teacher" ? "Professor" : "Aluno"}
                    </>
                  )}
                  
                  {/* Hover effect */}
                  <motion.div
                    className="absolute inset-0 bg-linear-to-r from-[#d62839] to-[#c1253a] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  />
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

              {/* Sign up link */}
              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  Ainda não tem uma conta?{" "}
                  <Link 
                    href="/signup" 
                    className="text-[#E63946] hover:text-[#d62839] font-medium transition-colors"
                  >
                    Cadastre-se gratuitamente
                  </Link>
                </p>
              </div>

              {/* Security note */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-[#FFD700] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-foreground mb-1">
                      Seus dados estão protegidos
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Utilizamos criptografia de ponta e seguimos as normas da LGPD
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
                {userType === "teacher" ? "Recursos para Professores" : "Recursos para Alunos"}
              </h3>
              <div className="space-y-2">
                {userType === "teacher" ? (
                  <>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="w-3 h-3 text-[#FFD700]" />
                      Controle completo de presença e faixas
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="w-3 h-3 text-[#FFD700]" />
                      Gestão financeira automatizada
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="w-3 h-3 text-[#FFD700]" />
                      Banco de questões personalizado
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="w-3 h-3 text-[#FFD700]" />
                      Acompanhe seu progresso e graduações
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="w-3 h-3 text-[#FFD700]" />
                      Acesse exercícios e material de estudo
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="w-3 h-3 text-[#FFD700]" />
                      Visualize histórico de aulas e pagamentos
                    </div>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  )
}