"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface ReplaceCardModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ReplaceCardModal({ isOpen, onClose }: ReplaceCardModalProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleReplace = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      alert("Card replacement request submitted. You will receive your new card in 5-7 business days.")
      onClose()
    } catch (error) {
      alert("Failed to replace card")
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-end">
      <div className="w-full bg-background rounded-t-3xl p-6 animate-slide-up">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-foreground">Replace Card</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-muted/50 rounded-xl p-4 mb-6">
          <p className="text-sm text-foreground mb-3">
            <strong>Replacement Details:</strong>
          </p>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>• Your new card will arrive in 5-7 business days</li>
            <li>• Your current card will be deactivated</li>
            <li>• Your card number will change</li>
            <li>• All linked services will be updated automatically</li>
          </ul>
        </div>

        <div className="flex gap-3">
          <Button onClick={onClose} variant="outline" className="flex-1 py-3 rounded-xl bg-transparent">
            Cancel
          </Button>
          <Button
            onClick={handleReplace}
            disabled={isLoading}
            className="flex-1 bg-primary text-primary-foreground font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity"
          >
            {isLoading ? "Processing..." : "Replace Card"}
          </Button>
        </div>
      </div>
    </div>
  )
}
