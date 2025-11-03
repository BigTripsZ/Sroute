import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { otp } = await request.json()

    const storedOtp = request.cookies.get("otp")?.value

    if (!storedOtp) {
      return NextResponse.json(
        {
          error: "OTP expired or not found. Please request a new one.",
          message: "OTP expired or not found. Please request a new one.",
        },
        { status: 400 },
      )
    }

    if (String(otp).trim() !== String(storedOtp).trim()) {
      return NextResponse.json(
        { error: "Incorrect OTP. Please try again.", message: "Incorrect OTP. Please try again." },
        { status: 400 },
      )
    }

    const response = NextResponse.json({ success: true, message: "OTP verified successfully" })

    response.cookies.set("otp", "", { maxAge: 0, path: "/" })

    return response
  } catch (error) {
    return NextResponse.json(
      { error: "Internal server error. Please try again.", message: "Internal server error. Please try again." },
      { status: 500 },
    )
  }
}
