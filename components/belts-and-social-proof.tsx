"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import Link from "next/link"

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

export default function BeltsAndSocialProof() {
  return (
    <>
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
                    <Link href="/signup" className="w-full">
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
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}