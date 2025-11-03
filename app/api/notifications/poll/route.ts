import { type NextRequest, NextResponse } from "next/server"

// Since we can't import between route files, we'll use a simple in-memory store
// that gets populated by the main route
let pollStore: any[] = []

export async function GET(request: NextRequest) {
  try {
    const notifications = pollStore
    pollStore = []

    return NextResponse.json({ notifications })
  } catch (error) {
    console.error("[v0] Notification poll error:", error)
    return NextResponse.json({ error: "Failed to poll notifications" }, { status: 500 })
  }
}

export function addToPollStore(notification: any) {
  pollStore.push(notification)
}
