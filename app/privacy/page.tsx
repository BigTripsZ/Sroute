"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Shield, Eye, Lock, Database } from "lucide-react"
import Link from "next/link"

export default function PrivacyPage() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const sections = [
    {
      icon: Shield,
      title: "Data Protection",
      content:
        "We use industry-standard encryption to protect your personal and financial information. Your data is encrypted both in transit and at rest using AES-256 encryption.",
    },
    {
      icon: Eye,
      title: "Information We Collect",
      content:
        "We collect information you provide directly, such as account details, transaction history, and communication preferences. We also collect device and usage information to improve our services.",
    },
    {
      icon: Lock,
      title: "How We Use Your Data",
      content:
        "Your information is used to provide banking services, prevent fraud, comply with legal requirements, and improve our products. We never sell your personal data to third parties.",
    },
    {
      icon: Database,
      title: "Data Storage",
      content:
        "Your data is stored securely in encrypted databases with regular backups. We retain your information only as long as necessary to provide services and comply with legal obligations.",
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
          <h1 className="text-lg font-bold text-foreground">Privacy Policy</h1>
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
            <h2 className="text-xl font-bold text-foreground mb-4">Your Privacy Matters</h2>
            <p className="text-muted-foreground leading-relaxed">
              At Cubes Wallet, we are committed to protecting your privacy and ensuring the security of your personal
              information. This policy explains how we collect, use, and safeguard your data.
            </p>
            <p className="text-sm text-muted-foreground mt-4">Last updated: December 2024</p>
          </CardContent>
        </Card>

        {/* Privacy Sections */}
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

        {/* Contact Section */}
        <Card
          className={`neumorphic mt-6 transition-all duration-1000 delay-800 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <CardContent className="p-6 text-center">
            <h3 className="text-lg font-semibold text-foreground mb-2">Questions About Privacy?</h3>
            <p className="text-muted-foreground mb-4">
              If you have any questions about this privacy policy, please contact our support team.
            </p>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:scale-105 active:scale-95">
              Contact Support
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
