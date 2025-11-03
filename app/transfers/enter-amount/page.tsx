"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Edit2 } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { formatAmount, getNumericValue } from "@/lib/format-amount"

export default function EnterAmountPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const transferType = searchParams.get("type") || "instant"

  const [amount, setAmount] = useState("")
  const [currency, setCurrency] = useState("USD")

  const handleNumberClick = (num: string) => {
    if (num === "backspace") {
      const newAmount = amount.slice(0, -1)
      setAmount(newAmount)
    } else if (num === ".") {
      if (!amount.includes(".")) {
        setAmount(amount + num)
      }
    } else {
      const newAmount = amount === "0" ? num : amount + num
      const numericValue = getNumericValue(newAmount)
      if (numericValue <= 999999.99) {
        setAmount(formatAmount(newAmount))
      }
    }
  }

  const handleContinue = () => {
    const numericAmount = getNumericValue(amount)
    if (amount && numericAmount > 0) {
      router.push(`/transfers/recipient?type=${transferType}&amount=${numericAmount}`)
    }
  }

  const getAccountDisplay = () => {
    if (transferType === "instant") {
      return null
    }
    return (
      <Card className="bg-background dark:bg-card border border-border rounded-[14px] mb-6 shadow-[0_2px_12px_rgba(0,217,255,0.1),0_4px_24px_rgba(16,185,129,0.05)]">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-destructive/20 flex items-center justify-center">
                <span className="text-xl font-bold text-destructive">🏦</span>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  {transferType === "bank" ? "Bank Transfer" : "International Transfer"}
                </p>
                <p className="text-sm font-semibold text-foreground">•••• •••• •••• 5678</p>
              </div>
            </div>
            <button className="p-2 hover:bg-muted rounded-lg transition-colors">
              <Edit2 className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      <div className="px-4 pt-6 pb-6 max-w-[430px] mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-2xl font-bold text-foreground">Enter Amount</h1>
        </div>

        {/* Account Display */}
        {getAccountDisplay()}

        {/* Amount Display */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-5xl font-bold text-foreground">${amount || "0"}</span>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="px-3 py-2 rounded-lg bg-card border border-border text-foreground font-semibold hover:bg-muted transition-colors"
            >
              <option>USD</option>
              <option>EUR</option>
              <option>GBP</option>
            </select>
          </div>
        </div>

        {/* Numeric Keypad */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              onClick={() => handleNumberClick(num.toString())}
              className="h-16 rounded-lg bg-card border border-border text-lg font-semibold text-foreground hover:bg-muted transition-colors active:scale-95"
            >
              {num}
            </button>
          ))}
          <button
            onClick={() => handleNumberClick(".")}
            className="h-16 rounded-lg bg-card border border-border text-lg font-semibold text-foreground hover:bg-muted transition-colors active:scale-95"
          >
            .
          </button>
          <button
            onClick={() => handleNumberClick("0")}
            className="h-16 rounded-lg bg-card border border-border text-lg font-semibold text-foreground hover:bg-muted transition-colors active:scale-95"
          >
            0
          </button>
          <button
            onClick={() => handleNumberClick("backspace")}
            className="h-16 rounded-lg bg-card border border-border text-lg font-semibold text-foreground hover:bg-muted transition-colors active:scale-95"
          >
            ←
          </button>
        </div>

        {/* Continue Button */}
        <Button
          onClick={handleContinue}
          disabled={!amount || getNumericValue(amount) <= 0}
          className="w-full h-14 rounded-lg bg-primary text-primary-foreground font-semibold text-lg hover:shadow-[0_8px_20px_rgba(6,182,212,0.3)] transition-all disabled:opacity-50"
        >
          Continue
        </Button>
      </div>
    </div>
  )
}
