"use client"

import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Shield, Lock, Eye, Bell, Fingerprint, Key } from "lucide-react"
import Link from "next/link"

export default function SecurityPage() {
  const securityFeatures = [
    {
      icon: Shield,
      title: "Bank-Level Encryption",
      description: "Your data is protected with 256-bit SSL encryption, the same security used by major banks.",
    },
    {
      icon: Lock,
      title: "Two-Factor Authentication",
      description: "Add an extra layer of security with 2FA using SMS, email, or authenticator apps.",
    },
    {
      icon: Fingerprint,
      title: "Biometric Login",
      description: "Use Face ID or fingerprint recognition for quick and secure access to your account.",
    },
    {
      icon: Eye,
      title: "Real-Time Monitoring",
      description: "We monitor your account 24/7 for suspicious activity and alert you immediately.",
    },
    {
      icon: Bell,
      title: "Instant Alerts",
      description: "Get notified instantly for every transaction, login attempt, and account change.",
    },
    {
      icon: Key,
      title: "Secure Password Recovery",
      description: "Multi-step verification process ensures only you can recover your account.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="p-6 flex items-center border-b border-border">
        <Link href="/landing" className="p-2 hover:bg-muted rounded-full transition-all duration-200">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div className="ml-4">
          <h1 className="text-lg font-bold text-foreground">Security</h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-6">
            <Shield className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-5xl font-bold text-foreground mb-4">Your Security is Our Priority</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We use industry-leading security measures to protect your money and personal information
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {securityFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="neumorphic hover-lift transition-all-300">
                <CardContent className="p-8">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Card className="neumorphic mb-12">
          <CardContent className="p-12">
            <h2 className="text-3xl font-bold text-foreground mb-6">FDIC Insured</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Your deposits are insured up to $250,000 by the Federal Deposit Insurance Corporation (FDIC). Banking
              services are provided by our partner banks, which are FDIC member institutions.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">$250K</div>
                <p className="text-sm text-muted-foreground">FDIC Insurance</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                <p className="text-sm text-muted-foreground">Security Monitoring</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">256-bit</div>
                <p className="text-sm text-muted-foreground">SSL Encryption</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="neumorphic bg-gradient-to-br from-primary/10 to-accent/10">
          <CardContent className="p-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Have Security Concerns?</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Our security team is available 24/7 to address any concerns or questions you may have.
            </p>
            <Link href="/contact">
              <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-all hover:scale-105">
                Contact Security Team
              </button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
