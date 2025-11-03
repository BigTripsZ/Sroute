"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, TrendingUp } from "lucide-react"

interface CreditScoreModalProps {
  isOpen: boolean
  onClose: () => void
}

export function CreditScoreModal({ isOpen, onClose }: CreditScoreModalProps) {
  const [creditScore] = useState(590)
  const scorePercentage = (creditScore / 850) * 100

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
        <div className="absolute inset-0" onClick={onClose} />

        <div className="absolute bottom-0 left-0 right-0 bg-background rounded-t-3xl p-6 animate-slide-up max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-foreground">Credit Score</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="w-8 h-8 p-0 text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Score Display */}
          <Card className="bg-card border border-border rounded-2xl mb-6">
            <CardContent className="p-8">
              <div className="flex flex-col items-center justify-center">
                <div className="relative w-48 h-48 mb-6">
                  <svg className="w-48 h-48 -rotate-90" viewBox="0 0 200 200">
                    <defs>
                      <linearGradient id="scoreGradient" x1="0" x2="1">
                        <stop offset="0" stopColor="#f00" />
                        <stop offset="0.5" stopColor="#ff0" />
                        <stop offset="1" stopColor="#0f0" />
                      </linearGradient>
                    </defs>
                    <circle cx="100" cy="100" r="90" stroke="hsl(var(--border))" strokeWidth="8" fill="none" />
                    <circle
                      cx="100"
                      cy="100"
                      r="90"
                      stroke="url(#scoreGradient)"
                      strokeWidth="8"
                      strokeLinecap="round"
                      fill="none"
                      strokeDasharray={`${(scorePercentage / 100) * 565.5} 565.5`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl font-bold text-foreground">{creditScore}</span>
                    <span className="text-sm text-muted-foreground mt-1">out of 850</span>
                  </div>
                </div>
                <p className="text-center text-muted-foreground mb-4">Updated today</p>
              </div>
            </CardContent>
          </Card>

          {/* Score Breakdown */}
          <div className="space-y-3 mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Score Factors</h3>

            <Card className="bg-card border border-border rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Payment History</p>
                      <p className="text-sm text-muted-foreground">35% of score</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-primary">Excellent</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border border-border rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-chart-4/10 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-chart-4" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Credit Utilization</p>
                      <p className="text-sm text-muted-foreground">30% of score</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-chart-4">Good</span>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border border-border rounded-xl">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-yellow-500" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Credit Age</p>
                      <p className="text-sm text-muted-foreground">15% of score</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-yellow-500">Fair</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Action Button */}
          <Button
            onClick={onClose}
            className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity"
          >
            Close
          </Button>
        </div>
      </div>
    </>
  )
}
