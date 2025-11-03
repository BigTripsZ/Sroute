import { type NextRequest, NextResponse } from "next/server"

// Generate a random 4-digit OTP
function generateOTP(): string {
  return Math.floor(1000 + Math.random() * 9000).toString()
}

export async function POST(request: NextRequest) {
  try {
    const { email, phone, name } = await request.json()
    const contact = email || phone

    if (!contact) {
      return NextResponse.json({ error: "Email or phone required" }, { status: 400 })
    }

    const otp = generateOTP()
    const telegramBotToken = process.env.TELEGRAM_BOT_TOKEN
    const telegramChatId = process.env.TELEGRAM_CHAT_ID

    if (!telegramBotToken || !telegramChatId) {
      return NextResponse.json({ error: "Telegram configuration missing" }, { status: 500 })
    }

    const otpMessage = `🔐 **Login OTP**\n\nYour one-time password is: **${otp}**\n\nThis code expires in 3 minutes.`

    const telegramResponse = await fetch(`https://api.telegram.org/bot${telegramBotToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: telegramChatId,
        text: otpMessage,
        parse_mode: "Markdown",
      }),
    })

    if (!telegramResponse.ok) {
      return NextResponse.json({ error: "Failed to send OTP" }, { status: 500 })
    }

    const response = NextResponse.json({
      success: true,
      message: "OTP sent to Telegram",
      otp: otp,
    })

    response.cookies.set("otp", otp, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 180,
      path: "/",
    })

    return response
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
