"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X } from "lucide-react"

interface ChangeCardPINModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ChangeCardPINModal({ isOpen, onClose }: ChangeCardPINModalProps) {
  const [currentPIN, setCurrentPIN] = useState("")
  const [newPIN, setNewPIN] = useState("")
  const [confirmPIN, setConfirmPIN] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async () => {
    if (!currentPIN || !newPIN || !confirmPIN) {
      alert("Please fill in all fields")
      return
    }

    if (newPIN !== confirmPIN) {
      alert("New PINs do not match")
      return
    }

    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      alert("PIN changed successfully")
      onClose()
    } catch (error) {
      alert("Failed to change PIN")
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-end">
      <div className="w-full bg-background rounded-t-3xl p-6 animate-slide-up">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-foreground">Change Card PIN</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-muted hover:bg-muted/80 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 mb-6">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Current PIN</label>
            <Input
              type="password"
              value={currentPIN}
              onChange={(e) => setCurrentPIN(e.target.value)}
              placeholder="Enter current PIN"
              className="neumorphic-inset"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">New PIN</label>
            <Input
              type="password"
              value={newPIN}
              onChange={(e) => setNewPIN(e.target.value)}
              placeholder="Enter new PIN"
              className="neumorphic-inset"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">Confirm PIN</label>
            <Input
              type="password"
              value={confirmPIN}
              onChange={(e) => setConfirmPIN(e.target.value)}
              placeholder="Confirm new PIN"
              className="neumorphic-inset"
            />
          </div>
        </div>

        <Button
          onClick={handleSubmit}
          disabled={isLoading}
          className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity"
        >
          {isLoading ? "Changing..." : "Change PIN"}
        </Button>
      </div>
    </div>
  )
}
