"use client"

import { ArrowLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"

export default function LoanDetailsPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#030303] to-[#070707] pb-32">
      <div className="max-w-[420px] mx-auto px-4 pt-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-2xl font-bold text-white">Quick Loan</h1>
        </div>

        {/* Hero Section */}
        <Card className="bg-gradient-to-b from-[rgba(255,255,255,0.01)] to-[rgba(255,255,255,0.015)] border-0 rounded-[18px] shadow-[14px_14px_44px_rgba(0,0,0,0.95),-8px_-8px_22px_rgba(255,255,255,0.03)] mb-6 overflow-hidden">
          <CardContent className="p-6">
            <div className="text-center mb-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">Borrow Up to $5,000</h2>
              <p className="text-sm text-[#9ca3af]">Fast, flexible, and transparent lending</p>
            </div>
          </CardContent>
        </Card>

        {/* How It Works */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-white mb-4">How It Works</h3>
          <div className="space-y-3">
            {[
              {
                step: 1,
                title: "Select Amount",
                description: "Choose how much you want to borrow between $100 and $5,000",
              },
              {
                step: 2,
                title: "Choose Tenure",
                description: "Pick your repayment period from 1 to 5 months",
              },
              {
                step: 3,
                title: "Submit Documents",
                description: "Upload ID, proof of income, and address verification",
              },
              {
                step: 4,
                title: "Get Approved",
                description: "Receive approval within 24 hours and funds in your account",
              },
            ].map((item) => (
              <Card
                key={item.step}
                className="bg-gradient-to-b from-[rgba(255,255,255,0.01)] to-[rgba(255,255,255,0.015)] border-0 rounded-[14px] shadow-[12px_12px_36px_rgba(0,0,0,0.9),-6px_-6px_18px_rgba(255,255,255,0.03)]"
              >
                <CardContent className="p-4 flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-sm font-bold text-primary">{item.step}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                    <p className="text-sm text-[#9ca3af]">{item.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Requirements */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-white mb-4">Requirements to Apply</h3>
          <Card className="bg-gradient-to-b from-[rgba(255,255,255,0.01)] to-[rgba(255,255,255,0.015)] border-0 rounded-[14px] shadow-[12px_12px_36px_rgba(0,0,0,0.9),-6px_-6px_18px_rgba(255,255,255,0.03)]">
            <CardContent className="p-4">
              <ul className="space-y-3">
                {[
                  "Must be 18 years or older",
                  "Valid government-issued ID",
                  "Proof of income (payslip or bank statement)",
                  "Address verification (utility bill or official letter)",
                  "Active Sroute account with verified email",
                  "Minimum credit score of 500",
                ].map((req, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-[#d1d5db]">
                    <span className="text-primary font-bold">✓</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Interest & Fees */}
        <div className="mb-6">
          <h3 className="text-lg font-bold text-white mb-4">Interest & Fees</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Interest Rate", value: "8-12% APR" },
              { label: "Processing Fee", value: "2-3%" },
              { label: "Late Payment Fee", value: "$25" },
              { label: "Early Repayment", value: "No penalty" },
            ].map((item, idx) => (
              <Card
                key={idx}
                className="bg-gradient-to-b from-[rgba(255,255,255,0.01)] to-[rgba(255,255,255,0.015)] border-0 rounded-[14px] shadow-[12px_12px_36px_rgba(0,0,0,0.9),-6px_-6px_18px_rgba(255,255,255,0.03)]"
              >
                <CardContent className="p-4 text-center">
                  <p className="text-xs text-[#9ca3af] mb-2">{item.label}</p>
                  <p className="text-lg font-bold text-white">{item.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Example */}
        <div className="mb-8">
          <h3 className="text-lg font-bold text-white mb-4">Example Calculation</h3>
          <Card className="bg-gradient-to-b from-[rgba(255,255,255,0.01)] to-[rgba(255,255,255,0.015)] border-0 rounded-[14px] shadow-[12px_12px_36px_rgba(0,0,0,0.9),-6px_-6px_18px_rgba(255,255,255,0.03)]">
            <CardContent className="p-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-[#9ca3af]">Loan Amount:</span>
                <span className="font-semibold text-white">$2,500.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#9ca3af]">Tenure:</span>
                <span className="font-semibold text-white">3 months</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#9ca3af]">Interest (10% APR):</span>
                <span className="font-semibold text-white">$62.50</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#9ca3af]">Processing Fee (2%):</span>
                <span className="font-semibold text-white">$50.00</span>
              </div>
              <div className="border-t border-[rgba(255,255,255,0.1)] pt-3 flex justify-between">
                <span className="text-[#9ca3af] font-semibold">Total to Repay:</span>
                <span className="font-bold text-primary text-lg">$2,612.50</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#9ca3af]">Monthly Payment:</span>
                <span className="font-semibold text-white">$870.83</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA Button */}
        <button
          onClick={() => router.push("/dashboard")}
          className="w-full h-14 rounded-lg bg-gradient-to-r from-primary to-primary/80 text-white font-semibold text-lg hover:shadow-[0_8px_20px_rgba(6,182,212,0.3)] transition-all mb-4"
        >
          Apply for Loan
        </button>
      </div>
    </div>
  )
}
