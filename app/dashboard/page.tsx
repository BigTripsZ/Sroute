"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { FloatingNavigation } from "@/components/floating-navigation"
import { TransferModal } from "@/components/transfer-modal"
import { SettingsModal } from "@/components/settings-modal"
import { AppFooter } from "@/components/app-footer"
import { CreditScoreModal } from "@/components/credit-score-modal"
import { LoanFlowModal } from "@/components/loan-flow-modal"
import { SendMoneyModal } from "@/components/send-money-modal"
import { AddMoneyModal } from "@/components/add-money-modal"
import { Icons } from "@/components/svg-icons"
import {
  getUserData,
  type UserData,
  isAuthenticated,
  resetSessionTimer,
  isSessionExpired,
  clearUserData,
} from "@/lib/auth"
import { getTheme, setTheme } from "@/lib/theme"
import { TransactionDetailsModal } from "@/components/transaction-details-modal"
import { useRouter } from "next/navigation"
import { X } from "lucide-react"
import { generateTransactionsData, getFirstFiveTransactions } from "@/lib/transactions-data"
import { useNotifications } from "@/lib/notifications-context"
import { NeomorphicNotification } from "@/components/neomorphic-notification"
import { AnimatePresence } from "framer-motion"
import { AccountRestrictionModal } from "@/components/account-restriction-modal"
import { useCurrency } from "@/components/currency-context"
import { formatCurrency } from "@/lib/format-currency"

