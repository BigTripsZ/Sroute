import { type NextRequest, NextResponse } from "next/server"

// In-memory storage for chat messages (in production, use a database)
let chatMessages: any[] = []

export async function POST(request: NextRequest) {
  try {
    const message = await request.json()

    // Store the message
    chatMessages.push({
      ...message,
      id: message.id || `msg-${Date.now()}`,
      timestamp: new Date(message.timestamp),
    })

    // Keep only last 100 messages
    if (chatMessages.length > 100) {
      chatMessages = chatMessages.slice(-100)
    }

    return NextResponse.json({ ok: true, message: "Message stored" })
  } catch (error) {
    console.error("[v0] Error storing chat message:", error)
    return NextResponse.json({ error: "Failed to store message" }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({ messages: chatMessages })
}
