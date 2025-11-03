import { type NextRequest, NextResponse } from "next/server"

// Get device info from user agent
function getDeviceInfo(userAgent: string): string {
  if (userAgent.includes("iPhone") || userAgent.includes("iPad")) return "iOS"
  if (userAgent.includes("Android")) return "Android"
  if (userAgent.includes("Windows")) return "Windows"
  if (userAgent.includes("Mac")) return "macOS"
  if (userAgent.includes("Linux")) return "Linux"
  return "Unknown Device"
}

// Get IP address from request
function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for")
  return forwarded ? forwarded.split(",")[0].trim() : request.headers.get("x-real-ip") || "Unknown IP"
}

export async function POST(request: NextRequest) {
  try {
    const { name, ip, location, browser, os } = await request.json()
    const userAgent = request.headers.get("user-agent") || "Unknown"

    const telegramBotToken = process.env.TELEGRAM_BOT_TOKEN
    const telegramChatId = process.env.TELEGRAM_CHAT_ID

    if (!telegramBotToken || !telegramChatId) {
      return NextResponse.json({ error: "Telegram configuration missing" }, { status: 500 })
    }

    const loginMessage = `✅ **New Device Login Detected**\n\n👤 User: ${name}\n🌐 IP Address: ${ip}\n📍 Location: ${location}\n🖥️ Browser: ${browser}\n💻 OS: ${os}\n⏰ Time: ${new Date().toLocaleString()}`

    const telegramResponse = await fetch(`https://api.telegram.org/bot${telegramBotToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: telegramChatId,
        text: loginMessage,
        parse_mode: "Markdown",
      }),
    })

    if (!telegramResponse.ok) {
      console.error("Telegram API error:", await telegramResponse.text())
      return NextResponse.json({ error: "Failed to send notification" }, { status: 500 })
    }

    return NextResponse.json({ success: true, message: "Login notification sent" })
  } catch (error) {
    console.error("Error sending notification:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
