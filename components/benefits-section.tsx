"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Calendar, 
  Award, 
  CreditCard, 
  BookOpen, 
  BarChart3, 
  Users, 
  Shield, 
  CheckCircle2 
} from "lucide-react"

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

export default function BenefitsSection() {
  return (
    <>
      {/* Problem Section */}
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

      {/* Benefits Section */}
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

          {/* Dashboard Preview */}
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

          {/* Trust Indicators */}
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
    </>
  )
}