"use client"

import { useState } from "react"
import { TrendingUp } from "lucide-react"
import { CryptoDetailView } from "./crypto-detail-view"
import Image from "next/image"
import { useCurrency } from "./currency-context"

const SUPPORTED_CRYPTOS = [
  {
    id: "bitcoin",
    symbol: "BTC",
    name: "Bitcoin",
    price: 67234.56,
    change: 3.07,
    balance: 0.005,
    balanceUSD: 336.17,
    color: "#F7931A",
  },
  {
    id: "tether",
    symbol: "USDT",
    name: "Tether",
    price: 1.0,
    change: 0.01,
    balance: 1250.0,
    balanceUSD: 1250.0,
    color: "#26A17B",
  },
  {
    id: "ethereum",
    symbol: "ETH",
    name: "Ethereum",
    price: 3456.78,
    change: 2.45,
    balance: 0.15,
    balanceUSD: 518.52,
    color: "#627EEA",
  },
  {
    id: "solana",
    symbol: "SOL",
    name: "Solana",
    price: 145.23,
    change: 5.67,
    balance: 2.5,
    balanceUSD: 363.08,
    color: "#14F195",
  },
  {
    id: "binancecoin",
    symbol: "BNB",
    name: "BNB",
    price: 612.45,
    change: 1.89,
    balance: 0.8,
    balanceUSD: 489.96,
    color: "#F3BA2F",
  },
]

export function CryptoView() {
  const [selectedCrypto, setSelectedCrypto] = useState<string | null>(null)
  const { symbol } = useCurrency()

  if (selectedCrypto) {
    const crypto = SUPPORTED_CRYPTOS.find((c) => c.id === selectedCrypto)
    if (crypto) {
      return <CryptoDetailView crypto={crypto} onBack={() => setSelectedCrypto(null)} />
    }
  }

  const totalValue = SUPPORTED_CRYPTOS.reduce((sum, crypto) => sum + crypto.balanceUSD, 0)

  return (
    <div className="px-4 max-w-md mx-auto lg:max-w-4xl space-y-4 mt-4">
      <div
        className="relative w-full h-[240px] rounded-2xl p-6 shadow-[0_20px_60px_rgba(0,0,0,0.3)] overflow-hidden"
        style={{
          background: "#0a0a0a",
        }}
      >
        {/* Hexadecimal pattern background */}
        <div className="absolute inset-0 opacity-30 font-mono text-[8px] leading-tight text-gray-500 overflow-hidden p-2">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i}>
              {Array.from({ length: 20 }).map((_, j) => (
                <span key={j}>{Math.random().toString(16).substr(2, 2).toUpperCase()} </span>
              ))}
            </div>
          ))}
        </div>

        {/* Card content */}
        <div className="relative z-10 flex flex-col justify-between h-full">
          {/* Top section with logo */}
          <div className="flex justify-between items-start">
            <div className="w-16 h-16 bg-white/10 rounded-lg flex items-center justify-center backdrop-blur-sm">
              <Image src="/sroute-logo-dark.png" alt="Sroute" width={48} height={48} className="object-contain" />
            </div>
            <div className="text-right">
              <p className="text-primary font-bold text-lg">Sroute</p>
            </div>
          </div>

          {/* Bottom section with chip and Mastercard */}
          <div className="flex items-end justify-between">
            {/* Chip */}
            <div
              className="w-12 h-10 bg-gradient-to-br from-gray-300 to-gray-400 rounded-md flex items-center justify-center"
              style={{
                boxShadow: "inset 0 2px 4px rgba(0,0,0,0.2), 0 1px 2px rgba(255,255,255,0.3)",
              }}
            >
              <div className="grid grid-cols-3 gap-0.5 w-8 h-7">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="bg-gray-500 rounded-sm" />
                ))}
              </div>
            </div>

            {/* Mastercard logo */}
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-red-500 opacity-90" />
              <div className="w-10 h-10 rounded-full bg-orange-400 opacity-90 -ml-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Total Portfolio Value */}
      <div className="bg-white dark:bg-[#1a1a1a] rounded-2xl p-6 shadow-[0_4px_12px_rgba(0,0,0,0.15)] dark:shadow-none">
        <p className="text-sm text-muted-foreground mb-2">Total Balance</p>
        <h2 className="text-4xl font-bold text-foreground mb-1">
          {symbol}${totalValue.toFixed(2)}
        </h2>
        <div className="flex items-center gap-2 text-green-500">
          <TrendingUp className="w-4 h-4" />
          <span className="text-sm font-medium">+2.84% Today</span>
        </div>
      </div>

      {/* Crypto List */}
      <div className="space-y-3">
        {SUPPORTED_CRYPTOS.map((crypto) => (
          <button
            key={crypto.id}
            onClick={() => setSelectedCrypto(crypto.id)}
            className="w-full bg-white dark:bg-[#1a1a1a] rounded-2xl p-4 hover:bg-accent dark:hover:bg-[#222] transition-colors shadow-[0_4px_12px_rgba(0,0,0,0.15)] dark:shadow-none"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Crypto Icon */}
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg"
                  style={{ backgroundColor: crypto.color + "20", color: crypto.color }}
                >
                  {crypto.symbol.charAt(0)}
                </div>
                <div className="text-left">
                  <h3 className="text-base font-semibold text-foreground">{crypto.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {crypto.balance} {crypto.symbol}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-base font-semibold text-foreground">
                  {symbol}${crypto.balanceUSD.toFixed(2)}
                </p>
                <p className={`text-sm font-medium ${crypto.change >= 0 ? "text-green-500" : "text-red-500"}`}>
                  {crypto.change >= 0 ? "+" : ""}
                  {crypto.change.toFixed(2)}%
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
