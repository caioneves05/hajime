"use client"

import { ReactNode } from "react"
import Header from "@/components/header"

interface DashboardLayoutProps {
  children: ReactNode
  title?: string
  description?: string
}

export default function DashboardLayout({ 
  children, 
  title = "Dashboard", 
  description = "Visão geral do seu dojo" 
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 pb-12">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              {title}
            </h1>
            <p className="text-muted-foreground">
              {description}
            </p>
          </div>
          
          {children}
        </div>
      </main>
    </div>
  )
}