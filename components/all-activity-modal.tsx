"use client"

import type React from "react"

import { X, Search, SlidersHorizontal, ChevronRight } from "lucide-react"
import { useState, useMemo } from "react"

interface AllActivityModalProps {
  isOpen: boolean
  onClose: () => void
}

const generateTransactions = () => {
  const transactions = []
  const startDate = new Date(2024, 10, 1) // Nov 2024
  const today = new Date()

  const merchants = [
    { name: "Starbucks Coffee", category: "Food & Drink", icon: "restaurant", color: "orange", amount: 5.5 },
    { name: "Amazon", category: "Shopping", icon: "shopping", color: "orange", amount: 45.99 },
    { name: "Netflix", category: "Entertainment", icon: "entertainment", color: "pink", amount: 15.99 },
    { name: "Whole Foods", category: "Groceries", icon: "shopping", color: "green", amount: 87.43 },
    { name: "Uber", category: "Transport", icon: "transfer", color: "blue", amount: 23.5 },
    { name: "Spotify", category: "Entertainment", icon: "entertainment", color: "pink", amount: 11.99 },
    { name: "Shell Gas Station", category: "Gas", icon: "gas", color: "gray", amount: 52.0 },
    { name: "Target", category: "Shopping", icon: "shopping", color: "red", amount: 34.21 },
    { name: "Chipotle", category: "Food & Drink", icon: "restaurant", color: "orange", amount: 12.75 },
    { name: "Apple Music", category: "Entertainment", icon: "entertainment", color: "pink", amount: 10.99 },
    { name: "Salary Deposit", category: "Income", icon: "download", color: "blue", amount: 2500.0 },
    { name: "Rent Payment", category: "Housing", icon: "transfer", color: "gray", amount: 1200.0 },
  ]

  const currentDate = new Date(startDate)
  while (currentDate <= today) {
    const transactionsPerDay = Math.floor(Math.random() * 4) + 1

    for (let i = 0; i < transactionsPerDay; i++) {
      const merchant = merchants[Math.floor(Math.random() * merchants.length)]
      const variance = 0.8 + Math.random() * 0.4
      const amount = merchant.amount * variance

      transactions.push({
        id: transactions.length + 1,
        title: merchant.name,
        subtitle: merchant.category,
        amount: merchant.category === "Income" ? `+$${amount.toFixed(2)}` : `-$${amount.toFixed(2)}`,
        date: new Date(currentDate),
        icon: merchant.icon,
        color: merchant.color,
      })
    }

    currentDate.setDate(currentDate.getDate() + 1)
  }

  return transactions.sort((a, b) => b.date.getTime() - a.date.getTime())
}

const getRelativeTime = (date: Date): string => {
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return "Just now"
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays === 1) return "Yesterday"
  if (diffDays < 7) return `${diffDays}d ago`

  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
}

const categorizeByPeriod = (transactions: any[], period: string) => {
  const now = new Date()
  const filtered = transactions.filter((tx) => {
    const txDate = new Date(tx.date)
    const diffDays = Math.floor((now.getTime() - txDate.getTime()) / 86400000)

    switch (period) {
      case "day":
        return diffDays === 0
      case "week":
        return diffDays < 7
      case "month":
        return diffDays < 30
      case "year":
        return diffDays < 365
      default:
        return true
    }
  })

  // Group by date
  const grouped: { [key: string]: any[] } = {}
  filtered.forEach((tx) => {
    const dateKey = new Date(tx.date).toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    })
    if (!grouped[dateKey]) grouped[dateKey] = []
    grouped[dateKey].push(tx)
  })

  return grouped
}

