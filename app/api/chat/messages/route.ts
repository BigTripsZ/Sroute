import { type NextRequest, NextResponse } from "next/server"

// In-memory store for messages (in production, use a database)
let messageStore: any[] = []

export async function GET(request: NextRequest) {
  try {
    const telegramToken = process.env.TELEGRAM_BOT_TOKEN

    if (!telegramToken) {
      return NextResponse.json({ messages: [] })
    }

    const url = `https://api.telegram.org/bot${telegramToken}/getUpdates`

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        limit: 10,
        allowed_updates: ["message"],
      }),
    })

    if (!response.ok) {
      return NextResponse.json({ messages: [] })
    }

    const data = await response.json()

    if (data.ok && data.result) {
      const newMessages = data.result
        .filter((update: any) => update.message && update.message.text)
        .filter((update: any) => {
          const text = update.message.text
          if (text.startsWith("/")) return false
          if (text.toLowerCase().includes("bhhhh") || text.toLowerCase().includes("how to the main settings")) {
            return false
          }
          return true
        })
        .map((update: any) => ({
          id: `tg-${update.update_id}`,
          text: update.message.text,
          timestamp: new Date(update.message.date * 1000),
        }))

      // Filter out messages we've already seen
      const existingIds = new Set(messageStore.map((m) => m.id))
      const uniqueMessages = newMessages.filter((m: any) => !existingIds.has(m.id))

      if (uniqueMessages.length > 0) {
        messageStore = [...messageStore, ...uniqueMessages].slice(-50)
      }
    }

    return NextResponse.json({ messages: messageStore })
  } catch (error) {
    return NextResponse.json({ messages: messageStore })
  }
}
