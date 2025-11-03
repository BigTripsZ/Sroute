"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import type { CurrencyContextType } from "@/lib/currency"
import { getCurrencyFromCountry, getDefaultCurrency } from "@/lib/currency"

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined)

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyContextType>(getDefaultCurrency())
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Try to get country from IP
    const getCountryFromIP = async () => {
      try {
        const response = await fetch("https://ipapi.co/json/")
        const data = await response.json()
        const countryCode = data.country_code || null
        setCurrency(getCurrencyFromCountry(countryCode))
        console.log("[v0] Detected country:", countryCode)
      } catch (error) {
        console.error("[v0] Error fetching country from IP:", error)
        setCurrency(getDefaultCurrency())
      }
    }

    getCountryFromIP()
  }, [])

  // Only render context after hydration
  if (!mounted) {
    return <>{children}</>
  }

  return <CurrencyContext.Provider value={currency}>{children}</CurrencyContext.Provider>
}

export function useCurrency() {
  const context = useContext(CurrencyContext)
  if (context === undefined) {
    return getDefaultCurrency()
  }
  return context
}
