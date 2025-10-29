"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { belts } from "@/lib/quiz-data"
import type { Belt } from "@/types/quiz"
import { getStudentById } from "@/lib/storage"

interface BeltSelectionProps {
  onSelectBelt: (belt: Belt) => void
  studentId?: string | null
}

export default function BeltSelection({ onSelectBelt, studentId }: BeltSelectionProps) {
  const student = studentId ? getStudentById(studentId) : null
  const availableBelts = student ? belts.filter((belt) => student.enabledBelts.includes(belt.id)) : belts

  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      {student && (
        <div className="mb-6 p-4 bg-primary/10 rounded-lg text-center">
          <p className="text-sm text-muted-foreground">
            Você pode estudar para <span className="font-semibold text-foreground">{availableBelts.length}</span>{" "}
            {availableBelts.length === 1 ? "faixa" : "faixas"}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {availableBelts.map((belt, index) => (
          <Card
            key={belt.id}
            className="p-6 hover:border-primary hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer group animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
            onClick={() => onSelectBelt(belt)}
          >
            <div className="flex items-center gap-4 mb-4">
              <div
                className="w-16 h-16 rounded-full shrink-0 border-4 border-white shadow-lg relative overflow-hidden group-hover:scale-110 transition-transform duration-300"
                style={{
                  background: belt.color.includes("gradient") ? belt.color : belt.color,
                  backgroundColor: !belt.color.includes("gradient") ? belt.color : undefined,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                  {belt.name}
                </h3>
                <p className="text-sm text-muted-foreground font-medium">{belt.kyu}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{belt.description}</p>
            <Button
              className="w-full bg-transparent group-hover:bg-primary group-hover:text-primary-foreground"
              variant="outline"
            >
              Iniciar Quiz
            </Button>
          </Card>
        ))}
      </div>

      {availableBelts.length === 0 && student && (
        <Card className="border-dashed">
          <div className="flex flex-col items-center justify-center py-12 px-4">
            <p className="text-muted-foreground text-center">
              Nenhuma faixa habilitada para estudo.
              <br />
              Peça ao professor para habilitar faixas para você.
            </p>
          </div>
        </Card>
      )}
    </div>
  )
}
