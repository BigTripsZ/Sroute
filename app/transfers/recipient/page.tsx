"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"

export default function RecipientPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const transferType = searchParams.get("type") || "instant"
  const amount = searchParams.get("amount") || "0"

  const [formData, setFormData] = useState({
    recipientName: "",
    bank: "",
    routingNumber: "",
    accountNumber: "",
    accountType: "checking",
    note: "",
    srouteId: "",
    phone: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSend = () => {
    // Validate required fields
    if (transferType === "instant") {
      if (!formData.srouteId && !formData.phone) {
        alert("Please enter Sroute ID or phone number")
        return
      }
    } else {
      if (!formData.recipientName || !formData.bank || !formData.routingNumber || !formData.accountNumber) {
        alert("Please fill in all required fields")
        return
      }
    }
    // Process transfer
    alert(`Transfer of $${amount} initiated successfully!`)
    router.push("/dashboard")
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
          <h1 className="text-2xl font-bold text-foreground">
            {transferType === "instant" ? "Sroute ID / Phone" : "Recipient Details"}
          </h1>
        </div>

        {/* Amount Summary */}
        <Card className="bg-background dark:bg-card border border-border rounded-[14px] mb-6 shadow-[0_2px_12px_rgba(0,217,255,0.1),0_4px_24px_rgba(16,185,129,0.05)]">
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground mb-1">Transfer Amount</p>
            <p className="text-3xl font-bold text-foreground">${amount}</p>
          </CardContent>
        </Card>

        {/* Form Fields */}
        <div className="space-y-4 mb-8">
          {transferType === "instant" ? (
            <>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Sroute ID</label>
                <Input
                  type="text"
                  name="srouteId"
                  placeholder="Enter Sroute ID"
                  value={formData.srouteId}
                  onChange={handleInputChange}
                  className="h-12 rounded-lg bg-card border-border"
                />
              </div>
              <div className="text-center text-sm text-muted-foreground">or</div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Phone Number</label>
                <Input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="h-12 rounded-lg bg-card border-border"
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Recipient Name *</label>
                <Input
                  type="text"
                  name="recipientName"
                  placeholder="John Smith"
                  value={formData.recipientName}
                  onChange={handleInputChange}
                  className="h-12 rounded-lg bg-card border-border"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Bank Name *</label>
                <Input
                  type="text"
                  name="bank"
                  placeholder="Chase Bank"
                  value={formData.bank}
                  onChange={handleInputChange}
                  className="h-12 rounded-lg bg-card border-border"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Routing Number *</label>
                <Input
                  type="text"
                  name="routingNumber"
                  placeholder="021000021"
                  value={formData.routingNumber}
                  onChange={handleInputChange}
                  className="h-12 rounded-lg bg-card border-border"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Account Number *</label>
                <Input
                  type="text"
                  name="accountNumber"
                  placeholder="123456789"
                  value={formData.accountNumber}
                  onChange={handleInputChange}
                  className="h-12 rounded-lg bg-card border-border"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Account Type</label>
                <select
                  name="accountType"
                  value={formData.accountType}
                  onChange={handleInputChange}
                  className="w-full h-12 px-4 rounded-lg bg-card border border-border text-foreground font-semibold hover:bg-muted transition-colors"
                >
                  <option value="checking">Checking</option>
                  <option value="savings">Savings</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Note (Optional)</label>
                <textarea
                  name="note"
                  placeholder="Rent payment"
                  value={formData.note}
                  onChange={handleInputChange}
                  className="w-full h-24 px-4 py-3 rounded-lg bg-card border border-border text-foreground font-semibold hover:bg-muted transition-colors resize-none"
                />
              </div>
            </>
          )}
        </div>

        {/* Send Button */}
        <Button
          onClick={handleSend}
          className="w-full h-14 rounded-lg bg-primary text-primary-foreground font-semibold text-lg hover:shadow-[0_8px_20px_rgba(6,182,212,0.3)] transition-all"
        >
          Send ${amount}
        </Button>
      </div>
    </div>
  )
}
