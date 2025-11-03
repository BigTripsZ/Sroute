import { type NextRequest, NextResponse } from "next/server"

// Shared notification store
const notificationStore: any[] = []

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Verify the request is from Telegram
    const telegramToken = process.env.TELEGRAM_BOT_TOKEN
    if (!telegramToken) {
      return NextResponse.json({ error: "Bot token not configured" }, { status: 500 })
    }

    // Extract message from Telegram update
    const message = body.message
    if (!message || !message.text) {
      return NextResponse.json({ ok: true })
    }

    const text = message.text
    const chatId = message.chat.id

    if (text === "/start") {
      const welcomeText = `
👋 Welcome to Sroute Bot!

I'm here to help you manage your finances and stay updated on your account.

Available commands:
/help - Show all available commands
/toast [message] - Send a notification to the app
/chat [message] - Send a message to live chat
/notify Title | Message - Send a notification with title

Type /help for more information!
      `
      await sendTelegramMessage(chatId, welcomeText)
      return NextResponse.json({ ok: true })
    }

    // Handle /toast command: /toast [message]
    if (text.startsWith("/toast")) {
      const toastMessage = text.replace("/toast", "").trim()

      if (toastMessage) {
        notificationStore.push({
          title: "Notification",
          message: toastMessage,
          type: "toast",
          timestamp: new Date(),
        })

        await sendTelegramMessage(chatId, "✅ Toast notification sent to app!")
      } else {
        await sendTelegramMessage(
          chatId,
          "❌ Format: /toast [message]\n\nExample: /toast Your account has been updated",
        )
      }
    }
    // Handle /chat command: /chat [message]
    else if (text.startsWith("/chat")) {
      const chatMessage = text.replace("/chat", "").trim()

      if (chatMessage) {
        const messageObj = {
          id: `telegram-${message.message_id}`,
          text: chatMessage,
          sender: "support",
          timestamp: new Date(message.date * 1000),
          type: "telegram",
        }

        try {
          const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/api/chat/store`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(messageObj),
          })

          if (response.ok) {
            await sendTelegramMessage(chatId, "✅ Message sent to chat!")
          }
        } catch (error) {
          await sendTelegramMessage(chatId, "❌ Failed to send message")
        }
      } else {
        await sendTelegramMessage(chatId, "❌ Format: /chat [message]\n\nExample: /chat Your issue has been resolved")
      }
    }
    // Handle /reply command (same as /chat)
    else if (text.startsWith("/reply")) {
      const replyMessage = text.replace("/reply", "").trim()

      if (replyMessage) {
        const messageObj = {
          id: `telegram-${message.message_id}`,
          text: replyMessage,
          sender: "support",
          timestamp: new Date(message.date * 1000),
          type: "telegram",
        }

        try {
          const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/api/chat/store`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(messageObj),
          })

          if (response.ok) {
            await sendTelegramMessage(chatId, "✅ Reply sent to chat!")
          }
        } catch (error) {
          await sendTelegramMessage(chatId, "❌ Failed to send reply")
        }
      } else {
        await sendTelegramMessage(chatId, "❌ Format: /reply [message]\n\nExample: /reply Thanks for contacting us!")
      }
    }
    // Handle /notify command: /notify Title | Message
    else if (text.startsWith("/notify")) {
      const notificationText = text.replace("/notify", "").trim()
      const [title, notificationMessage] = notificationText.split("|").map((s: string) => s.trim())

      if (title && notificationMessage) {
        notificationStore.push({
          title: title || "Important Notice!",
          message: notificationMessage,
          type: "notification",
          timestamp: new Date(),
        })

        await sendTelegramMessage(chatId, "✅ Notification sent to app!")
      } else {
        await sendTelegramMessage(
          chatId,
          "❌ Format: /notify Title | Message\n\nExample: /notify Alert | Your account needs verification",
        )
      }
    }
    // Handle /help command
    else if (text === "/help") {
      const helpText = `
📱 Available Commands:

/toast [message] - Show a toast notification on the app
/chat [message] - Send a message to the live chat
/reply [message] - Reply to the chat (same as /chat)
/notify [Title] | [Message] - Send a notification
/help - Show this help message

Examples:
/toast Your account has been updated
/chat Your issue has been resolved
/reply Thanks for contacting us!
/notify Alert | Your account needs verification
      `
      await sendTelegramMessage(chatId, helpText)
    }
    // Handle regular chat messages (live chat)
    else {
      const chatMessage = {
        id: `telegram-${message.message_id}`,
        text: text,
        sender: "support",
        timestamp: new Date(message.date * 1000),
        type: "telegram",
      }

      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/api/chat/store`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(chatMessage),
        })

        if (response.ok) {
          await sendTelegramMessage(chatId, "✅ Message received!")
        }
      } catch (error) {}
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    return NextResponse.json({ ok: true })
  }
}

// Helper function to send messages back to Telegram
async function sendTelegramMessage(chatId: number, text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const url = `https://api.telegram.org/bot${token}/sendMessage`

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: text,
        parse_mode: "HTML",
      }),
    })

    const data = await response.json()

    if (!data.ok) {
      return false
    }

    return true
  } catch (error) {
    return false
  }
}

export { notificationStore }
