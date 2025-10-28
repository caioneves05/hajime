import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Noto_Sans_JP } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const _notoSansJP = Noto_Sans_JP({ subsets: ["latin"], weight: ["400", "700"] })

export const metadata: Metadata = {
  title: "DojoQuiz — Treine sua mente, evolua sua faixa",
  description:
    "Plataforma interativa de estudos e testes para avaliações de faixas de judô (Kyū). Domine técnicas, fundamentos e história do judô de forma prática.",
  generator: "v0.app",
  keywords: ["judô", "judo", "kyū", "faixa", "exame", "CBJ", "quiz", "estudo", "treino"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
