"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Moon, Sun } from "lucide-react"
import Link from "next/link"
import NoSSR from "./no-ssr"

interface HeaderProps {
  userType?: "student" | "teacher"
  onLogout?: () => void
}

export default function Header({ userType: propUserType, onLogout: propOnLogout }: HeaderProps = {}) {
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userType, setUserType] = useState<"student" | "teacher">("teacher")

  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem("theme")
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    const authStatus = localStorage.getItem("isAuthenticated")
    const savedUserType = localStorage.getItem("userType") as "student" | "teacher"

    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      setIsDark(true)
      document.documentElement.classList.add("dark")
    }

    setIsAuthenticated(authStatus === 'true')
    
    // Use prop userType if provided, otherwise use saved userType
    if (propUserType) {
      setUserType(propUserType)
    } else if (savedUserType) {
      setUserType(savedUserType)
    }
  }, [propUserType])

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

  const handleLogout = () => {
    if (propOnLogout) {
      propOnLogout()
    } else {
      localStorage.removeItem("isAuthenticated")
      localStorage.removeItem("userEmail")
      localStorage.removeItem("userType")
      setIsAuthenticated(false)
      setUserType("teacher")
      window.location.href = "/"
    }
  }

  const StaticHeader = () => (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto max-w-6xl px-4 py-4 flex justify-between items-center">
        <Link href="/">
          <h1 className="text-2xl font-bold text-foreground hover:opacity-80 transition-opacity">
            <span className="text-[#E63946]">Hajime</span>
          </h1>
        </Link>
        
        <div className="flex items-center gap-4">
          {/* Dashboard Link - Only show if authenticated */}
          {isAuthenticated && (
            <Link href={userType === "teacher" ? "/dashboard" : "/student-dashboard"}>
              <Button
                variant="ghost"
                size="sm"
                className="text-foreground hover:text-[#E63946] transition-colors"
              >
                {userType === "teacher" ? "Dashboard" : "Minha Área"}
              </Button>
            </Link>
          )}
          
          {/* Authentication Buttons */}
          {isAuthenticated ? (
            <Button
              variant="outline"
              onClick={handleLogout}
              className="bg-transparent border-2 border-[#E63946]/20 hover:border-[#E63946] text-foreground hover:text-white transition-all duration-300"
              size="sm"
            >
              Sair
            </Button>
          ) : (
            <Link href="/login">
              <Button
                variant="outline"
                className="bg-transparent border-2 border-[#E63946]/20 hover:border-[#E63946] text-foreground hover:text-white transition-all duration-300"
                size="sm"
              >
                🥋 Entrar
              </Button>
            </Link>
          )}

          {/* Static Dark Mode Button */}
          <Button
            variant="outline"
            size="icon"
            className="rounded-full bg-transparent border-border hover:border-[#FFD700] transition-all duration-300"
            aria-label="Toggle dark mode"
          >
            <Moon className="h-5 w-5 text-foreground" />
          </Button>
        </div>
      </div>
    </header>
  )

  const InteractiveHeader = () => (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto max-w-6xl px-4 py-4 flex justify-between items-center">
        <Link href="/">
          <motion.h1 
            className="text-2xl font-bold text-foreground"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <span className="text-[#E63946]">Hajime</span>
          </motion.h1>
        </Link>
        
        <div className="flex items-center gap-4">
          {/* Dashboard Link - Only show if authenticated */}
          {isAuthenticated && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <Link href={userType === "teacher" ? "/dashboard" : "/student-dashboard"}>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-foreground hover:text-[#E63946] transition-colors font-medium"
                >
                  {userType === "teacher" ? "Dashboard" : "Minha Área"}
                </Button>
              </Link>
            </motion.div>
          )}
          
          {/* Authentication Buttons */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            {isAuthenticated ? (
              <Button
                variant="outline"
                onClick={handleLogout}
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
                
                {/* Conteúdo do botão */}
                <span className="relative z-10 flex items-center gap-2 font-medium">
                  Sair
                </span>
              </Button>
            ) : (
              <Link href="/login">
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
            </Link>
            )}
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
  )

  return (
    <NoSSR fallback={<StaticHeader />}>
      <InteractiveHeader />
    </NoSSR>
  )
}