"use client"

import { useState } from "react"
import { useCurrency } from "./currency-context"
import { formatCurrency } from "@/lib/format-currency"

export function DebitCard() {
  const [showDetails, setShowDetails] = useState(false)
  const [showingBalance, setShowingBalance] = useState(false)
  const [cardNumber, setCardNumber] = useState("************5673")
  const [cardCVV, setCardCVV] = useState("•••")
  const { symbol } = useCurrency()

  const handleToggleDetails = () => {
    setShowDetails(!showDetails)
    if (!showDetails) {
      setCardNumber("1234 5678 9012 5673")
      setCardCVV("493")
    } else {
      setCardNumber("************5673")
      setCardCVV("•••")
    }
  }

  const handleCardClick = () => {
    setShowingBalance(!showingBalance)
  }

  return (
    <div className="flex flex-col items-center justify-center gap-12 py-8">
      {/* Card Container */}
      <div
        className={`relative w-80 transition-all duration-500 flex flex-col items-center ${showingBalance ? "show-balance" : ""}`}
        onClick={handleCardClick}
      >
        {/* Balance Display */}
        <div
          className={`absolute -top-7 text-center font-semibold text-base transition-all duration-500 pointer-events-none ${
            showingBalance ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2.5"
          }`}
          style={{
            color: "cyan",
            textShadow: "0 0 8px rgba(0,255,255,0.7), 0 0 20px rgba(0,255,255,0.4)",
          }}
        >
          Balance: <strong>{formatCurrency(12873.48, symbol)}</strong>
        </div>

        {/* Card - reduced height from h-52 to h-44 */}
        <div
          className={`w-80 h-44 relative rounded-3xl border border-white/8 p-4 flex flex-col justify-between overflow-hidden cursor-pointer transition-transform duration-500 ${
            showingBalance ? "translate-y-10" : ""
          }`}
          style={{
            background: "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            boxShadow: "0 6px 25px rgba(0,0,0,0.6), 0 1px 0 rgba(0,0,0,0.4) inset",
          }}
        >
          {/* Bottom glow effect */}
          <div
            className="absolute bottom-2 left-2.5 right-2.5 h-1 rounded-full blur-sm opacity-80"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(0, 200, 255, 0.15))",
            }}
          />

          {/* Card Content */}
          <div>
            {/* Brand Section */}
            <div className="flex items-center gap-2.5 mb-2">
              <div
                className="w-12 h-8 rounded-2xl flex justify-center items-center font-bold text-sm text-white/90"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
                  boxShadow: "inset 0 2px 5px rgba(0,0,0,0.4)",
                }}
              >
                Sroute
              </div>
            </div>

            {/* Card Number */}
            <div className="font-mono text-base letter-spacing-2 text-white/90 mb-2">{cardNumber}</div>

            {/* Meta Row */}
            <div className="flex justify-between items-center gap-2">
              <div className="flex flex-col gap-0.5">
                <small className="text-white/60 text-xs">Card Holder</small>
                <div className="text-white/90 text-xs font-semibold">James Green</div>
              </div>
              <div className="flex flex-col gap-0.5">
                <small className="text-white/60 text-xs">VALID THRU</small>
                <div className="text-white/90 text-xs font-semibold">08/29</div>
              </div>
              <div className="flex flex-col gap-0.5">
                <small className="text-white/60 text-xs">CVV</small>
                <div className="text-white/90 text-xs font-semibold">{cardCVV}</div>
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="text-white/60 text-xs text-left">Virtual debit card demo — glass style.</div>

          {/* Mastercard Circles */}
          <div className="absolute bottom-3.5 right-3.5 flex items-center gap-1" aria-hidden="true">
            <div
              className="w-5 h-5 rounded-full"
              style={{
                background: "radial-gradient(circle at 30% 30%, #ff7a00, #ff3b00)",
                transform: "translateX(1px)",
              }}
            />
            <div
              className="w-5 h-5 rounded-full"
              style={{
                background: "radial-gradient(circle at 70% 70%, #ffd400, #ffbf00)",
                transform: "translateX(-1px)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Toggle Button */}
      <button
        onClick={handleToggleDetails}
        className="mt-12 px-4.5 py-2.5 bg-white/8 border border-white/10 text-white/90 rounded-2.5 text-sm cursor-pointer backdrop-blur-2xl transition-all duration-300 hover:bg-white/15"
      >
        {showDetails ? "Hide Details" : "Show Details"}
      </button>
    </div>
  )
}
