"use client"

import type React from "react"

import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FloatingNavigation } from "@/components/floating-navigation"

export default function TransferDetailsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const transferType = searchParams.get("type") || "instant"
  const amount = searchParams.get("amount") || "0.00"

  const [formData, setFormData] = useState({
    recipientName: "",
    bank: "",
    routingNumber: "",
    accountNumber: "",
    accountType: "checking",
    note: "",
    srouteId: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSend = () => {
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-background z-10 flex items-center p-4 border-b border-border/50">
        <button onClick={() => router.back()} className="mr-4">
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <h1 className="text-xl font-bold text-foreground">Transfer Details</h1>
      </div>

      <div className="px-4 max-w-md mx-auto mt-6 space-y-6">
        {/* Amount Display */}
        <Card className="bg-card dark:bg-card shadow-[0_4px_12px_rgba(0,217,255,0.1),0_4px_24px_rgba(16,185,129,0.05)] border-0">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground mb-2">Transfer Amount</p>
            <p className="text-4xl font-bold text-foreground">${amount}</p>
          </CardContent>
        </Card>

        {/* Transfer Type Specific Fields */}
        {transferType === "instant" ? (
          <>
            {/* Instant Transfer - Sroute ID or Phone */}
            <Card className="bg-card dark:bg-card shadow-[0_4px_12px_rgba(0,217,255,0.1),0_4px_24px_rgba(16,185,129,0.05)] border-0">
              <CardContent className="p-6 space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Sroute ID or Phone Number</label>
                  <Input
                    type="text"
                    name="srouteId"
                    value={formData.srouteId}
                    onChange={handleInputChange}
                    placeholder="Enter Sroute ID or phone number"
                    className="border-border"
                  />
                </div>
              </CardContent>
            </Card>
          </>
        ) : (
          <>
            {/* Bank/International Transfer Details */}
            <Card className="bg-card dark:bg-card shadow-[0_4px_12px_rgba(0,217,255,0.1),0_4px_24px_rgba(16,185,129,0.05)] border-0">
              <CardContent className="p-6 space-y-4">
                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Recipient Name</label>
                  <Input
                    type="text"
                    name="recipientName"
                    value={formData.recipientName}
                    onChange={handleInputChange}
                    placeholder="John Smith"
                    className="border-border"
                  />
                </div>

                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Bank Name</label>
                  <Input
                    type="text"
                    name="bank"
                    value={formData.bank}
                    onChange={handleInputChange}
                    placeholder="Chase Bank"
                    className="border-border"
                  />
                </div>

                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Routing Number</label>
                  <Input
                    type="text"
                    name="routingNumber"
                    value={formData.routingNumber}
                    onChange={handleInputChange}
                    placeholder="021000021"
                    className="border-border"
                  />
                </div>

                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Account Number</label>
                  <Input
                    type="text"
                    name="accountNumber"
                    value={formData.accountNumber}
                    onChange={handleInputChange}
                    placeholder="123456789"
                    className="border-border"
                  />
                </div>

                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Account Type</label>
                  <select
                    name="accountType"
                    value={formData.accountType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 rounded-lg bg-background border border-border text-foreground"
                  >
                    <option value="checking">Checking</option>
                    <option value="savings">Savings</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm text-muted-foreground mb-2 block">Note (Optional)</label>
                  <Input
                    type="text"
                    name="note"
                    value={formData.note}
                    onChange={handleInputChange}
                    placeholder="Rent payment"
                    className="border-border"
                  />
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {/* Send Button */}
        <Button
          onClick={handleSend}
          disabled={
            transferType === "instant"
              ? !formData.srouteId
              : !formData.recipientName || !formData.bank || !formData.routingNumber || !formData.accountNumber
          }
          className="w-full h-14 text-lg font-semibold bg-primary hover:bg-primary/90 hover:shadow-[0_8px_20px_rgba(6,182,212,0.2),0_4px_12px_rgba(16,185,129,0.1)] transition-all"
        >
          Send ${amount}
        </Button>
      </div>

      <FloatingNavigation activeTab="wallet" />
    </div>
  )
}
