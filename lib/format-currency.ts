export function formatCurrency(amount: number | string, currencySymbol = "$"): string {
  const numAmount = typeof amount === "string" ? Number.parseFloat(amount.replace(/[^0-9.-]/g, "")) : amount
  const formatted = Math.abs(numAmount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const sign = numAmount < 0 ? "-" : numAmount > 0 ? "+" : ""
  return `${sign}${currencySymbol}${formatted}`
}

export function stripCurrency(amountString: string): number {
  return Number.parseFloat(amountString.replace(/[^0-9.-]/g, ""))
}
