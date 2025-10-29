"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Shield } from "lucide-react"
import Link from "next/link"

export default function ContactForm() {
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Form submitted:", { name, email })
    alert("Obrigado! Entraremos em contato em breve.")
    setName("")
    setEmail("")
  }

  return (
    <>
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
                  <Link href="/signup" className="w-full">
                    <Button type="button" size="lg" className="w-full bg-[#E63946] hover:bg-[#d62839] text-white">
                      Começar Teste Grátis
                    </Button>
                  </Link>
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
            <Link href="/signup">
              <Button size="lg" className="bg-white text-[#E63946] hover:bg-gray-100 px-8 py-6 text-lg font-bold">
                Começar Teste Grátis de 14 Dias
              </Button>
            </Link>
            <p className="text-sm text-white/80 mt-4">
              Sem cartão de crédito • Cancele quando quiser • Suporte completo
            </p>
          </motion.div>
        </div>
      </section>
    </>
  )
}