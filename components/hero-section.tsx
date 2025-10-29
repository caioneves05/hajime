"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"
import Link from "next/link"

export default function HeroSection() {
  return (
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
            <Link href="/signup">
              <Button size="lg" className="bg-[#E63946] hover:bg-[#d62839] text-white px-8 py-6 text-lg">
                Testar Grátis por 14 Dias
              </Button>
            </Link>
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
  )
}