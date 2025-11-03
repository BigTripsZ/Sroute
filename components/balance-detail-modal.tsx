"use client"

import type React from "react"
import { useState } from "react"
import { ChevronRight, ChevronDown } from "lucide-react"
import { AllActivityModal } from "./all-activity-modal"
import { useCurrency } from "./currency-context"

interface BalanceDetailModalProps {
  isOpen: boolean
  onClose: () => void
}

export function BalanceDetailModal({ isOpen, onClose }: BalanceDetailModalProps) {
  const [activeTab, setActiveTab] = useState<"debit" | "savings">("debit")
  const [showAllActivity, setShowAllActivity] = useState(false)
  const [dragY, setDragY] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const { symbol } = useCurrency()

  const handleDragStart = (e: React.TouchEvent | React.MouseEvent) => {
    setIsDragging(true)
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY
    setDragY(clientY)
  }

  const handleDragMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isDragging) return
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY
    const diff = clientY - dragY
    if (diff > 0) {
      const modal = document.getElementById("balance-detail-modal")
      if (modal) {
        modal.style.transform = `translateY(${diff}px)`
      }
    }
  }

  const handleDragEnd = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isDragging) return
    setIsDragging(false)
    const clientY = "changedTouches" in e ? e.changedTouches[0].clientY : e.clientY
    const diff = clientY - dragY
    const modal = document.getElementById("balance-detail-modal")
    if (modal) {
      if (diff > 150) {
        onClose()
      } else {
        modal.style.transform = "translateY(0)"
      }
    }
  }

  if (!isOpen) return null

  return (
    <>
      <div
        id="balance-detail-modal"
        className="fixed inset-0 z-50 bg-background animate-slide-up transition-transform"
        onTouchStart={handleDragStart}
        onTouchMove={handleDragMove}
        onTouchEnd={handleDragEnd}
        onMouseDown={handleDragStart}
        onMouseMove={handleDragMove}
        onMouseUp={handleDragEnd}
      >
        <div className="h-full overflow-y-auto pb-24">
          <div className="sticky top-0 bg-background z-10 pt-2 pb-4 drag-handle">
            <div className="w-12 h-1 bg-muted-foreground/30 rounded-full mx-auto mb-4" />
            <div className="flex items-center justify-between px-4">
              <button onClick={onClose} className="text-primary font-medium">
                ← Home
              </button>
              <h1 className="text-lg font-bold text-foreground absolute left-1/2 transform -translate-x-1/2">
                Cash<span className="text-primary">+</span>
              </h1>
              <div className="w-16" />
            </div>
          </div>

          <div className="px-4 max-w-md mx-auto space-y-4 mt-6">
            <div className="flex gap-2 bg-[#1a1a1a] rounded-2xl p-1">
              <button
                onClick={() => setActiveTab("debit")}
                className={`flex-1 py-3 rounded-xl font-semibold transition-colors ${
                  activeTab === "debit" ? "bg-[#2a2a2a] text-foreground" : "text-muted-foreground"
                }`}
              >
                Debit
              </button>
              <button
                onClick={() => setActiveTab("savings")}
                className={`flex-1 py-3 rounded-xl font-semibold transition-colors ${
                  activeTab === "savings" ? "bg-[#2a2a2a] text-foreground" : "text-muted-foreground"
                }`}
              >
                Savings
              </button>
            </div>

            <div className="bg-[#1a1a1a] rounded-2xl p-6">
              <p className="text-sm text-muted-foreground mb-2">Balance</p>
              <p className="text-5xl font-extrabold text-foreground mb-6">
                {symbol}
                {activeTab === "debit" ? "90.00" : "0.00"}
              </p>
              <button className="w-full mb-4 py-3 rounded-xl bg-[#2a2a2a] text-foreground font-semibold border border-[#3a3a3a] hover:bg-[#333] transition-colors flex items-center justify-center gap-2">
                <ChevronDown className="w-5 h-5" />
                <span>View Details</span>
              </button>
              <div className="grid grid-cols-2 gap-3">
                <button className="h-12 px-4 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
                  Add money
                </button>
                <button className="h-12 px-4 rounded-xl bg-[#2a2a2a] text-foreground font-semibold border border-[#3a3a3a] hover:bg-[#333] transition-colors">
                  Move money
                </button>
              </div>
            </div>

            <div className="relative w-full bg-gradient-to-br from-cyan-900 via-teal-800 to-cyan-900 rounded-2xl p-6 shadow-lg overflow-hidden gradient-hover-cyan-green">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-600 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-teal-700 rounded-full blur-3xl" />
              </div>

              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-cyan-100 mb-1">
                    Up to 15% cash back on
                    <br />
                    everyday shopping and gas
                  </h3>
                  <button className="text-sm text-cyan-300 hover:text-cyan-200 transition-colors mt-2 flex items-center gap-1">
                    Show details
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                    <img
                      src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Walmart_logo.svg/200px-Walmart_logo.svg.png"
                      alt="Walmart"
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                    <img
                      src="https://upload.wikimedia.org/wikipedia/en/thumb/e/e8/Shell_logo.svg/200px-Shell_logo.svg.png"
                      alt="Shell"
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-foreground">Activity</h2>
                <button
                  onClick={() => setShowAllActivity(true)}
                  className="text-sm font-semibold text-primary hover:underline"
                >
                  Show all
                </button>
              </div>

              <div className="space-y-3">
                <button className="w-full bg-[#1a1a1a] rounded-2xl p-4 flex items-center gap-4 hover:bg-[#222] transition-colors">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                      />
                    </svg>
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-base font-semibold text-foreground">Pay Autosave</p>
                    <p className="text-sm text-muted-foreground">From direct deposit</p>
                    <p className="text-xs text-muted-foreground">Just now</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-foreground">{symbol}10.00</span>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                </button>

                <button className="w-full bg-[#1a1a1a] rounded-2xl p-4 flex items-center gap-4 hover:bg-[#222] transition-colors">
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                      />
                    </svg>
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-base font-semibold text-foreground">SCHWAB BROKERAGE (MONEY LINK TRANSFER)</p>
                    <p className="text-sm text-muted-foreground">Just now</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-chart-4">+{symbol}5,005.00</span>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                </button>

                <button className="w-full bg-[#1a1a1a] rounded-2xl p-4 flex items-center gap-4 hover:bg-[#222] transition-colors">
                  <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                      <text x="12" y="16" textAnchor="middle" fontSize="14" fontWeight="bold" fill="currentColor">
                        $
                      </text>
                    </svg>
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-base font-semibold text-foreground">Cash back</p>
                    <p className="text-sm text-muted-foreground">Saturday</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-chart-4">+{symbol}7.88</span>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AllActivityModal isOpen={showAllActivity} onClose={() => setShowAllActivity(false)} />
    </>
  )
}
