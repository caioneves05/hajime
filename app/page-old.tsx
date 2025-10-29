"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { motion } from "framer-motion"

import {
  CheckCircle2,
  Moon,
  Sun,
  Check,
  Users,
  Shield,
  ChevronDown,
  Calendar,
  CreditCard,
  BookOpen,
  Award,
  BarChart3,
} from "lucide-react"

import { useState, useEffect } from "react"

export default function HajimeLanding() {
  const [isDark, setIsDark] = useState(false)
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem("theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches

    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      setIsDark(true)
      document.documentElement.classList.add("dark")
    }
  }, [])

  const toggleDarkMode = () => {
    setIsDark(!isDark)
    if (!isDark) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Form submitted:", { name, email })
    alert("Obrigado! Entraremos em contato em breve.")
    setName("")
    setEmail("")
  }

  const belts = [
    { name: "11º Kyū", color: "bg-gradient-to-r from-white to-gray-400 border-2 border-gray-300" },
    { name: "10º Kyū", color: "bg-gray-400" },
    { name: "9º Kyū", color: "bg-gradient-to-r from-gray-400 to-blue-500" },
    { name: "8º Kyū", color: "bg-blue-500" },
    { name: "7º Kyū", color: "bg-gradient-to-r from-blue-500 to-yellow-400" },
    { name: "6º Kyū", color: "bg-yellow-400" },
    { name: "5º Kyū", color: "bg-gradient-to-r from-yellow-400 to-orange-500" },
    { name: "4º Kyū", color: "bg-orange-500" },
    { name: "3º Kyū", color: "bg-green-500" },
    { name: "2º Kyū", color: "bg-purple-600" },
    { name: "1º Kyū", color: "bg-amber-800" },
  ]

  const benefits = [
    {
      icon: Calendar,
      title: "Controle de Presença Automatizado",
      description:
        "Registre e acompanhe a frequência de todos os alunos em poucos cliques. Relatórios mensais automáticos.",
    },
    {
      icon: Award,
      title: "Gestão Completa de Faixas",
      description: "Acompanhe a evolução de cada aluno, registre graduações e tenha histórico completo de progressão.",
    },
    {
      icon: CreditCard,
      title: "Controle Financeiro Simplificado",
      description: "Gerencie mensalidades, veja quem está em dia e envie lembretes automáticos de pagamento.",
    },
    {
      icon: BookOpen,
      title: "Banco de Questões Personalizável",
      description: "Crie, edite e organize questões para exames de faixa. Gere provas automaticamente por nível.",
    },
    {
      icon: BarChart3,
      title: "Relatórios e Análises",
      description: "Visualize o desempenho do seu dojo com dashboards intuitivos e relatórios detalhados.",
    },
    {
      icon: Users,
      title: "Gestão de Alunos Centralizada",
      description: "Todos os dados dos seus alunos em um só lugar: contatos, histórico, pagamentos e evolução.",
    },
  ]

  const pricingPlans = [
    {
      name: "Básico",
      price: "R$ 149,90",
      description: "Ideal para dojos pequenos",
      features: [
        "Até 30 alunos",
        "Controle de presença",
        "Gestão de faixas",
        "Banco de questões básico",
        "Relatórios simples",
        "Suporte por email",
      ],
      highlighted: false,
    },
    {
      name: "Profissional",
      price: "R$ 299,90",
      description: "Melhor para academias em crescimento",
      features: [
        "Até 100 alunos",
        "Todas as funcionalidades do Básico",
        "Controle financeiro completo",
        "Banco de questões ilimitado",
        "Relatórios avançados e dashboards",
        "Lembretes automáticos",
        "Suporte prioritário",
      ],
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "R$ 599,90",
      description: "Para grandes academias e redes",
      features: [
        "Alunos ilimitados",
        "Todas as funcionalidades do Profissional",
        "Múltiplos instrutores e permissões",
        "API para integrações",
        "Personalização completa",
        "Treinamento da equipe",
        "Suporte dedicado 24/7",
      ],
      highlighted: false,
    },
  ]

  const testimonials = [
    {
      quote:
        "O Hajime revolucionou a gestão do meu dojo. Economizo 10 horas por semana que antes gastava com planilhas e controles manuais.",
      author: "Sensei Marcos Silva",
      rank: "3º Dan - Academia Bushido (45 alunos)",
      avatar: "MS",
    },
    {
      quote:
        "Finalmente consigo acompanhar a evolução de cada aluno e ter controle total das mensalidades. Minha inadimplência caiu 60%!",
      author: "Sensei Carla Mendes",
      rank: "4º Dan - Dojo Ippon (78 alunos)",
      avatar: "CM",
    },
    {
      quote:
        "O banco de questões personalizável é incrível. Crio exames específicos para cada faixa em minutos. Meus alunos adoram!",
      author: "Sensei Roberto Tanaka",
      rank: "5º Dan - Centro de Judô Kodokan (120 alunos)",
      avatar: "RT",
    },
  ]

  const faqs = [
    {
      question: "Preciso de conhecimentos técnicos para usar o Hajime?",
      answer:
        "Não! O Hajime foi desenvolvido para ser extremamente intuitivo. Se você sabe usar WhatsApp, consegue usar o Hajime. Além disso, oferecemos treinamento completo na contratação.",
    },
    {
      question: "Meus dados e os dados dos alunos estão seguros?",
      answer:
        "Absolutamente! Utilizamos criptografia de ponta e servidores seguros. Seus dados são protegidos de acordo com a LGPD e fazemos backups diários automáticos.",
    },
    {
      question: "Posso importar meus alunos de planilhas existentes?",
      answer:
        "Sim! Oferecemos importação fácil de planilhas Excel/Google Sheets. Nossa equipe também pode ajudar na migração dos seus dados sem custo adicional.",
    },
    {
      question: "E se eu precisar de mais alunos do que o plano permite?",
      answer:
        "Você pode fazer upgrade a qualquer momento! A diferença de valor é calculada proporcionalmente e você mantém todas as suas configurações e dados.",
    },
    {
      question: "Posso testar antes de comprar?",
      answer:
        "Sim! Oferecemos 14 dias de teste grátis com acesso completo a todas as funcionalidades. Não pedimos cartão de crédito para começar.",
    },
  ]

  return (
    <div className="min-h-screen bg-linear-to-b from-background to-muted/30">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto max-w-6xl px-4 py-4 flex justify-between items-center">
          <motion.h1 
            className="text-2xl font-bold text-foreground"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <span className="text-[#E63946]">Hajime</span>
          </motion.h1>
          
          <div className="flex items-center gap-4">
            {/* Botão de Login Criativo */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <Button
                variant="outline"
                className="relative overflow-hidden group bg-transparent border-2 border-[#E63946]/20 hover:border-[#E63946] text-foreground hover:text-white transition-all duration-300"
                size="sm"
              >
                {/* Efeito de preenchimento animado */}
                <motion.div
                  className="absolute inset-0 bg-linear-to-r from-[#E63946] to-[#d62839] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                />
                
                {/* Partículas flutuantes */}
                <motion.div
                  className="absolute top-1/2 left-1/2 w-1 h-1 bg-[#FFD700] rounded-full opacity-0 group-hover:opacity-100"
                  style={{ x: "-50%", y: "-50%" }}
                  animate={{
                    scale: [0, 1, 0],
                    opacity: [0, 1, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: 0.5
                  }}
                />
                
                {/* Conteúdo do botão */}
                <span className="relative z-10 flex items-center gap-2 font-medium">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    🥋
                  </motion.div>
                  Entrar
                </span>
                
                {/* Brilho sutil */}
                <motion.div
                  className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100"
                  animate={{
                    x: ["-100%", "100%"]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatDelay: 2,
                    ease: "easeInOut"
                  }}
                />
              </Button>
            </motion.div>

            {/* Botão de Dark Mode */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.5, type: "spring" }}
            >
              <Button
                variant="outline"
                size="icon"
                onClick={toggleDarkMode}
                className="rounded-full bg-transparent border-border hover:border-[#FFD700] transition-all duration-300 group"
                aria-label="Toggle dark mode"
              >
                {mounted && (
                  <motion.div
                    animate={{ rotate: isDark ? 180 : 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="relative"
                  >
                    {isDark ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Sun className="h-5 w-5 text-[#FFD700] group-hover:drop-shadow-[0_0_8px_rgba(255,215,0,0.6)]" />
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Moon className="h-5 w-5 text-foreground group-hover:text-[#FFD700]" />
                      </motion.div>
                    )}
                  </motion.div>
                )}
                {!mounted && (
                  <Moon className="h-5 w-5 text-foreground group-hover:text-[#FFD700]" />
                )}
              </Button>
            </motion.div>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden px-4 py-20 md:py-32 mt-16">
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute top-10 left-10 text-9xl font-bold text-foreground">柔道</div>
          <div className="absolute bottom-10 right-10 text-9xl font-bold text-foreground">柔道</div>
        </div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-5xl md:text-7xl font-bold text-foreground mb-6 text-balance">
              Gerencie seu dojo com <span className="text-[#E63946]">10x menos trabalho</span>
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground mb-4 max-w-3xl mx-auto text-pretty">
              Plataforma completa para controle de presença, faixas, pagamentos e exames. Tudo em um só lugar.
            </p>
            <p className="text-sm text-muted-foreground mb-8 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#FFD700]" />
              Mais de 150 instrutores já otimizaram a gestão dos seus dojos
            </p>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button size="lg" className="bg-[#E63946] hover:bg-[#d62839] text-white px-8 py-6 text-lg">
                Testar Grátis por 14 Dias
              </Button>
              <Button size="lg" variant="outline" className="px-8 py-6 text-lg bg-transparent">
                Ver Demonstração
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-16 relative"
          >
            <div className="relative mx-auto max-w-4xl">
              <div className="absolute inset-0 bg-linear-to-r from-[#FFD700]/20 to-[#E63946]/20 blur-3xl" />
              <img
                src="/judoka-training-in-modern-digital-dojo-with-tablet.jpg"
                alt="Instrutor gerenciando dojo com tablet"
                className="relative rounded-lg shadow-2xl w-full"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-20 bg-card">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              Cansado de perder tempo com tarefas administrativas?
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground text-left max-w-2xl mx-auto">
              <p className="text-pretty">
                Você se tornou instrutor de judô para ensinar e transformar vidas, não para passar horas em planilhas
                desorganizadas, perseguir alunos por mensalidades atrasadas ou criar provas manualmente.
              </p>
              <p className="text-pretty">
                Controlar presença em papel, gerenciar pagamentos em cadernos, criar questões de exame do zero toda vez,
                e ainda tentar lembrar qual aluno está pronto para a próxima faixa... Isso consome um tempo precioso que
                você poderia estar dedicando ao que realmente importa: seus alunos.
              </p>
              <p className="text-pretty font-semibold text-foreground">
                E se você pudesse automatizar tudo isso e focar 100% no ensino? É exatamente isso que o Hajime faz.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-20 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Tudo que você precisa para gerenciar seu dojo
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty">
              Uma plataforma completa e intuitiva que centraliza toda a gestão do seu dojo
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="border-2 hover:border-[#FFD700] transition-colors h-full">
                  <CardContent className="p-6">
                    <benefit.icon className="w-12 h-12 mb-4 text-[#E63946]" />
                    <h3 className="text-xl font-bold text-foreground mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <Card className="border-2 border-border shadow-xl">
              <CardContent className="p-8">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-foreground mb-4">Dashboard do Instrutor</h3>
                  <p className="text-muted-foreground mb-6">Visualize tudo que acontece no seu dojo em tempo real</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-muted/50 p-6 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Users className="w-5 h-5 text-[#E63946]" />
                        <span className="font-semibold text-foreground">Alunos Ativos</span>
                      </div>
                      <span className="text-3xl font-bold text-foreground">78</span>
                    </div>
                    <div className="text-sm text-muted-foreground">+12 este mês</div>
                  </div>

                  <div className="bg-muted/50 p-6 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-5 h-5 text-[#FFD700]" />
                        <span className="font-semibold text-foreground">Mensalidades em Dia</span>
                      </div>
                      <span className="text-3xl font-bold text-foreground">94%</span>
                    </div>
                    <div className="text-sm text-muted-foreground">5 pendentes</div>
                  </div>

                  <div className="bg-muted/50 p-6 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-[#E63946]" />
                        <span className="font-semibold text-foreground">Próximos Exames</span>
                      </div>
                      <span className="text-3xl font-bold text-foreground">15</span>
                    </div>
                    <div className="text-sm text-muted-foreground">Alunos prontos</div>
                  </div>

                  <div className="bg-muted/50 p-6 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-[#FFD700]" />
                        <span className="font-semibold text-foreground">Presença Média</span>
                      </div>
                      <span className="text-3xl font-bold text-foreground">87%</span>
                    </div>
                    <div className="text-sm text-muted-foreground">Últimos 30 dias</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-8 items-center">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Shield className="w-5 h-5 text-[#FFD700]" />
              <span className="text-sm">Dados protegidos (LGPD)</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <CheckCircle2 className="w-5 h-5 text-[#FFD700]" />
              <span className="text-sm">14 dias grátis</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="w-5 h-5 text-[#FFD700]" />
              <span className="text-sm">150+ dojos ativos</span>
            </div>
          </div>
        </div>
      </section>

      {/* Belts Coverage Section */}
      <section className="px-4 py-20 bg-card">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Banco de questões para todas as faixas
            </h2>
            <p className="text-lg text-muted-foreground">
              Crie exames personalizados do 11º ao 1º Kyū com questões baseadas no programa da CBJ
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4">
            {belts.map((belt, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="text-center"
              >
                <div className={`w-20 h-32 ${belt.color} rounded-sm shadow-lg mb-2`} />
                <p className="text-sm font-medium text-foreground">{belt.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof - Testimonials */}
      <section className="px-4 py-20 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              O que instrutores dizem sobre o Hajime
            </h2>
            <p className="text-lg text-muted-foreground">
              Resultados reais de quem já transformou a gestão do seu dojo
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="h-full border-2 hover:border-[#FFD700] transition-colors">
                  <CardContent className="p-6">
                    <p className="text-card-foreground mb-4 italic text-pretty">"{testimonial.quote}"</p>
                    <div className="border-t border-border pt-4 flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[#E63946] flex items-center justify-center text-white font-bold">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <p className="font-bold text-foreground">{testimonial.author}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.rank}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="px-4 py-20 bg-card">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Escolha o plano ideal para seu dojo</h2>
            <p className="text-lg text-muted-foreground">Pagamento único, acesso vitalício. Sem mensalidades.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card
                  className={`h-full border-2 transition-all ${
                    plan.highlighted
                      ? "border-[#E63946] shadow-xl scale-105 bg-card"
                      : "border-border hover:border-[#FFD700]"
                  }`}
                >
                  <CardContent className="p-8">
                    {plan.highlighted && (
                      <div className="bg-[#E63946] text-white text-sm font-bold px-3 py-1 rounded-full inline-block mb-4">
                        Mais Popular
                      </div>
                    )}
                    <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                    <p className="text-muted-foreground mb-4">{plan.description}</p>
                    <div className="mb-6">
                      <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                      <span className="text-muted-foreground ml-2">pagamento único</span>
                    </div>
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-2">
                          <Check className="w-5 h-5 text-[#FFD700] shrink-0 mt-0.5" />
                          <span className="text-card-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      className={`w-full ${
                        plan.highlighted
                          ? "bg-[#E63946] hover:bg-[#d62839] text-white"
                          : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                      }`}
                      size="lg"
                    >
                      Começar Teste Grátis
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 py-20 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Perguntas Frequentes</h2>
            <p className="text-lg text-muted-foreground">Tire suas dúvidas antes de começar</p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
              >
                <Card className="border-2 hover:border-[#FFD700] transition-colors">
                  <CardContent className="p-0">
                    <button
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      className="w-full p-6 text-left flex justify-between items-center gap-4"
                    >
                      <span className="font-bold text-foreground text-lg">{faq.question}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-muted-foreground transition-transform shrink-0 ${
                          openFaq === index ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openFaq === index && (
                      <div className="px-6 pb-6">
                        <p className="text-muted-foreground">{faq.answer}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Capture Form */}
      <section className="px-4 py-20 bg-card">
        <div className="container mx-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Comece seu teste grátis hoje
            </h2>
            <p className="text-lg text-muted-foreground mb-8 text-pretty">
              14 dias de acesso completo. Sem cartão de crédito. Cancele quando quiser.
            </p>

            <Card className="border-2 border-[#E63946]">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Input
                      type="text"
                      placeholder="Seu nome completo"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full"
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      placeholder="Seu melhor e-mail"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full"
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full bg-[#E63946] hover:bg-[#d62839] text-white">
                    Começar Teste Grátis
                  </Button>
                  <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                    <Shield className="w-4 h-4" />
                    Seus dados estão protegidos e seguros
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="px-4 py-20 bg-linear-to-r from-[#E63946] to-[#d62839]">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 text-balance">
              Pare de perder tempo com tarefas administrativas
            </h2>
            <p className="text-xl text-white/90 mb-8 text-pretty">
              Junte-se a mais de 150 instrutores que já otimizaram a gestão dos seus dojos
            </p>
            <Button size="lg" className="bg-white text-[#E63946] hover:bg-gray-100 px-8 py-6 text-lg font-bold">
              Começar Teste Grátis de 14 Dias
            </Button>
            <p className="text-sm text-white/80 mt-4">
              Sem cartão de crédito • Cancele quando quiser • Suporte completo
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A0A0A] dark:bg-black text-white px-4 py-12">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">Hajime</h3>
              <p className="text-gray-400 italic">Gestão completa para o seu dojo.</p>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Sobre
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Contato
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Termos de Uso
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
            <p>© 2025 Hajime. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
