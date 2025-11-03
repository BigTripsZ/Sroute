"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { X, Send, User, CreditCard, ArrowUpRight } from "lucide-react"
import { useRouter } from "next/navigation"

interface TransferModalProps {
  isOpen: boolean
  onClose: () => void
}

export function TransferModal({ isOpen, onClose }: TransferModalProps) {
  const router = useRouter()
  const [transferData, setTransferData] = useState({
    recipient: "",
    amount: "",
    note: "",
  })
  const [isLoading, setIsLoading] = useState(false)

  if (!isOpen) return null

  const handleTransferFlow = () => {
    onClose()
    router.push("/transfers/recipient")
  }

  const handleQuickTransfer = (type: "contact" | "account") => {
    onClose()
    if (type === "contact") {
      router.push("/transfers/recipient")
    } else {
      router.push("/transfers/enter-amount")
    }
  }

  const recentContacts = [
    { name: "Sarah Johnson", email: "sarah@example.com", avatar: "SJ" },
    { name: "Mike Chen", email: "mike@example.com", avatar: "MC" },
    { name: "Emma Wilson", email: "emma@example.com", avatar: "EW" },
  ]

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="absolute bottom-0 left-0 right-0 bg-background rounded-t-3xl p-6 animate-slide-up max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-foreground">Send Money</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="w-8 h-8 p-0 text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card
            onClick={() => handleQuickTransfer("contact")}
            className="neumorphic hover-lift transition-all-300 cursor-pointer"
          >
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-2">
                <User className="w-6 h-6 text-primary-foreground" />
              </div>
              <p className="text-sm font-medium">To Contact</p>
            </CardContent>
          </Card>
          <Card
            onClick={() => handleQuickTransfer("account")}
            className="neumorphic hover-lift transition-all-300 cursor-pointer"
          >
            <CardContent className="p-4 text-center">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-2">
                <CreditCard className="w-6 h-6 text-accent-foreground" />
              </div>
              <p className="text-sm font-medium">To Account</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Contacts */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-3">Recent</h3>
          <div className="space-y-2">
            {recentContacts.map((contact, index) => (
              <Card
                key={index}
                onClick={() => handleTransferFlow()}
                className="neumorphic hover-lift transition-all-300 cursor-pointer active-press"
              >
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-sm font-semibold text-primary-foreground">{contact.avatar}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{contact.name}</p>
                      <p className="text-sm text-muted-foreground">{contact.email}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Transfer Form */}
        <div className="space-y-4">
          <div>
            <Label htmlFor="recipient" className="text-sm font-medium">
              Recipient
            </Label>
            <Input
              id="recipient"
              placeholder="Enter email or phone"
              value={transferData.recipient}
              onChange={(e) => setTransferData((prev) => ({ ...prev, recipient: e.target.value }))}
              className="mt-1 neumorphic-inset"
            />
          </div>

          <div>
            <Label htmlFor="amount" className="text-sm font-medium">
              Amount
            </Label>
            <Input
              id="amount"
              type="number"
              placeholder="0.00"
              value={transferData.amount}
              onChange={(e) => setTransferData((prev) => ({ ...prev, amount: e.target.value }))}
              className="mt-1 text-2xl font-bold neumorphic-inset"
            />
          </div>

          <div>
            <Label htmlFor="note" className="text-sm font-medium">
              Note (Optional)
            </Label>
            <Input
              id="note"
              placeholder="What's this for?"
              value={transferData.note}
              onChange={(e) => setTransferData((prev) => ({ ...prev, note: e.target.value }))}
              className="mt-1 neumorphic-inset"
            />
          </div>

          <Button
            onClick={handleTransferFlow}
            disabled={!transferData.recipient || !transferData.amount || isLoading}
            className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold transition-all duration-300 hover:scale-105 active:scale-95"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"></div>
                Sending...
              </div>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Send Money
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
