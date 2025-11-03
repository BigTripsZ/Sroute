import { type NextRequest, NextResponse } from "next/server"

let notificationStore: any[] = []

export async function POST(request: NextRequest) {
  try {
    const { message, title, type } = await request.json()

    notificationStore.push({
      title: title || "Important Notice!",
      message,
      type: type || "telegram",
      timestamp: new Date(),
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Notification API error:", error)
    return NextResponse.json({ error: "Failed to create notification" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const notifications = notificationStore
    notificationStore = [] // Clear after retrieval

    return NextResponse.json({ notifications })
  } catch (error) {
    console.error("[v0] Notification retrieval error:", error)
    return NextResponse.json({ error: "Failed to retrieve notifications" }, { status: 500 })
  }
}
