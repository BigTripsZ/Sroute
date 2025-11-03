"use client"

import type React from "react"
import { useEffect, useState } from "react"

interface BudgetItemProps {
  title: string
  percentage: number
  amountLeft: string
  color: string
  icon: React.ReactNode
}

export function BudgetItem({ title, percentage, amountLeft, color, icon }: BudgetItemProps) {
  const [animatedPercentage, setAnimatedPercentage] = useState(0)
  const circumference = 2 * Math.PI * 20

  useEffect(() => {
    const timer = setTimeout(
      () => {
        setAnimatedPercentage(percentage)
      },
      Math.random() * 300 + 100,
    )

    return () => clearTimeout(timer)
  }, [percentage])

  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (animatedPercentage / 100) * circumference

  return (
    <div className="bg-card rounded-2xl p-4 flex flex-col items-center text-center neumorphic hover-lift transition-all-300 active-press cursor-pointer border-0">
      <div className="relative w-16 h-16 mb-3">
        {/* Background circle */}
        <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 44 44">
          <circle
            cx="22"
            cy="22"
            r="20"
            stroke="currentColor"
            strokeWidth="4"
            fill="none"
            className="text-muted-foreground/20"
          />
          <circle
            cx="22"
            cy="22"
            r="20"
            stroke={color}
            strokeWidth="4"
            fill="none"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
            style={{
              filter: `drop-shadow(0 0 4px ${color}40)`,
            }}
          />
        </svg>

        {/* Icon in center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-transform duration-300 hover:scale-110"
            style={{ backgroundColor: color }}
          >
            {icon}
          </div>
        </div>
      </div>

      <h3 className="font-semibold text-foreground mb-1 transition-colors duration-200">{title}</h3>
      <p className="text-2xl font-bold text-foreground mb-1 transition-all duration-300">{animatedPercentage}%</p>
      <p className="text-sm text-muted-foreground transition-colors duration-200">{amountLeft}</p>
    </div>
  )
}
