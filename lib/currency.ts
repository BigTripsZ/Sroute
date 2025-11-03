// Currency mapping based on country
export const COUNTRY_CURRENCY_MAP: Record<string, { symbol: string; code: string }> = {
  // US & Territories
  US: { symbol: "$", code: "USD" },
  VI: { symbol: "$", code: "USD" },
  GU: { symbol: "$", code: "USD" },
  AS: { symbol: "$", code: "USD" },
  MP: { symbol: "$", code: "USD" },

  // UK & British Territories
  GB: { symbol: "£", code: "GBP" },
  GI: { symbol: "£", code: "GBP" },
  FK: { symbol: "£", code: "GBP" },
  GS: { symbol: "£", code: "GBP" },
  IM: { symbol: "£", code: "GBP" },
  JE: { symbol: "£", code: "GBP" },
  GG: { symbol: "£", code: "GBP" },

  // Europe - Euro
  AT: { symbol: "€", code: "EUR" },
  BE: { symbol: "€", code: "EUR" },
  CY: { symbol: "€", code: "EUR" },
  DE: { symbol: "€", code: "EUR" },
  EE: { symbol: "€", code: "EUR" },
  ES: { symbol: "€", code: "EUR" },
  FR: { symbol: "€", code: "EUR" },
  GR: { symbol: "€", code: "EUR" },
  IE: { symbol: "€", code: "EUR" },
  IT: { symbol: "€", code: "EUR" },
  LT: { symbol: "€", code: "EUR" },
  LU: { symbol: "€", code: "EUR" },
  LV: { symbol: "€", code: "EUR" },
  MT: { symbol: "€", code: "EUR" },
  NL: { symbol: "€", code: "EUR" },
  PL: { symbol: "€", code: "EUR" },
  PT: { symbol: "€", code: "EUR" },
  SI: { symbol: "€", code: "EUR" },
  SK: { symbol: "€", code: "EUR" },
  SM: { symbol: "€", code: "EUR" },
  VA: { symbol: "€", code: "EUR" },
  FI: { symbol: "€", code: "EUR" },
  HR: { symbol: "€", code: "EUR" },

  // Default fallback
  DEFAULT: { symbol: "$", code: "USD" },
}

export interface CurrencyContextType {
  symbol: string
  code: string
  countryCode: string
  loading: boolean
}

export const getDefaultCurrency = (): CurrencyContextType => ({
  symbol: "$",
  code: "USD",
  countryCode: "US",
  loading: false,
})

export const getCurrencyFromCountry = (countryCode: string | null): CurrencyContextType => {
  if (!countryCode) {
    return {
      ...getDefaultCurrency(),
      loading: false,
    }
  }

  const currency = COUNTRY_CURRENCY_MAP[countryCode] || COUNTRY_CURRENCY_MAP.DEFAULT
  return {
    symbol: currency.symbol,
    code: currency.code,
    countryCode: countryCode || "US",
    loading: false,
  }
}
