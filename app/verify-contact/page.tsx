"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"

export default function VerifyContactPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isLoading, setIsLoading] = useState(false)
  const [contactMethod, setContactMethod] = useState("email")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const returnPath = searchParams.get("from") || "signup"
  const passedContact = searchParams.get("contact") || ""
  const passedName = searchParams.get("name") || ""

  const handleSendOTP = async () => {
    setIsLoading(true)

    try {
      const response = await fetch("/api/auth/send-telegram-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: contactMethod === "email" ? email : "",
          phone: contactMethod === "phone" ? phone : "",
          name: passedName,
        }),
      })

      if (!response.ok) {
        setIsLoading(false)
        alert("Failed to send OTP. Please try again.")
        return
      }

      await new Promise((resolve) => setTimeout(resolve, 1500))
      router.push(
        `/otp?from=${returnPath}&contact=${encodeURIComponent(contactMethod === "email" ? email : phone)}&name=${encodeURIComponent(passedName)}`,
      )
    } catch (error) {
      console.error("[v0] Send OTP error:", error)
      setIsLoading(false)
      alert("Failed to send OTP. Please try again.")
    }
  }

  useEffect(() => {
    if (passedContact) {
      const autoSend = async () => {
        setIsLoading(true)
        await new Promise((resolve) => setTimeout(resolve, 1500))
        router.push(
          `/otp?from=${returnPath}&contact=${encodeURIComponent(passedContact)}&name=${encodeURIComponent(passedName)}`,
        )
      }
      autoSend()
    }
  }, [passedContact, passedName, returnPath, router])

  if (passedContact && isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-lg text-muted-foreground">Sending OTP...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="p-6 flex items-center border-b border-border">
        <Link
          href={returnPath === "login" ? "/login" : "/signup"}
          className="p-2 hover:bg-muted rounded-full transition-all duration-200"
        >
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div className="ml-4">
          <h1 className="text-lg font-bold">
            <span className="font-bold">Sroute</span>
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold mb-4">Verify your contact</h2>
            <p className="text-lg text-muted-foreground">We'll send you a one-time password to verify your identity</p>
          </div>

          {/* Contact Method Toggle */}
          <div className="flex gap-2 mb-6 p-1 bg-muted rounded-xl">
            <button
              onClick={() => setContactMethod("email")}
              className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
                contactMethod === "email"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Email
            </button>
            <button
              onClick={() => setContactMethod("phone")}
              className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
                contactMethod === "phone"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Phone
            </button>
          </div>

          <div className="space-y-4">
            {contactMethod === "email" ? (
              <div>
                <Label className="text-sm mb-2 block">Email address</Label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-14 text-lg rounded-xl"
                  placeholder="your.email@example.com"
                />
              </div>
            ) : (
              <div>
                <Label className="text-sm mb-2 block">Phone number</Label>
                <Input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="h-14 text-lg rounded-xl"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            )}

            <Button
              onClick={handleSendOTP}
              disabled={isLoading || (contactMethod === "email" ? !email : !phone)}
              className="w-full h-14 bg-foreground text-background hover:bg-foreground/90 text-lg font-semibold rounded-full mt-8"
            >
              {isLoading ? "Sending..." : "Send OTP"}
            </Button>
          </div>

          <p className="text-sm text-muted-foreground text-center mt-6">
            By continuing, you agree to receive a one-time password via {contactMethod === "email" ? "email" : "SMS"}
          </p>
        </div>
      </div>
    </div>
  )
}
