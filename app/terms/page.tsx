"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, FileText, Users, CreditCard, AlertTriangle } from "lucide-react"
import Link from "next/link"

export default function TermsPage() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const sections = [
    {
      icon: FileText,
      title: "Account Terms",
      content:
        "By creating a Cubes Wallet account, you agree to provide accurate information and maintain the security of your account credentials. You are responsible for all activities under your account.",
    },
    {
      icon: CreditCard,
      title: "Financial Services",
      content:
        "Cubes Wallet provides digital banking services including account management, transfers, and payment processing. All transactions are subject to verification and fraud prevention measures.",
    },
    {
      icon: Users,
      title: "User Responsibilities",
      content:
        "Users must comply with all applicable laws and regulations. You agree not to use our services for illegal activities, fraud, or any actions that could harm other users or our platform.",
    },
    {
      icon: AlertTriangle,
      title: "Limitations & Liability",
      content:
        "Our liability is limited to the extent permitted by law. We are not responsible for losses due to unauthorized access, technical failures, or circumstances beyond our reasonable control.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div
        className={`flex items-center justify-between p-6 transition-all duration-800 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
      >
        <Link
          href="/dashboard"
          className="p-2 hover:bg-muted rounded-full transition-all duration-200 hover-lift active-press"
        >
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div className="text-center">
          <h1 className="text-lg font-bold text-foreground">Terms of Service</h1>
          <p className="text-sm text-muted-foreground">Cubes Wallet</p>
        </div>
        <div className="w-10" />
      </div>

      <div className="px-6 pb-24">
        {/* Introduction */}
        <Card
          className={`neumorphic mb-6 transition-all duration-1000 delay-200 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <CardContent className="p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">Terms of Service</h2>
            <p className="text-muted-foreground leading-relaxed">
              Welcome to Cubes Wallet. These terms govern your use of our digital banking platform and services. By
              using our app, you agree to these terms and conditions.
            </p>
            <p className="text-sm text-muted-foreground mt-4">Effective Date: December 2024</p>
          </CardContent>
        </Card>

        {/* Terms Sections */}
        <div className="space-y-4">
          {sections.map((section, index) => {
            const Icon = section.icon
            return (
              <Card
                key={index}
                className={`neumorphic hover-lift transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${400 + index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">{section.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{section.content}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Agreement Section */}
        <Card
          className={`neumorphic mt-6 transition-all duration-1000 delay-800 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <CardContent className="p-6 text-center">
            <h3 className="text-lg font-semibold text-foreground mb-2">Agreement</h3>
            <p className="text-muted-foreground mb-4">
              By continuing to use Cubes Wallet, you acknowledge that you have read, understood, and agree to these
              terms.
            </p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 neumorphic-inset hover-lift transition-all-300 bg-transparent"
              >
                Download PDF
              </Button>
              <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:scale-105 active:scale-95">
                I Agree
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
