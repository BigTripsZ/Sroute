"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useNotifications } from "@/lib/notifications-context"
import { getDeviceInfo } from "@/lib/device-info"

export default function OTPPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { addNotification } = useNotifications()
  const [otp, setOtp] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [isError, setIsError] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [timer, setTimer] = useState(180)
  const [canResend, setCanResend] = useState(false)
  const [deviceInfo, setDeviceInfo] = useState<{ ip: string; location: string } | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [router])

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            setCanResend(true)
            setIsError(true)
            setErrorMessage("OTP expired. Please request a new one.")
            return 0
          }
          return prev - 1
        })
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [timer])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleVerify = async () => {
    if (otp.length !== 4) return

    setIsLoading(true)
    setIsError(false)
    setErrorMessage("")

    try {
      const verifyResponse = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ otp }),
        credentials: "include",
      })

      const verifyData = await verifyResponse.json()

      if (!verifyResponse.ok) {
        setIsLoading(false)
        setIsError(true)
        setErrorMessage(verifyData.message || "Incorrect OTP. Please try again.")
        return
      }

      setTimeout(() => {
        setIsSuccess(true)
      }, 2400)

      const info = await getDeviceInfo()
      setDeviceInfo({ ip: info.ip, location: info.location })

      await fetch("/api/auth/send-login-notification", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: userName,
          ip: info.ip,
          location: info.location,
          browser: info.browser,
          os: info.os,
        }),
        credentials: "include",
      })

      setTimeout(() => {
        router.push("/dashboard")
      }, 4400)
    } catch (error) {
      setIsLoading(false)
      setIsError(true)
      setErrorMessage("An error occurred. Please try again.")
    }
  }

  const handleResend = async () => {
    if (!canResend) return

    setCanResend(false)
    setTimer(180)
    setOtp("")
    setIsLoading(true)
    setIsError(false)
    setErrorMessage("")

    try {
      const response = await fetch("/api/auth/send-telegram-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: contactInfo.includes("@") ? contactInfo : "",
          phone: !contactInfo.includes("@") ? contactInfo : "",
          name: userName,
        }),
        credentials: "include",
      })

      if (!response.ok) {
        setCanResend(true)
        setTimer(0)
      }
    } catch (error) {
      setCanResend(true)
      setTimer(0)
    } finally {
      setIsLoading(false)
    }
  }

  const returnPath = searchParams.get("from") || "signup"
  const contactInfo = searchParams.get("contact") || "your email or phone"
  const userName = searchParams.get("name") || "there"

  if (!isLoaded) {
    return null
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="p-6 flex items-center border-b border-border">
        <Link href="/verify-contact" className="p-2 hover:bg-muted rounded-full transition-all duration-200">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div className="ml-4">
          <h1 className="text-lg font-bold">
            <span className="font-raobla">Sroute</span>
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-md text-center">
          <h1 className="text-4xl font-bold mb-2">Verify it's you {userName}</h1>
          <p className="text-lg text-muted-foreground mb-12">
            Enter the OTP being sent to <span className="font-semibold text-foreground">{contactInfo}</span>
          </p>

          {/* OTP Input - Centered alignment */}
          <div className="mb-8 flex justify-center">
            <div>
              <label className="block text-left text-sm text-muted-foreground mb-3">Enter OTP</label>
              <InputOTP maxLength={4} value={otp} onChange={setOtp}>
                <InputOTPGroup className="gap-3">
                  <InputOTPSlot index={0} className="w-14 h-14 text-2xl bg-card border-2 border-border rounded-xl" />
                  <InputOTPSlot index={1} className="w-14 h-14 text-2xl bg-card border-2 border-border rounded-xl" />
                  <InputOTPSlot index={2} className="w-14 h-14 text-2xl bg-card border-2 border-border rounded-xl" />
                  <InputOTPSlot index={3} className="w-14 h-14 text-2xl bg-card border-2 border-border rounded-xl" />
                </InputOTPGroup>
              </InputOTP>
            </div>
          </div>

          <div className="flex justify-center mb-8">
            <div className="w-56 flex flex-col items-center">
              <Button
                onClick={handleVerify}
                disabled={otp.length !== 4 || isLoading || isError}
                className={`
                  relative flex items-center justify-center h-14 px-6
                  font-semibold text-base
                  border border-foreground rounded-lg
                  cursor-pointer overflow-hidden
                  transition-all duration-500
                  ${isError ? "w-56 bg-red-500/20 border-red-500 text-red-500 hover:bg-red-500/30" : isLoading ? "w-14 rounded-full bg-primary text-background" : "w-56 bg-background text-foreground hover:bg-primary hover:text-background"}
                  ${isSuccess ? "bg-background border-green-500" : ""}
                  disabled:cursor-default disabled:opacity-50
                `}
                style={{
                  boxShadow: isError
                    ? "0 4px 6px -1px rgb(239 68 68 / 0.2)"
                    : "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
                  transitionTimingFunction: "cubic-bezier(0.68, -0.55, 0.27, 1.55)",
                }}
              >
                <span
                  className={`transition-opacity duration-300 ${isLoading || isSuccess ? "opacity-0" : "opacity-100"}`}
                >
                  {isError ? "ERROR" : "VERIFY"}
                </span>

                {/* Icons container */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Lock Icon */}
                  <svg
                    className={`absolute w-8 h-8 stroke-background fill-none transition-opacity duration-300 ${isLoading && !isSuccess ? "opacity-100" : "opacity-0"}`}
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="5" y="11" width="14" height="10" rx="2" ry="2" />
                    <path
                      className={isLoading ? "animate-open-lock" : ""}
                      d="M7 11V7a5 5 0 0 1 10 0v4"
                      style={{ transformOrigin: "9px 10px" }}
                    />
                    <circle cx="12" cy="16" r="1" fill="currentColor" stroke="none" />
                  </svg>

                  {/* Key Icon */}
                  <svg
                    className={`absolute w-8 h-8 stroke-background fill-none transition-opacity duration-300 ${isLoading && !isSuccess ? "opacity-100 animate-slide-key" : "opacity-0"}`}
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
                  </svg>

                  {/* Checkmark Icon */}
                  <svg
                    className={`absolute w-8 h-8 fill-none transition-opacity duration-300 ${isSuccess ? "opacity-100" : "opacity-0"}`}
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ stroke: "rgb(16, 185, 129)" }}
                  >
                    <path
                      className={isSuccess ? "animate-draw-checkmark" : ""}
                      d="M4 12L9 17L20 6"
                      style={{
                        strokeDasharray: 48,
                        strokeDashoffset: isSuccess ? 0 : 48,
                      }}
                    />
                  </svg>
                </div>
              </Button>

              {isError && <p className="text-red-500 text-sm mt-3 font-medium">{errorMessage}</p>}
            </div>
          </div>

          {/* Timer */}
          <div className="mb-6">
            <div className="relative w-20 h-20 mx-auto">
              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="36" stroke="hsl(var(--muted))" strokeWidth="4" fill="none" />
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  stroke="hsl(var(--primary))"
                  strokeWidth="4"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 36}`}
                  strokeDashoffset={`${2 * Math.PI * 36 * (1 - timer / 180)}`}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-semibold">{formatTime(timer)}</span>
              </div>
            </div>
          </div>

          {/* Resend */}
          <p className="text-muted-foreground">
            {"Didn't receive yet? "}
            <button
              onClick={handleResend}
              disabled={!canResend}
              className={`font-semibold ${
                canResend ? "text-primary hover:underline" : "text-muted-foreground/50 cursor-not-allowed"
              }`}
            >
              Resend OTP
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
