export async function getDeviceInfo() {
  try {
    // Get IP and location from IP geolocation API
    const ipResponse = await fetch("https://ipapi.co/json/")
    const ipData = await ipResponse.json()

    const userAgent = navigator.userAgent
    let browser = "Unknown"
    let os = "Unknown"

    // Detect browser
    if (userAgent.includes("Chrome")) browser = "Chrome"
    else if (userAgent.includes("Safari")) browser = "Safari"
    else if (userAgent.includes("Firefox")) browser = "Firefox"
    else if (userAgent.includes("Edge")) browser = "Edge"

    // Detect OS
    if (userAgent.includes("Windows")) os = "Windows"
    else if (userAgent.includes("Mac")) os = "macOS"
    else if (userAgent.includes("Linux")) os = "Linux"
    else if (userAgent.includes("iPhone") || userAgent.includes("iPad")) os = "iOS"
    else if (userAgent.includes("Android")) os = "Android"

    return {
      ip: ipData.ip || "Unknown",
      location: `${ipData.city || "Unknown"}, ${ipData.country_name || "Unknown"}`,
      browser,
      os,
      timestamp: new Date().toLocaleString(),
    }
  } catch (error) {
    console.error("[v0] Error getting device info:", error)
    return {
      ip: "Unknown",
      location: "Unknown",
      browser: "Unknown",
      os: "Unknown",
      timestamp: new Date().toLocaleString(),
    }
  }
}
