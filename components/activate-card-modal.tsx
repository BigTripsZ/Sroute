"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X } from "lucide-react"

interface ActivateCardModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ActivateCardModal({ isOpen, onClose }: ActivateCardModalProps) {
  const [cardNumber, setCardNumber] = useState("")
  const [cvv, setCVV] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleActivate = async () => {
    if (!cardNumber || !cvv) {
      alert("Please fill in all fields")
      return
    }

    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      alert("Card activated successfully!")
      onClose()
    } catch (error) {
      alert("Failed to activate card")
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-end">
      <div className="w-full bg-background rounded-t-3xl p-6 animate-slide-up">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-foreground">Activate Debit Card</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-muted-foreground mb-6">
          Enter your card details to activate your physical debit card purchased in store.
        </p>

        <div className="space-y-4 mb-6">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Card Number</label>
            <Input
              type="text"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value.replace(/\s/g, "").slice(0, 16))}
              placeholder="1234 5678 9012 3456"
              className="neumorphic-inset"
              maxLength={19}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">CVV</label>
            <Input
              type="password"
              value={cvv}
              onChange={(e) => setCVV(e.target.value.slice(0, 3))}
              placeholder="123"
              className="neumorphic-inset"
              maxLength={3}
            />
          </div>
        </div>

        <Button
          onClick={handleActivate}
          disabled={isLoading}
          className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity"
        >
          {isLoading ? "Activating..." : "Activate Card"}
        </Button>
      </div>
    </div>
  )
}
