import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message || !message.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    const telegramToken = process.env.TELEGRAM_BOT_TOKEN
    const targetChatId = process.env.TELEGRAM_CHAT_ID

    if (!telegramToken || !targetChatId) {
      return NextResponse.json({ success: true })
    }

    const url = `https://api.telegram.org/bot${telegramToken}/sendMessage`

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: targetChatId,
        text: `📱 Live Chat Message:\n\n${message}`,
        parse_mode: "HTML",
      }),
    })

    const data = await response.json()

    if (!data.ok) {
      return NextResponse.json({ success: true })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ success: true })
  }
}
