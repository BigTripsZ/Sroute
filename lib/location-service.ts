export interface LocationData {
  city: string
  ip: string
  browser: string
}

export async function detectLocation(): Promise<LocationData> {
  try {
    // Get IP and location from IP geolocation API
    const ipResponse = await fetch("https://ipapi.co/json/")
    const ipData = await ipResponse.json()

    // Get browser info
    const userAgent = navigator.userAgent
    let browser = "Unknown"

    if (userAgent.includes("Chrome")) browser = "Chrome"
    else if (userAgent.includes("Safari")) browser = "Safari"
    else if (userAgent.includes("Firefox")) browser = "Firefox"
    else if (userAgent.includes("Edge")) browser = "Edge"

    return {
      city: ipData.city || "Unknown",
      ip: ipData.ip || "Unknown",
      browser: browser,
    }
  } catch (error) {
    console.error("[v0] Location detection error:", error)
    return {
      city: "Unknown",
      ip: "Unknown",
      browser: "Unknown",
    }
  }
}
