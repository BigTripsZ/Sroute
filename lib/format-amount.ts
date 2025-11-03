export function formatAmount(value: string | number): string {
  // Convert to string if number
  let str = String(value)

  // Remove any non-digit and non-decimal characters
  str = str.replace(/[^\d.]/g, "")

  // Ensure only one decimal point
  const parts = str.split(".")
  if (parts.length > 2) {
    str = parts[0] + "." + parts.slice(1).join("")
  }

  // Split into integer and decimal parts
  const [integerPart, decimalPart] = str.split(".")

  // Add commas to integer part
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",")

  // Combine with decimal part (max 2 decimal places)
  if (decimalPart !== undefined) {
    return formattedInteger + "." + decimalPart.slice(0, 2)
  }

  return formattedInteger
}

// Get numeric value from formatted string
export function getNumericValue(formatted: string): number {
  return Number.parseFloat(formatted.replace(/,/g, ""))
}