export default function DashboardPage() {
  const router = useRouter()
  const { symbol: currencySymbol } = useCurrency()
  const [userData, setUserData] = useState<UserData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [activeModal, setActiveModal] = useState<string | null>(null)
  const [selectedTransaction, setSelectedTransaction] = useState<any>(null)
  const [showTransactionDetails, setShowTransactionDetails] = useState(false)
  const [showCreditScore, setShowCreditScore] = useState(false)
  const [showLoanFlow, setShowLoanFlow] = useState(false)
  const [showSendMoney, setShowSendMoney] = useState(false)
  const [showAddMoney, setShowAddMoney] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [currentTheme, setCurrentTheme] = useState<"light" | "dark">("dark")
  const [dismissedNotificationId, setDismissedNotificationId] = useState<string | null>(null)
  const [showRedDot, setShowRedDot] = useState(true)
  const [showAccountRestriction, setShowAccountRestriction] = useState(false)

  const { notifications, removeNotification } = useNotifications()
  const hasNotifications = notifications.length > 0 || showRedDot

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login")
      return
    }

    if (isSessionExpired()) {
      clearUserData()
      router.push("/login")
      return
    }

    const user = getUserData()
    if (user) {
      setUserData(user)
    } else {
      router.push("/login")
    }
    setIsLoading(false)
    setCurrentTheme(getTheme())
  }, [router])

  useEffect(() => {
    const handleUserActivity = () => {
      resetSessionTimer()
    }

    const sessionCheckInterval = setInterval(() => {
      if (isSessionExpired()) {
        clearUserData()
        router.push("/login")
      }
    }, 60000) // Check every minute

    window.addEventListener("mousemove", handleUserActivity)
    window.addEventListener("keypress", handleUserActivity)
    window.addEventListener("click", handleUserActivity)
    window.addEventListener("scroll", handleUserActivity)

    return () => {
      window.removeEventListener("mousemove", handleUserActivity)
      window.removeEventListener("keypress", handleUserActivity)
      window.removeEventListener("click", handleUserActivity)
      window.removeEventListener("scroll", handleUserActivity)
      clearInterval(sessionCheckInterval)
    }
  }, [router])

  useEffect(() => {
    const handleThemeChange = () => {
      setCurrentTheme(getTheme())
    }

    window.addEventListener("storage", handleThemeChange)

    const interval = setInterval(handleThemeChange, 1000)

    return () => {
      window.removeEventListener("storage", handleThemeChange)
      clearInterval(interval)
    }
  }, [])

  const handleThemeToggle = () => {
    const newTheme = currentTheme === "dark" ? "light" : "dark"
    setTheme(newTheme)
    setCurrentTheme(newTheme)
  }

  const animateCircle = (id: string, percent: number) => {
    const circle = document.getElementById(id)
    if (circle) {
      const radius = 16
      const circumference = 2 * Math.PI * radius
      const offset = circumference * (1 - percent / 100)
      circle.style.strokeDasharray = `${circumference}`
      circle.style.strokeDashoffset = `${circumference}`
      requestAnimationFrame(() => {
        circle.style.transition = "stroke-dashoffset 2000ms cubic-bezier(0.2, 0.9, 0.2, 1)"
        circle.style.strokeDashoffset = `${offset}`
      })
    }
  }

  useEffect(() => {
    if (!isLoading && userData) {
      setTimeout(() => {
        animateCircle("ring2", 40)
        animateCircle("ring3", (5 / 12) * 100)
        animateCircle("balanceRing", 75)
      }, 100)
    }
  }, [isLoading, userData])

  const handleNavChange = (tab: string) => {
    if (tab === "home") {
      setActiveModal(null)
    } else if (tab === "settings") {
      setActiveModal("settings")
    } else {
      setActiveModal(tab)
    }
  }

  const handleTransactionClick = (transaction: any) => {
    setSelectedTransaction(transaction)
    setShowTransactionDetails(true)
  }

  const handleNavigateToTransactions = () => {
    router.push("/transactions")
  }

  const allTransactions = generateTransactionsData()
  const todayTransactions = getFirstFiveTransactions(allTransactions)

  const transactions =
    todayTransactions.length > 0
      ? todayTransactions.map((tx) => ({
          ...tx,
          amount: formatCurrency(tx.amount, currencySymbol),
        }))
      : [
          {
            id: 1,
            name: "Starbucks Coffee",
            amount: formatCurrency(-5.75, currencySymbol),
            time: "9:30 AM",
            date: "Dec 15, 2024",
            status: "Completed",
            icon: "coffee",
            avatar: null,
          },
          {
            id: 2,
            name: "Salary Deposit",
            amount: formatCurrency(2500.0, currencySymbol),
            time: "12:00 PM",
            date: "Dec 14, 2024",
            status: "Completed",
            icon: "income",
            avatar: null,
          },
          {
            id: 3,
            name: "Amazon Purchase",
            amount: formatCurrency(-89.99, currencySymbol),
            time: "3:45 PM",
            date: "Dec 13, 2024",
            status: "Completed",
            icon: "shopping",
            logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
          },
          {
            id: 4,
            name: "Transfer to Savings",
            amount: formatCurrency(-200.0, currencySymbol),
            time: "10:15 AM",
            date: "Dec 12, 2024",
            status: "Completed",
            icon: "transfer",
            avatar: null,
          },
        ]

  const currentDate = new Date()
  const currentMonth = currentDate.toLocaleString("default", { month: "long" }).toLowerCase()
  const currentYear = currentDate.getFullYear()

  const themeEmoji = currentTheme === "dark" ? "☾" : "𖤓"

  if (isLoading) {
    return <LoadingSpinner />
  }

  if (!userData) {
    return <LoadingSpinner />
  }

  const handleErrorOkClick = () => {
    setShowRedDot(true)
  }

  const handleBellClick = () => {
    setShowAccountRestriction(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#030303] to-[#070707] pb-32 lg:pl-64 overflow-x-hidden">
      <AnimatePresence>
        {notifications.length > 0 && dismissedNotificationId !== notifications[0].id && (
          <NeomorphicNotification
            notification={notifications[0]}
            onClose={() => setDismissedNotificationId(notifications[0].id)}
          />
        )}
      </AnimatePresence>

      <div className="w-full flex justify-center">
        <div className="w-full max-w-[420px] mx-0 px-4 pt-[18px] flex flex-col gap-[18px] overflow-x-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => router.push("/profile")}
                className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 border-2 border-primary/30 flex items-center justify-center overflow-hidden hover:shadow-lg transition-all cursor-pointer flex-shrink-0"
              >
                {userData?.name === "Jim" ? (
                  <img src="/jim.jpg" alt={userData?.name || "User"} className="w-full h-full object-cover" />
                ) : userData?.name === "Vincent" ? (
                  <img src="/vincent.jpg" alt={userData?.name || "User"} className="w-full h-full object-cover" />
                ) : (
                  <img
                    src={`https://api.dicebear.com/7.x/initials/svg?seed=${userData?.name || "User"}`}
                    alt={userData?.name || "User"}
                    className="w-full h-full object-cover"
                  />
                )}
              </button>
              <div className="min-w-0">
                <h1 className="text-xl font-bold text-white truncate">Hi, {userData?.name || "User"}</h1>
              </div>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="px-4 py-2 rounded-full bg-chart-4/30 flex items-center gap-2">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" fill="currentColor" className="text-chart-4" />
                  <text x="12" y="16" textAnchor="middle" fontSize="14" fontWeight="bold" fill="black">
                    {currencySymbol}
                  </text>
                </svg>
                <span className="text-sm font-semibold text-chart-4">0 pts</span>
              </div>
              <button
                onClick={handleBellClick}
                className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center hover:bg-muted transition-colors text-white relative"
              >
                <Icons.Bell />
                {showRedDot && <div className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse" />}
              </button>
            </div>
          </div>

          <Card className="relative bg-gradient-to-b from-[rgba(255,255,255,0.01)] to-[rgba(255,255,255,0.015)] dark:from-[rgba(255,255,255,0.01)] dark:to-[rgba(255,255,255,0.015)] backdrop-blur-sm border-0 rounded-[18px] shadow-[14px_14px_44px_rgba(0,0,0,0.95),-8px_-8px_24px_rgba(255,255,255,0.04)] min-h-[140px] hover:shadow-[16px_16px_56px_rgba(0,0,0,0.98),-10px_-10px_30px_rgba(255,255,255,0.05)] transition-all overflow-hidden cursor-pointer">
            <CardContent className="p-[18px] h-full flex flex-col">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <p className="text-sm font-semibold text-[#a8a8a8] mb-2">
                    Cash<span className="text-primary">+</span>
                  </p>
                  <p className="text-4xl font-extrabold text-white tracking-tight leading-none">
                    {currencySymbol}439,763.87
                  </p>
                </div>
                <div className="relative w-[40px] h-[40px]">
                  <svg className="w-[40px] h-[40px] -rotate-90" viewBox="0 0 38 38">
                    <defs>
                      <linearGradient id="balanceGradient" x1="0" x2="1">
                        <stop offset="0" stopColor="#00d9ff" />
                        <stop offset="1" stopColor="#10b981" />
                      </linearGradient>
                    </defs>
                    <circle cx="19" cy="19" r="16" stroke="rgba(255,255,255,0.1)" strokeWidth="4" fill="none" />
                    <circle
                      id="balanceRing"
                      cx="19"
                      cy="19"
                      r="16"
                      stroke="url(#balanceGradient)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </div>
              </div>
              <div className="space-y-1 mb-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[#a8a8a8]">Debit balance</span>
                  <span className="text-xs font-medium text-primary">{currencySymbol}327,078.87</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-[#a8a8a8]">Savings balance</span>
                  <span className="text-xs font-medium text-chart-4">{currencySymbol}112,685.00</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-auto">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setShowAddMoney(true)
                  }}
                  className="h-[40px] px-3 rounded-[12px] bg-[rgba(255,255,255,0.04)] text-white font-semibold text-sm shadow-[10px_10px_32px_rgba(0,0,0,0.9),-6px_-6px_16px_rgba(255,255,255,0.03)] hover:shadow-[12px_12px_40px_rgba(0,0,0,0.95),-8px_-8px_20px_rgba(255,255,255,0.04)] transition-all"
                >
                  Add money
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setShowSendMoney(true)
                  }}
                  className="h-[40px] px-3 rounded-[12px] bg-[rgba(255,255,255,0.04)] text-white font-semibold text-sm shadow-[10px_10px_32px_rgba(0,0,0,0.9),-6px_-6px_16px_rgba(255,255,255,0.03)] hover:shadow-[12px_12px_40px_rgba(0,0,0,0.95),-8px_-8px_20px_rgba(255,255,255,0.04)] transition-all"
                >
                  Send Money
                </button>
              </div>
            </CardContent>
          </Card>

          <section className="w-full mb-1">
            <div className="flex items-center justify-between mb-2.5">
              <p className="text-sm text-[#9ca3af] tracking-[0.3px] pl-1 md:text-2xl md:text-white md:font-bold md:pl-0">
                <span className="md:hidden">Last transactions</span>
                <span className="hidden md:inline">Recent Transactions</span>
              </p>
              <button
                onClick={handleNavigateToTransactions}
                className="hidden md:flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
              >
                View all
                <Icons.ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="w-full overflow-x-auto pb-2 scrollbar-hide md:hidden px-0.5">
              <div className="flex gap-3 min-w-min">
                {transactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    onClick={() => handleTransactionClick(transaction)}
                    className="flex-shrink-0 w-[120px] h-[90px] rounded-[18px] bg-gradient-to-br from-[rgba(8,8,8,0.85)] to-[rgba(3,3,3,0.75)] backdrop-blur-[24px] shadow-[inset_0_0_20px_rgba(255,255,255,0.04),0_20px_60px_rgba(0,0,0,0.95)] border border-[rgba(255,255,255,0.18)] p-3 flex flex-col justify-between cursor-pointer hover:shadow-[inset_0_0_24px_rgba(255,255,255,0.05),0_24px_72px_rgba(0,0,0,0.98)] transition-all"
                  >
                    <div className="flex items-center gap-1.5">
                      <div className="w-[22px] h-[22px] rounded-full bg-[rgba(255,255,255,0.1)] flex items-center justify-center flex-shrink-0">
                        {transaction.icon === "coffee" && <Icons.Coffee className="w-3 h-3 text-white" />}
                        {transaction.icon === "income" && <Icons.Receive className="w-3 h-3 text-[#06b6d4]" />}
                        {transaction.icon === "shopping" && <Icons.Shopping className="w-3 h-3 text-white" />}
                        {transaction.icon === "transfer" && <Icons.Send className="w-3 h-3 text-[#06b6d4]" />}
                      </div>
                      <span className="text-[13px] text-white font-medium truncate">{transaction.name}</span>
                    </div>
                    <div>
                      <p className="text-base font-semibold text-white mb-0.5">{transaction.amount}</p>
                      <span className="text-xs text-[#9ca3af]">{transaction.time}</span>
                    </div>
                  </div>
                ))}
                <button
                  onClick={handleNavigateToTransactions}
                  className="flex-shrink-0 w-[120px] h-[90px] rounded-[18px] bg-gradient-to-br from-[rgba(8,8,8,0.85)] to-[rgba(3,3,3,0.75)] backdrop-blur-[24px] shadow-[inset_0_0_20px_rgba(255,255,255,0.04),0_20px_60px_rgba(0,0,0,0.95)] border border-[rgba(255,255,255,0.18)] flex items-center justify-center cursor-pointer hover:shadow-[inset_0_0_24px_rgba(255,255,255,0.05),0_24px_72px_rgba(0,0,0,0.98)] transition-all"
                >
                  <Icons.ChevronRight className="w-6 h-6 text-primary" />
                </button>
              </div>
            </div>

            <div className="hidden md:flex flex-col gap-0">
              {transactions.map((transaction, index) => (
                <div
                  key={transaction.id}
                  onClick={() => handleTransactionClick(transaction)}
                  className={`flex items-center gap-4 py-6 cursor-pointer hover:bg-[rgba(255,255,255,0.02)] transition-all ${
                    index !== transactions.length - 1 ? "border-b border-[rgba(255,255,255,0.05)]" : ""
                  }`}
                >
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[rgba(255,255,255,0.05)] to-[rgba(0,0,0,0.5)] flex items-center justify-center flex-shrink-0 text-[#cbd5e1]">
                    {transaction.icon === "coffee" && <Icons.Coffee className="w-6 h-6 text-white" />}
                    {transaction.icon === "income" && <Icons.ArrowDownLeft className="w-6 h-6 text-[#06b6d4]" />}
                    {transaction.icon === "shopping" && <Icons.ShoppingBag className="w-6 h-6 text-white" />}
                    {transaction.icon === "transfer" && <Icons.RefreshCw className="w-6 h-6 text-[#06b6d4]" />}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-white mb-1">{transaction.name}</h3>
                    <p className="text-sm text-[#9ca3af]">
                      {transaction.date} • {transaction.time}
                    </p>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <p
                      className={`text-2xl font-bold mb-1 ${
                        transaction.amount.startsWith("+") ? "text-[#10b981]" : "text-white"
                      }`}
                    >
                      {transaction.amount}
                    </p>
                    <p className="text-sm text-[#9ca3af]">{transaction.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-2 gap-3 items-start w-full">
            <Card className="bg-gradient-to-b from-[rgba(255,255,255,0.01)] to-[rgba(255,255,255,0.015)] border-0 rounded-[18px] shadow-[16px_16px_48px_rgba(0,0,0,0.95),-8px_-8px_24px_rgba(255,255,255,0.04)] min-h-[110px] overflow-hidden hover:shadow-[18px_18px_60px_rgba(0,0,0,0.98),-8px_-8px_30px_rgba(255,255,255,0.05)] transition-all">
              <CardContent className="p-[14px]">
                <h3 className="text-base font-bold text-white mb-1.5">Transactions</h3>
                <p className="text-[13px] text-[#a8a8a8] mb-2.5">
                  Spent in {currentMonth.charAt(0).toUpperCase() + currentMonth.slice(1)}
                </p>
                <div className="flex gap-2 items-center mt-2.5">
                  <div
                    className="h-4 rounded-[10px] shadow-[inset_0_-2px_3px_rgba(0,0,0,0.5)] bg-gradient-to-r from-[#6b21a8] to-[#7c3aed]"
                    style={{ flex: 2.2 }}
                  />
                  <div
                    className="h-4 rounded-[10px] shadow-[inset_0_-2px_3px_rgba(0,0,0,0.5)] bg-gradient-to-r from-[#ef4444] to-[#f97316]"
                    style={{ flex: 1.4 }}
                  />
                  <div
                    className="h-4 rounded-[10px] shadow-[inset_0_-2px_3px_rgba(0,0,0,0.5)] bg-gradient-to-r from-[#06b6d4] to-[#0ea5e9]"
                    style={{ flex: 0.4 }}
                  />
                  <div
                    className="h-4 rounded-[10px] shadow-[inset_0_-2px_3px_rgba(0,0,0,0.5)] bg-gradient-to-r from-[#fbbf24] to-[#f59e0b]"
                    style={{ flex: 1.0 }}
                  />
                  <div
                    className="h-4 rounded-[10px] shadow-[inset_0_-2px_3px_rgba(0,0,0,0.5)] bg-gradient-to-r from-[#10b981] to-[#3ad29f]"
                    style={{ flex: 0.6 }}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-b from-[rgba(255,255,255,0.01)] to-[rgba(255,255,255,0.015)] border-0 rounded-[18px] shadow-[14px_14px_44px_rgba(0,0,0,0.95),-8px_-8px_22px_rgba(255,255,255,0.04)] min-h-[110px] overflow-hidden hover:shadow-[16px_16px_56px_rgba(0,0,0,0.98),-8px_-8px_28px_rgba(255,255,255,0.04)] transition-all">
              <CardContent className="p-[14px]">
                <h3 className="text-base font-bold text-white mb-2.5">Cashback</h3>
                <div className="flex gap-2 items-center mt-2.5">
                  <div className="w-11 h-11 rounded-[10px] bg-gradient-to-br from-[rgba(255,255,255,0.02)] to-[rgba(0,0,0,0.22)] shadow-[inset_4px_4px_10px_rgba(0,0,0,0.6),inset_-3px_-3px_8px_rgba(255,255,255,0.01)] flex items-center justify-center">
                    <svg width="30" height="30" viewBox="0 0 24 24">
                      <path d="M2 20h20" stroke="none" />
                      <path d="M4 8l4.5 10M9.5 8l4.5 10M15 8l4.5 10" stroke="#60A5FA" strokeWidth="2" fill="none" />
                    </svg>
                  </div>
                  <div className="w-11 h-11 rounded-[10px] bg-gradient-to-br from-[rgba(255,255,255,0.02)] to-[rgba(0,0,0,0.22)] shadow-[inset_4px_4px_10px_rgba(0,0,0,0.6),inset_-3px_-3px_8px_rgba(255,255,255,0.01)] flex items-center justify-center">
                    <svg width="30" height="30" viewBox="0 0 24 24">
                      <path d="M6 12c2-5 2-8 6-8s4 3 6 8" stroke="#FFD166" strokeWidth="2" fill="none" />
                    </svg>
                  </div>
                  <div className="w-11 h-11 rounded-[10px] bg-gradient-to-br from-[rgba(255,255,255,0.02)] to-[rgba(0,0,0,0.22)] shadow-[inset_4px_4px_10px_rgba(0,0,0,0.6),inset_-3px_-3px_8px_rgba(255,255,255,0.01)] flex items-center justify-center">
                    <svg width="30" height="30" viewBox="0 0 24 24">
                      <path d="M3 16c3 2 6 3 11 0" stroke="#FDE047" strokeWidth="2" fill="none" />
                    </svg>
                  </div>
                  <div className="w-11 h-11 rounded-[10px] bg-gradient-to-br from-[rgba(255,255,255,0.02)] to-[rgba(0,0,0,0.22)] shadow-[inset_4px_4px_10px_rgba(0,0,0,0.6),inset_-3px_-3px_8px_rgba(255,255,255,0.01)] flex items-center justify-center">
                    <svg width="30" height="30" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" fill="#10B981" />
                      <path d="M8 10.8c2.4-1.6 7.6-1.9 9.6-.7" stroke="#072F2E" strokeWidth="1.3" fill="none" />
                    </svg>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="col-span-2 flex items-stretch gap-3 w-full">
              <div className="flex flex-col gap-3 flex-shrink-0">
                <button className="w-14 h-14 rounded-[14px] bg-gradient-to-b from-[rgba(255,255,255,0.01)] to-[rgba(0,0,0,0.22)] shadow-[12px_12px_36px_rgba(0,0,0,0.9),-6px_-6px_18px_rgba(255,255,255,0.03)] flex items-center justify-center cursor-pointer hover:shadow-[14px_14px_44px_rgba(0,0,0,0.95),-8px_-8px_22px_rgba(255,255,255,0.04)] transition-all text-[#d1d5db]">
                  <Icons.Scan />
                </button>
                <button className="w-12 h-12 rounded-[12px] bg-gradient-to-b from-[rgba(255,255,255,0.01)] to-[rgba(0,0,0,0.22)] shadow-[12px_12px_36px_rgba(0,0,0,0.9),-6px_-6px_18px_rgba(255,255,255,0.03)] flex items-center justify-center cursor-pointer hover:shadow-[14px_14px_44px_rgba(0,0,0,0.95),-8px_-8px_22px_rgba(255,255,255,0.04)] transition-all text-[#d1d5db]">
                  <Icons.Plus />
                </button>
              </div>

              <div className="flex-1 flex gap-3 min-w-0">
                <Card className="flex-1 min-w-0 bg-gradient-to-b from-[rgba(255,255,255,0.01)] to-[rgba(255,255,255,0.015)] border-0 rounded-[18px] shadow-[12px_12px_36px_rgba(0,0,0,0.9),-6px_-6px_18px_rgba(255,255,255,0.03)] overflow-hidden hover:shadow-[14px_14px_44px_rgba(0,0,0,0.95),-8px_-8px_22px_rgba(255,255,255,0.04)] transition-all">
                  <CardContent className="p-[14px] flex items-center gap-3 h-full">
                    <div className="w-12 h-12 rounded-[12px] bg-[rgba(255,255,255,0.02)] shadow-[inset_4px_4px_10px_rgba(0,0,0,0.6),inset_-3px_-3px_8px_rgba(255,255,255,0.01)] flex items-center justify-center flex-shrink-0 text-[#cbd5e1]">
                      <Icons.GraduationCap />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-[15px] font-bold text-white mb-0.5 truncate">Tips and training</h4>
                      <p className="text-xs text-[#a8a8a8] truncate">Improve how you spend & save</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="flex-1 min-w-0 bg-gradient-to-b from-[rgba(255,255,255,0.01)] to-[rgba(255,255,255,0.015)] border-0 rounded-[18px] shadow-[12px_12px_36px_rgba(0,0,0,0.9),-6px_-6px_18px_rgba(255,255,255,0.03)] overflow-hidden hover:shadow-[14px_14px_44px_rgba(0,0,0,0.95),-8px_-8px_22px_rgba(255,255,255,0.04)] transition-all">
                  <CardContent className="p-[14px] flex items-center gap-3 h-full">
                    <div className="w-12 h-12 rounded-[12px] bg-[rgba(255,255,255,0.02)] shadow-[inset_4px_4px_10px_rgba(0,0,0,0.6),inset_-3px_-3px_8px_rgba(255,255,255,0.01)] flex items-center justify-center flex-shrink-0 text-[#cbd5e1]">
                      <Icons.Grid3x3 />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-[15px] font-bold text-white mb-0.5 truncate">All services</h4>
                      <p className="text-xs text-[#a8a8a8] truncate">Payments, Cards, Loans & more</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          <Card className="col-span-2 relative bg-gradient-to-b from-[rgba(255,255,255,0.01)] to-[rgba(255,255,255,0.015)] border-0 rounded-[14px] overflow-hidden shadow-[12px_12px_36px_rgba(0,0,0,0.9),-6px_-6px_18px_rgba(255,255,255,0.03)] min-h-[50px] hover:shadow-[14px_14px_44px_rgba(0,0,0,0.95),-8px_-8px_22px_rgba(255,255,255,0.04)] transition-all">
            <CardContent className="p-0 h-full">
              <div className="flex items-center gap-3 p-3 relative h-full">
                <div className="absolute left-0 top-0 bottom-0 w-[5px] bg-primary rounded-l-[14px]" />
                <div className="flex-1 pl-2">
                  <p className="text-[13px] font-medium text-white">
                    Set aside {currencySymbol}7 for Credit Builder payments
                  </p>
                </div>
                <Icons.ChevronRight className="w-4 h-4 text-[#a8a8a8] flex-shrink-0" />
              </div>
            </CardContent>
          </Card>

          <Card
            onClick={() => setShowCreditScore(true)}
            className="relative bg-gradient-to-b from-[rgba(255,255,255,0.01)] to-[rgba(255,255,255,0.015)] border-0 rounded-[18px] overflow-hidden shadow-[14px_14px_44px_rgba(0,0,0,0.95),-8px_-8px_22px_rgba(255,255,255,0.03)] min-h-[110px] cursor-pointer hover:shadow-[16px_16px_56px_rgba(0,0,0,0.98),-8px_-8px_28px_rgba(255,255,255,0.04)] transition-all"
          >
            <CardContent className="p-[14px] h-full flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-white mb-1">Credit Score</p>
                  <p className="text-2xl font-extrabold text-white tracking-tight leading-none">590</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="relative w-8 h-8">
                    <svg className="w-8 h-8 -rotate-90" viewBox="0 0 38 38">
                      <defs>
                        <linearGradient id="g2" x1="0" x2="1">
                          <stop offset="0" stopColor="#f00" />
                          <stop offset="0.5" stopColor="#ff0" />
                          <stop offset="1" stopColor="#0f0" />
                        </linearGradient>
                      </defs>
                      <circle cx="19" cy="19" r="16" stroke="rgba(255,255,255,0.1)" strokeWidth="4" fill="none" />
                      <circle
                        id="ring2"
                        cx="19"
                        cy="19"
                        r="16"
                        stroke="url(#g2)"
                        strokeWidth="4"
                        strokeLinecap="round"
                        fill="none"
                      />
                    </svg>
                  </div>
                  <button className="text-xs font-semibold text-accent hover:underline">Hide score</button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card
            onClick={() => setShowLoanFlow(true)}
            className="relative bg-gradient-to-b from-[rgba(255,255,255,0.01)] to-[rgba(255,255,255,0.015)] border-0 rounded-[18px] overflow-hidden shadow-[14px_14px_44px_rgba(0,0,0,0.95),-8px_-8px_22px_rgba(255,255,255,0.03)] min-h-[110px] cursor-pointer hover:shadow-[16px_16px_56px_rgba(0,0,0,0.98),-8px_-8px_28px_rgba(255,255,255,0.04)] transition-all"
          >
            <CardContent className="p-[14px] h-full flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-white mb-1">Quick Loan</p>
                  <p className="text-2xl font-extrabold text-white tracking-tight leading-none">Get Funded</p>
                </div>
                <div className="relative w-8 h-8">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-xs text-[#a8a8a8]">Borrow up to {currencySymbol}5,000</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <AppFooter />

      <FloatingNavigation activeTab="home" onTabChange={handleNavChange} />

      <SendMoneyModal isOpen={showSendMoney} onClose={() => setShowSendMoney(false)} />
      <AddMoneyModal isOpen={showAddMoney} onClose={() => setShowAddMoney(false)} />

      <TransferModal isOpen={activeModal === "transfer"} onClose={() => setActiveModal(null)} />
      <SettingsModal isOpen={activeModal === "settings"} onClose={() => setActiveModal(null)} />
      <TransactionDetailsModal
        isOpen={showTransactionDetails}
        onClose={() => setShowTransactionDetails(false)}
        transaction={selectedTransaction}
      />
      <CreditScoreModal isOpen={showCreditScore} onClose={() => setShowCreditScore(false)} />
      <LoanFlowModal isOpen={showLoanFlow} onClose={() => setShowLoanFlow(false)} />

      <AccountRestrictionModal isOpen={showAccountRestriction} onClose={() => setShowAccountRestriction(false)} />

      {showNotifications && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-gradient-to-b from-[#030303] to-[#070707] rounded-3xl w-full max-w-md max-h-[80vh] overflow-hidden flex flex-col shadow-2xl border border-white/10">
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="text-lg font-bold text-white">Notifications</h2>
              <button
                onClick={() => setShowNotifications(false)}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-3">
              {notifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <p className="text-[#9ca3af] text-sm">No notifications yet</p>
                </div>
              ) : (
                notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className="bg-[rgba(255,255,255,0.02)] rounded-lg p-4 border border-[rgba(255,255,255,0.1)]"
                  >
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-full bg-[rgba(6,182,212,0.1)] flex items-center justify-center flex-shrink-0 text-lg">
                        {notif.type === "location" ? "📍" : notif.type === "telegram" ? "✉️" : "ℹ️"}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-white text-sm">{notif.title}</p>
                        <p className="text-xs text-[#9ca3af] mt-1">{notif.message}</p>
                        {notif.data && (
                          <div className="text-xs text-[#6b7280] mt-2 space-y-0.5">
                            {notif.data.city && <p>City: {notif.data.city}</p>}
                            {notif.data.ip && <p>IP: {notif.data.ip}</p>}
                            {notif.data.browser && <p>Browser: {notif.data.browser}</p>}
                          </div>
                        )}
                        <p className="text-xs text-[#6b7280] mt-2">{new Date(notif.timestamp).toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
