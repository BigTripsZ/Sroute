"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { saveUserData, isAuthenticated } from "@/lib/auth"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    emailOrPhone: "",
    accountName: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  useEffect(() => {
    if (isAuthenticated()) {
      router.push("/dashboard")
      return
    }
    setIsLoaded(true)
  }, [router])

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isLoading) return

    setIsLoading(true)

    try {
      const response = await fetch("/api/auth/send-telegram-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.emailOrPhone,
          phone: formData.emailOrPhone,
          name: formData.accountName,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to send OTP")
      }

      setTimeout(() => {
        setIsSuccess(true)
      }, 2400)

      setTimeout(async () => {
        saveUserData({
          name: formData.accountName,
          email: formData.emailOrPhone,
        })

        router.push(
          "/otp?from=login&contact=" +
            encodeURIComponent(formData.emailOrPhone) +
            "&name=" +
            encodeURIComponent(formData.accountName),
        )
      }, 4400)
    } catch (error) {
      setIsLoading(false)
      setIsSuccess(false)
    }
  }

  const isFormValid = formData.emailOrPhone && formData.accountName

  if (!isLoaded) {
    return null
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div
        className={`flex items-center p-6 border-b border-border transition-all duration-800 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
      >
        <Link
          href="/landing"
          className="p-2 hover:bg-muted rounded-full transition-all duration-200 hover-lift active-press"
        >
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div className="ml-4">
          <h1 className="text-lg font-bold text-foreground">Sroute</h1>
          <p className="text-sm text-muted-foreground">Smart Route Banking</p>
        </div>
      </div>

      {/* Login Form */}
      <div className="flex-1 flex items-center justify-center px-6 pb-32 pt-12 md:pt-20 lg:pt-24">
        <Card
          className={`w-full max-w-sm mx-auto neumorphic border-0 bg-card rounded-2xl transition-all duration-1000 delay-200 ${isLoaded ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"}`}
        >
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl font-bold text-foreground">Welcome Back</CardTitle>
            <CardDescription className="text-muted-foreground">Sign in to access your account</CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email/Phone Field */}
              <div className="space-y-2">
                <Label htmlFor="emailOrPhone" className="text-sm font-medium text-foreground">
                  Email or Phone Number
                </Label>
                <Input
                  id="emailOrPhone"
                  type="text"
                  placeholder="Enter your email or phone"
                  value={formData.emailOrPhone}
                  onChange={(e) => handleInputChange("emailOrPhone", e.target.value)}
                  className="h-12 border-border focus:ring-primary focus:border-primary transition-all duration-200 hover:shadow-sm focus:shadow-md neumorphic-inset"
                  required
                />
              </div>

              {/* Account Name Field */}
              <div className="space-y-2">
                <Label htmlFor="accountName" className="text-sm font-medium text-foreground">
                  Account Name
                </Label>
                <Input
                  id="accountName"
                  type="text"
                  placeholder="Enter your account name"
                  value={formData.accountName}
                  onChange={(e) => handleInputChange("accountName", e.target.value)}
                  className="h-12 border-border focus:ring-primary focus:border-primary transition-all duration-200 hover:shadow-sm focus:shadow-md neumorphic-inset"
                  required
                />
              </div>

              {/* Login Button */}
              <Button
                type="submit"
                disabled={!isFormValid || isLoading}
                onClick={handleLogin}
                className="w-full h-14 bg-foreground hover:bg-foreground/90 text-background text-base font-semibold rounded-lg transition-all duration-200"
              >
                {isLoading ? "Logging in..." : "Login"}
              </Button>
            </form>

            {/* Footer */}
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                {"Don't have an account? "}
                <Link
                  href="/signup"
                  className="text-primary hover:text-primary/80 font-medium transition-colors hover:underline"
                >
                  Sign up
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="bg-background text-muted-foreground px-6 py-8 text-center text-sm leading-relaxed">
        <p>
          <span className="font-bold text-foreground">Sroute</span> is a financial technology company, not a bank.
          Banking services are provided by Coastal Community Bank or Lead Bank, Members FDIC.{" "}
          <span className="font-bold">Sroute</span> Later loans are powered by Klarna and issued by their lending
          partners. <span className="font-bold">Sroute</span> CashRewards Mastercard is issued by Synchrony Bank
          pursuant to a license by Mastercard International Incorporated. The <span className="font-bold">Sroute</span>{" "}
          Walmart Spend Card is issued by Synchrony Bank.
        </p>
      </div>
    </div>
  )
}
