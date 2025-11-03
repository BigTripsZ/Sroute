"use client"

import { useState } from "react"
import { ArrowLeft, CreditCard, Building2, Smartphone, ChevronUp } from "lucide-react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FloatingNavigation } from "@/components/floating-navigation"
import { AppFooter } from "@/components/app-footer"
import { ErrorModal } from "@/components/error-modal"

export default function AddMoneyPage() {
  const router = useRouter()
  const [amount, setAmount] = useState("")
  const [selectedMethod, setSelectedMethod] = useState<"apple-pay" | "debit" | "bank" | null>(null)
  const [showMethodModal, setShowMethodModal] = useState(false)
  const [showError, setShowError] = useState(false)

  const handleAddMoney = () => {
    setShowError(true)
  }

  const paymentMethods = [
    {
      id: "apple-pay" as const,
      name: "Apple Pay",
      icon: Smartphone,
      description: "Instant transfer",
    },
    {
      id: "debit" as const,
      name: "Debit Card",
      icon: CreditCard,
      description: "•••• 9696",
    },
    {
      id: "bank" as const,
      name: "Bank Account",
      icon: Building2,
      description: "1-3 business days",
    },
  ]

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-background z-10 flex items-center p-4 border-b border-border/50">
        <button onClick={() => router.back()} className="mr-4">
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <h1 className="text-xl font-bold text-foreground">Add Money</h1>
      </div>

      <div className="px-4 max-w-md mx-auto mt-6 space-y-6">
        {/* Amount Input */}
        <Card className="bg-card dark:bg-card shadow-[0_4px_12px_rgba(0,217,255,0.1),0_4px_24px_rgba(16,185,129,0.05)] border-0">
          <CardContent className="p-6">
            <label className="text-sm text-muted-foreground mb-2 block">Amount to add</label>
            <div className="flex items-center gap-2">
              <span className="text-4xl font-bold text-foreground">$</span>
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="text-4xl font-bold border-0 p-0 h-auto focus-visible:ring-0"
              />
            </div>
          </CardContent>
        </Card>

        {/* Quick Amount Buttons */}
        <div className="grid grid-cols-4 gap-2">
          {[10, 25, 50, 100].map((value) => (
            <Button
              key={value}
              variant="outline"
              onClick={() => setAmount(value.toString())}
              className="h-12 bg-card dark:bg-card shadow-[0_2px_8px_rgba(0,217,255,0.1),0_2px_12px_rgba(16,185,129,0.05)] hover:shadow-[0_4px_12px_rgba(0,217,255,0.15),0_4px_16px_rgba(16,185,129,0.08)] transition-all"
            >
              ${value}
            </Button>
          ))}
        </div>

        {selectedMethod && (
          <Card className="bg-card dark:bg-card shadow-[0_4px_12px_rgba(0,217,255,0.1),0_4px_24px_rgba(16,185,129,0.05)] border-0">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Payment Method</p>
                  <p className="font-semibold text-foreground">
                    {paymentMethods.find((m) => m.id === selectedMethod)?.name}
                  </p>
                </div>
                <button
                  onClick={() => setShowMethodModal(true)}
                  className="text-primary hover:underline text-sm font-semibold"
                >
                  Change
                </button>
              </div>
            </CardContent>
          </Card>
        )}

        {!selectedMethod && (
          <button
            onClick={() => setShowMethodModal(true)}
            className="w-full h-14 rounded-lg bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 hover:shadow-[0_8px_20px_rgba(6,182,212,0.2),0_4px_12px_rgba(16,185,129,0.1)] transition-all"
          >
            <span>Select Payment Method</span>
            <ChevronUp className="w-5 h-5 animate-bounce" />
          </button>
        )}

        {/* Add Money Button */}
        <Button
          onClick={handleAddMoney}
          disabled={!amount || !selectedMethod}
          className="w-full h-14 text-lg font-semibold bg-primary hover:bg-primary/90 hover:shadow-[0_8px_20px_rgba(6,182,212,0.2),0_4px_12px_rgba(16,185,129,0.1)] transition-all"
        >
          Add ${amount || "0.00"}
        </Button>

        {/* Info */}
        <Card className="bg-primary/5 border-0">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground text-center">
              Funds will be available immediately with Apple Pay or debit card. Bank transfers may take 1-3 business
              days.
            </p>
          </CardContent>
        </Card>
      </div>

      {showMethodModal && (
        <div className="fixed inset-0 z-50 flex items-end">
          <div className="fixed inset-0 bg-black/50" onClick={() => setShowMethodModal(false)} />
          <div className="relative w-full bg-background dark:bg-card rounded-t-2xl shadow-lg animate-slide-up max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 bg-background dark:bg-card border-b border-border p-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-foreground">Select Payment Method</h2>
              <button onClick={() => setShowMethodModal(false)} className="text-muted-foreground hover:text-foreground">
                ✕
              </button>
            </div>

            <div className="p-4 space-y-3">
              {paymentMethods.map((method) => {
                const Icon = method.icon
                return (
                  <Card
                    key={method.id}
                    onClick={() => {
                      setSelectedMethod(method.id)
                      setShowMethodModal(false)
                    }}
                    className={`bg-card dark:bg-card shadow-[0_4px_12px_rgba(0,217,255,0.1),0_4px_24px_rgba(16,185,129,0.05)] border-2 cursor-pointer hover:shadow-[0_8px_20px_rgba(6,182,212,0.2),0_4px_12px_rgba(16,185,129,0.1)] transition-all ${
                      selectedMethod === method.id ? "border-primary" : "border-transparent"
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-foreground">{method.name}</p>
                          <p className="text-sm text-muted-foreground">{method.description}</p>
                        </div>
                        {selectedMethod === method.id && (
                          <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      )}

      <ErrorModal
        isOpen={showError}
        onClose={() => {
          setShowError(false)
          router.push("/wallet")
        }}
      />

      <AppFooter />
      <FloatingNavigation activeTab="wallet" />
    </div>
  )
}
