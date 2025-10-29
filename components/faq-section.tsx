"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronDown } from "lucide-react"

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

export default function FAQSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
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
  )
}