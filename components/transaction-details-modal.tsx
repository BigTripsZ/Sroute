"use client"

import { X, Download, Share2, AlertCircle, Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface TransactionDetailsModalProps {
  isOpen: boolean
  onClose: () => void
  transaction?: {
    title: string
    amount: string
    date: string
    time: string
    status: string
    type: string
  }
}

export function TransactionDetailsModal({ isOpen, onClose, transaction }: TransactionDetailsModalProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null)

  if (!isOpen || !transaction) return null

  const transactionId = `TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
  const referenceNumber = `REF-${Math.random().toString(36).substr(2, 12).toUpperCase()}`

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text)
    setCopiedField(field)
    setTimeout(() => setCopiedField(null), 2000)
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "completed":
        return "bg-cyan-500/20 text-cyan-500"
      case "pending":
        return "bg-yellow-500/20 text-yellow-500"
      case "failed":
        return "bg-red-500/20 text-red-500"
      default:
        return "bg-blue-500/20 text-blue-500"
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="absolute inset-0 bg-background dark:bg-card rounded-t-3xl animate-slide-up overflow-y-auto shadow-2xl border-b-2 border-border/50 flex flex-col">
        {/* Header */}
        <div className="sticky top-0 bg-background dark:bg-card/95 backdrop-blur-sm border-b border-border p-6 flex items-center justify-between rounded-t-3xl z-10">
          <h2 className="text-2xl font-bold text-foreground">Transaction Details</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="w-10 h-10 p-0 hover:bg-muted rounded-full transition-all hover-lift"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="flex-1 p-6 space-y-6 overflow-y-auto">
          {/* Amount Section */}
          <div className="text-center py-8 bg-card dark:bg-muted/30 rounded-2xl">
            <p className="text-6xl font-extrabold text-foreground mb-4">{transaction.amount}</p>
            <div
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full ${getStatusColor(transaction.status)}`}
            >
              <div className="w-2.5 h-2.5 rounded-full bg-current animate-pulse" />
              <span className="text-sm font-semibold">{transaction.status}</span>
            </div>
          </div>

          {/* Details Card */}
          <div className="bg-card dark:bg-muted/30 rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-foreground mb-4">Transaction Information</h3>

            <div className="flex justify-between items-center py-3 border-b border-border/50">
              <span className="text-sm text-muted-foreground">Transaction</span>
              <span className="font-semibold text-foreground text-right max-w-[60%]">{transaction.title}</span>
            </div>

            <div className="flex justify-between items-center py-3 border-b border-border/50">
              <span className="text-sm text-muted-foreground">Type</span>
              <span className="font-semibold text-foreground">{transaction.type}</span>
            </div>

            <div className="flex justify-between items-center py-3 border-b border-border/50">
              <span className="text-sm text-muted-foreground">Date</span>
              <span className="font-semibold text-foreground">{transaction.date}</span>
            </div>

            <div className="flex justify-between items-center py-3 border-b border-border/50">
              <span className="text-sm text-muted-foreground">Time</span>
              <span className="font-semibold text-foreground">{transaction.time}</span>
            </div>

            <div className="flex justify-between items-center py-3 border-b border-border/50">
              <span className="text-sm text-muted-foreground">Transaction ID</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm text-foreground">{transactionId}</span>
                <button
                  onClick={() => handleCopy(transactionId, "txn")}
                  className="p-1.5 hover:bg-muted rounded-md transition-colors"
                >
                  {copiedField === "txn" ? (
                    <Check className="w-4 h-4 text-cyan-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center py-3">
              <span className="text-sm text-muted-foreground">Reference Number</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm text-foreground">{referenceNumber}</span>
                <button
                  onClick={() => handleCopy(referenceNumber, "ref")}
                  className="p-1.5 hover:bg-muted rounded-md transition-colors"
                >
                  {copiedField === "ref" ? (
                    <Check className="w-4 h-4 text-cyan-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-4">
            <Button
              variant="outline"
              className="h-14 gap-2 bg-card dark:bg-muted/30 hover-lift transition-all-300 font-semibold"
            >
              <Download className="w-5 h-5" />
              Download
            </Button>
            <Button
              variant="outline"
              className="h-14 gap-2 bg-card dark:bg-muted/30 hover-lift transition-all-300 font-semibold"
            >
              <Share2 className="w-5 h-5" />
              Share
            </Button>
          </div>

          {/* Help Section */}
          <div className="bg-muted/50 dark:bg-muted/20 rounded-2xl p-5 flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-foreground mb-2">Need help with this transaction?</p>
              <p className="text-xs text-muted-foreground mb-3">
                Our support team is available 24/7 to assist you with any questions or concerns.
              </p>
              <button className="text-sm text-primary hover:underline font-medium">Contact Support →</button>
            </div>
          </div>

          {/* Additional Info */}
          <div className="text-center text-xs text-muted-foreground pb-4">
            <p>This transaction is secured and encrypted</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TransactionDetailsModal