export function AllActivityModal({ isOpen, onClose }: AllActivityModalProps) {
  const [dragY, setDragY] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [period, setPeriod] = useState<"day" | "week" | "month" | "year">("month")

  const allTransactions = useMemo(() => generateTransactions(), [])
  const groupedTransactions = useMemo(() => categorizeByPeriod(allTransactions, period), [period])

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
      const modal = document.getElementById("all-activity-modal")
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
    const modal = document.getElementById("all-activity-modal")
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
    <div
      id="all-activity-modal"
      className="fixed inset-0 z-[60] bg-background animate-slide-up transition-transform"
      onTouchStart={handleDragStart}
      onTouchMove={handleDragMove}
      onTouchEnd={handleDragEnd}
      onMouseDown={handleDragStart}
      onMouseMove={handleDragMove}
      onMouseUp={handleDragEnd}
    >
      <div className="h-full overflow-y-auto pb-24">
        {/* Header */}
        <div className="sticky top-0 bg-background z-10 p-4 border-b border-border/50">
          <div className="w-12 h-1 bg-muted-foreground/30 rounded-full mx-auto mb-4 drag-handle" />
          <div className="flex items-center justify-between mb-4">
            <button onClick={onClose} className="w-10 h-10 flex items-center justify-center">
              <X className="w-6 h-6 text-foreground" />
            </button>
            <h1 className="text-xl font-bold text-foreground absolute left-1/2 transform -translate-x-1/2">Activity</h1>
            <div className="w-10" />
          </div>

          {/* Search Bar */}
          <div className="flex gap-2">
            <div className="flex-1 bg-card rounded-2xl px-4 py-3 flex items-center gap-3">
              <Search className="w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search your transactions"
                className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground outline-none"
              />
            </div>
            <button className="w-12 h-12 bg-card rounded-2xl flex items-center justify-center">
              <SlidersHorizontal className="w-5 h-5 text-foreground" />
            </button>
          </div>

          <div className="flex gap-2 mt-4">
            {(["day", "week", "month", "year"] as const).map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  period === p ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-muted"
                }`}
              >
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="px-4 max-w-md mx-auto mt-6">
          <h2 className="text-2xl font-bold text-foreground mb-4">All transactions</h2>

          <div className="space-y-6">
            {Object.entries(groupedTransactions).map(([dateKey, txs]) => (
              <div key={dateKey}>
                <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4">{dateKey}</h3>
                <div className="space-y-2">
                  {txs.map((transaction) => (
                    <button
                      key={transaction.id}
                      className="w-full bg-card/50 hover:bg-card border border-border/30 hover:border-border/60 rounded-xl p-4 flex items-center gap-4 transition-all duration-200 group"
                    >
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110 ${
                          transaction.color === "blue"
                            ? "bg-blue-500/20"
                            : transaction.color === "pink"
                              ? "bg-pink-500/20"
                              : transaction.color === "orange"
                                ? "bg-orange-500/20"
                                : transaction.color === "green"
                                  ? "bg-green-500/20"
                                  : transaction.color === "red"
                                    ? "bg-red-500/20"
                                    : "bg-gray-500/20"
                        }`}
                      >
                        {transaction.icon === "download" && (
                          <svg
                            className={`w-6 h-6 ${transaction.color === "blue" ? "text-blue-500" : "text-gray-500"}`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                            />
                          </svg>
                        )}
                        {transaction.icon === "gas" && (
                          <svg className="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                            />
                          </svg>
                        )}
                        {transaction.icon === "entertainment" && (
                          <svg className="w-6 h-6 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
                            />
                          </svg>
                        )}
                        {transaction.icon === "transfer" && (
                          <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                            />
                          </svg>
                        )}
                        {transaction.icon === "restaurant" && (
                          <svg
                            className="w-6 h-6 text-orange-500"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                            />
                          </svg>
                        )}
                        {transaction.icon === "shopping" && (
                          <svg
                            className="w-6 h-6 text-orange-500"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                            />
                          </svg>
                        )}
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                          {transaction.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{transaction.subtitle}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-sm font-bold tabular-nums ${transaction.amount.startsWith("+") ? "text-green-500" : "text-foreground"}`}
                        >
                          {transaction.amount}
                        </span>
                        <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
