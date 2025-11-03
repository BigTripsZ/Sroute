"use client"

import { useState } from "react"
import { ArrowLeft, ArrowUpDown, TrendingUp } from "lucide-react"
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis } from "recharts"

interface CryptoDetailViewProps {
  crypto: {
    id: string
    symbol: string
    name: string
    price: number
    change: number
    balance: number
    balanceUSD: number
    color: string
  }
  onBack: () => void
}

const generateChartData = (period: string, basePrice: number) => {
  const points = period === "1D" ? 24 : period === "1W" ? 7 : period === "1M" ? 30 : period === "1Y" ? 12 : 60
  const data = []
  let price = basePrice * 0.95

  for (let i = 0; i < points; i++) {
    const variation = (Math.random() - 0.5) * (basePrice * 0.05)
    price = Math.max(price + variation, basePrice * 0.9)
    data.push({
      time: i,
      price: price,
    })
  }

  // Ensure last point is close to current price
  data[data.length - 1].price = basePrice

  return data
}

export function CryptoDetailView({ crypto, onBack }: CryptoDetailViewProps) {
  const [selectedPeriod, setSelectedPeriod] = useState("1D")
  const chartData = generateChartData(selectedPeriod, crypto.price)

  const periods = ["1D", "1W", "1M", "1Y", "ALL"]

  return (
    <div className="px-4 max-w-md mx-auto space-y-6 mt-4">
      {/* Header */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-foreground hover:text-[#00d3ff] transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-medium">Back</span>
      </button>

      {/* Balance Display */}
      <div className="bg-[#1a1a1a] rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl"
            style={{ backgroundColor: crypto.color + "20", color: crypto.color }}
          >
            {crypto.symbol.charAt(0)}
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">{crypto.name}</h2>
            <p className="text-sm text-muted-foreground">{crypto.symbol}</p>
          </div>
        </div>

        <h3 className="text-4xl font-bold text-foreground mb-2">${crypto.balanceUSD.toFixed(2)}</h3>
        <p className="text-base text-muted-foreground mb-3">
          {crypto.balance} {crypto.symbol} <TrendingUp className="inline w-4 h-4 ml-1" />
        </p>

        <div className="flex items-center gap-4 text-sm">
          <span className="text-muted-foreground">${crypto.price.toLocaleString()} USD</span>
          <span className={`font-medium ${crypto.change >= 0 ? "text-cyan-500" : "text-red-500"}`}>
            {crypto.change >= 0 ? "↑" : "↓"} {Math.abs(crypto.change).toFixed(2)}% Today
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-[#1a1a1a] rounded-2xl p-6">
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={chartData}>
            <XAxis dataKey="time" hide />
            <YAxis domain={["dataMin", "dataMax"]} hide />
            <Line
              type="monotone"
              dataKey="price"
              stroke={crypto.color}
              strokeWidth={3}
              dot={false}
              animationDuration={300}
            />
          </LineChart>
        </ResponsiveContainer>

        {/* Time Period Selector */}
        <div className="flex gap-2 mt-4">
          {periods.map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
                selectedPeriod === period
                  ? "bg-[#2a2a2a] text-foreground"
                  : "bg-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-3 gap-3">
        <button className="bg-foreground text-background rounded-2xl py-4 font-semibold hover:opacity-90 transition-opacity">
          Buy
        </button>
        <button className="bg-foreground text-background rounded-2xl py-4 font-semibold hover:opacity-90 transition-opacity">
          Sell
        </button>
        <button className="bg-[#1a1a1a] text-foreground rounded-2xl py-4 font-semibold hover:bg-[#222] transition-colors flex items-center justify-center gap-2">
          <ArrowUpDown className="w-5 h-5" />
        </button>
      </div>

      {/* Performance Section */}
      <div className="bg-[#1a1a1a] rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">My performance</h3>
          <button className="text-sm text-[#00d3ff] hover:text-[#00b8e6] transition-colors flex items-center gap-1">
            Details
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-bold text-green-500">+ ${(crypto.balanceUSD * 0.04).toFixed(2)}</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-green-500">+ 2.12%</p>
          </div>
        </div>
      </div>
    </div>
  )
}
