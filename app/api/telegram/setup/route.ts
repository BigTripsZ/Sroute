import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const telegramToken = process.env.TELEGRAM_BOT_TOKEN
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"

    if (!telegramToken) {
      return NextResponse.json({ error: "Bot token not configured" }, { status: 500 })
    }

    const webhookUrl = `${appUrl}/api/telegram/webhook`

    // Call Telegram's setWebhook API
    const response = await fetch(`https://api.telegram.org/bot${telegramToken}/setWebhook`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: webhookUrl,
        allowed_updates: ["message"],
      }),
    })

    const result = await response.json()

    if (!result.ok) {
      return NextResponse.json({ error: result.description || "Failed to set webhook" }, { status: 400 })
    }

    // Get webhook info
    const infoResponse = await fetch(`https://api.telegram.org/bot${telegramToken}/getWebhookInfo`)
    const webhookInfo = await infoResponse.json()

    return NextResponse.json({
      success: true,
      message: "Webhook registered successfully",
      webhook: webhookInfo.result,
    })
  } catch (error) {
    console.error("[v0] Webhook setup error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const telegramToken = process.env.TELEGRAM_BOT_TOKEN

    if (!telegramToken) {
      return NextResponse.json({ error: "Bot token not configured" }, { status: 500 })
    }

    // Get current webhook info
    const response = await fetch(`https://api.telegram.org/bot${telegramToken}/getWebhookInfo`)
    const result = await response.json()

    if (!result.ok) {
      return NextResponse.json({ error: "Failed to get webhook info" }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      webhook: result.result,
    })
  } catch (error) {
    console.error("[v0] Webhook info error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
