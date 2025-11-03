"use client"
import { useState, useEffect } from "react"
import {
  ArrowLeft,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Briefcase,
  Wrench,
  Zap,
  Smartphone,
  TrendingDown,
  TrendingUp,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { useCurrency } from "@/components/currency-context"
import { formatCurrency } from "@/lib/format-currency"

function generateThreeMonthsTransactions() {
  const transactions = []
  const today = new Date()
  const threeMonthsAgo = new Date(today)
  threeMonthsAgo.setMonth(today.getMonth() - 3)

  const civilEngineerTransactions = [
    { description: "Client Payment", type: "credit", category: "Project Income", amount: 37800.0 },
    { description: "Consultation Fee", type: "credit", category: "Consultation Fee", amount: 6200.0 },
    { description: "Project Advance", type: "credit", category: "Project Advance", amount: 15000.0 },
    { description: "Purchase", type: "debit", category: "Material Cost", amount: 8600.5 },
    {
      description: "AutoCAD & Revit Subscription (Autodesk US)",
      type: "debit",
      category: "Software/Tools",
      amount: 289.0,
    },
    { description: "Vendor Payment", type: "debit", category: "Subcontractors", amount: 4100.0 },
    { description: "Equipment Rental", type: "debit", category: "Equipment Rental", amount: 2600.0 },
    { description: "Utilities", type: "debit", category: "Utilities", amount: 210.0 },
    {
      description: "Office Furniture & Desk Setup (IKEA Delft)",
      type: "debit",
      category: "Office Expense",
      amount: 940.0,
    },
    { description: "Reimbursement", type: "credit", category: "Expense Reimbursement", amount: 340.0 },
    { description: "Membership Renewal", type: "debit", category: "Professional Dues", amount: 220.0 },
    { description: "Travel & Accommodation", type: "debit", category: "Travel & Accommodation", amount: 620.0 },
    { description: "Tax Payment", type: "debit", category: "Tax Payment", amount: 4800.0 },
    { description: "Salary Deposit", type: "credit", category: "Project Income", amount: 2500.0 },
  ]

  let id = 1
  for (let d = new Date(threeMonthsAgo); d <= today; d.setDate(d.getDate() + 1)) {
    const numTransactions = Math.floor(Math.random() * 11) + 10 // 10-20 transactions per day
    for (let i = 0; i < numTransactions; i++) {
      const tx = civilEngineerTransactions[Math.floor(Math.random() * civilEngineerTransactions.length)]
      const isIncome = tx.type === "credit"
      const amount = isIncome ? tx.amount : -tx.amount

      transactions.push({
        id: id++,
        title: tx.description,
        amount,
        date: new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        fullDate: new Date(d),
        time: `${Math.floor(Math.random() * 12) + 1}:${String(Math.floor(Math.random() * 60)).padStart(2, "0")}${Math.random() > 0.5 ? "AM" : "PM"}`,
        category: tx.category,
      })
    }
  }

  return transactions.reverse()
}

export default function TransactionsPage() {
  const router = useRouter()
  const { symbol: currencySymbol } = useCurrency()
  const [isClient, setIsClient] = useState(false)
  const [selectedMonth, setSelectedMonth] = useState<Date>(new Date())

  useEffect(() => {
    setIsClient(true)
  }, [])

  const allTransactions = generateThreeMonthsTransactions()

  const filterByMonth = (transactions: any[]) => {
    return transactions.filter((t) => {
      const txDate = new Date(t.fullDate)
      return txDate.getMonth() === selectedMonth.getMonth() && txDate.getFullYear() === selectedMonth.getFullYear()
    })
  }

  const filteredTransactions = filterByMonth(allTransactions)

  const groupedTransactions = filteredTransactions.reduce((groups: any, transaction) => {
    const date = transaction.date
    if (!groups[date]) {
      groups[date] = []
    }
    groups[date].push(transaction)
    return groups
  }, {})

  const handlePreviousMonth = () => {
    const newMonth = new Date(selectedMonth)
    newMonth.setMonth(newMonth.getMonth() - 1)
    setSelectedMonth(newMonth)
  }

  const handleNextMonth = () => {
    const newMonth = new Date(selectedMonth)
    newMonth.setMonth(newMonth.getMonth() + 1)
    const today = new Date()
    if (newMonth <= today) {
      setSelectedMonth(newMonth)
    }
  }

  const getIconComponent = (category: string) => {
    switch (category) {
      case "Project Income":
      case "Consultation Fee":
      case "Project Advance":
        return <TrendingUp className="w-5 h-5" />
      case "Material Cost":
        return <Briefcase className="w-5 h-5" />
      case "Software/Tools":
        return <Smartphone className="w-5 h-5" />
      case "Labor & Subcontractors":
      case "Subcontractors":
      case "Professional Services":
        return <Wrench className="w-5 h-5" />
      case "Equipment Rental":
      case "Equipment Purchase":
        return <Briefcase className="w-5 h-5" />
      case "Operations":
      case "Utilities":
        return <Zap className="w-5 h-5" />
      default:
        return <TrendingDown className="w-5 h-5" />
    }
  }

  const getIconBgColor = (category: string) => {
    const colors: Record<string, string> = {
      "Project Income": "bg-green-900",
      "Consultation Fee": "bg-green-900",
      "Project Advance": "bg-green-900",
      "Material Cost": "bg-blue-900",
      "Software/Tools": "bg-purple-900",
      "Labor & Subcontractors": "bg-orange-900",
      Subcontractors: "bg-orange-900",
      "Professional Services": "bg-orange-900",
      "Equipment Rental": "bg-red-900",
      "Equipment Purchase": "bg-red-900",
      Operations: "bg-yellow-900",
      Utilities: "bg-emerald-900",
      Surveying: "bg-cyan-900",
      "Permits & Licensing": "bg-indigo-900",
      Insurance: "bg-pink-900",
      Payroll: "bg-violet-900",
      "Office Expense": "bg-slate-900",
      Overhead: "bg-slate-900",
      "Expense Reimbursement": "bg-teal-900",
      "Professional Dues": "bg-fuchsia-900",
      "Travel & Accommodation": "bg-sky-900",
      "Tax Payment": "bg-rose-900",
    }
    return colors[category] || "bg-gray-700"
  }

  const getIconColor = (category: string) => {
    const colors: Record<string, string> = {
      "Project Income": "text-green-400",
      "Consultation Fee": "text-green-400",
      "Project Advance": "text-green-400",
      "Material Cost": "text-blue-400",
      "Software/Tools": "text-purple-400",
      "Labor & Subcontractors": "text-orange-400",
      Subcontractors: "text-orange-400",
      "Professional Services": "text-orange-400",
      "Equipment Rental": "text-red-400",
      "Equipment Purchase": "text-red-400",
      Operations: "text-yellow-400",
      Utilities: "text-emerald-400",
      Surveying: "text-cyan-400",
      "Permits & Licensing": "text-indigo-400",
      Insurance: "text-pink-400",
      Payroll: "text-violet-400",
      "Office Expense": "text-slate-400",
      Overhead: "text-slate-400",
      "Expense Reimbursement": "text-teal-400",
      "Professional Dues": "text-fuchsia-400",
      "Travel & Accommodation": "text-sky-400",
      "Tax Payment": "text-rose-400",
    }
    return colors[category] || "text-gray-400"
  }

  if (!isClient) {
    return <div className="fixed inset-0 bg-black" />
  }

  return (
    <div className="min-h-screen bg-black pb-32">
      {/* Top Bar */}
      <div className="sticky top-0 z-10 flex justify-between items-center px-5 py-5 text-gray-400 text-sm bg-black/80 backdrop-blur-sm border-b border-gray-900">
        <button onClick={() => router.back()} className="flex items-center gap-2 hover:text-white transition">
          <ArrowLeft className="w-4 h-4" />
          Home
        </button>
        <div className="flex items-center gap-3">
          <button onClick={handlePreviousMonth} className="hover:text-white transition">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button className="flex items-center gap-2 hover:text-white transition cursor-pointer">
            <Calendar className="w-4 h-4" />
            {selectedMonth.toLocaleDateString("en-US", { month: "short", year: "numeric" })}
          </button>
          <button
            onClick={handleNextMonth}
            className="hover:text-white transition disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={
              selectedMonth.getMonth() === new Date().getMonth() &&
              selectedMonth.getFullYear() === new Date().getFullYear()
            }
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Transactions List */}
      <div className="px-5 py-6 max-w-[420px] mx-auto">
        {Object.keys(groupedTransactions).length > 0 ? (
          Object.entries(groupedTransactions).map(([date, transactions]: [string, any]) => (
            <div key={date} className="mb-8">
              <h3 className="text-xs font-semibold text-gray-600 mb-4 uppercase tracking-wider">{date}</h3>
              <div className="space-y-4">
                {transactions.map((transaction: any) => (
                  <div key={transaction.id} className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-lg ${getIconBgColor(transaction.category)} flex items-center justify-center`}
                      >
                        <div className={getIconColor(transaction.category)}>
                          {getIconComponent(transaction.category)}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{transaction.title}</p>
                        <p className="text-xs text-gray-500">{transaction.category}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p
                        className={`text-sm font-semibold ${transaction.amount > 0 ? "text-green-400" : "text-white"}`}
                      >
                        {formatCurrency(transaction.amount, currencySymbol)}
                      </p>
                      <p className="text-xs text-gray-600">{transaction.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-12">
            <p className="text-gray-500">No transactions</p>
          </div>
        )}
      </div>
    </div>
  )
}
