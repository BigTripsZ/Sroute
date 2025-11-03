"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Zap, Shield, Globe, Heart, Award, Users } from "lucide-react"
import Link from "next/link"
import { GeometricCubes } from "@/components/geometric-cubes"

export default function AboutPage() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Instant transfers and real-time notifications",
    },
    {
      icon: Shield,
      title: "Bank-Grade Security",
      description: "Advanced encryption and fraud protection",
    },
    {
      icon: Globe,
      title: "Global Access",
      description: "Send money anywhere in the world",
    },
  ]

  const stats = [
    { icon: Users, value: "2M+", label: "Active Users" },
    { icon: Globe, value: "150+", label: "Countries" },
    { icon: Award, value: "99.9%", label: "Uptime" },
    { icon: Heart, value: "4.9", label: "App Rating" },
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
          <h1 className="text-lg font-bold text-foreground">About</h1>
          <p className="text-sm text-muted-foreground">Cubes Wallet</p>
        </div>
        <div className="w-10" />
      </div>

      <div className="px-6 pb-24">
        {/* Hero Section */}
        <Card
          className={`neumorphic mb-6 transition-all duration-1000 delay-200 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <CardContent className="p-6 text-center">
            <div className="w-32 h-32 mx-auto mb-4">
              <GeometricCubes />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Cubes Wallet</h2>
            <p className="text-lg text-primary font-medium mb-2">Modern Digital Banking</p>
            <p className="text-muted-foreground leading-relaxed">
              Revolutionizing the way you manage money with cutting-edge technology, intuitive design, and
              uncompromising security.
            </p>
          </CardContent>
        </Card>

        {/* Features */}
        <div className="grid gap-4 mb-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className={`neumorphic hover-lift transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${400 + index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-1">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Stats */}
        <Card
          className={`neumorphic mb-6 transition-all duration-1000 delay-700 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4 text-center">Trusted Worldwide</h3>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div key={index} className="text-center">
                    <Icon className="w-6 h-6 text-primary mx-auto mb-2" />
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Mission */}
        <Card
          className={`neumorphic mb-6 transition-all duration-1000 delay-900 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              To democratize financial services by making banking simple, accessible, and secure for everyone. We
              believe that managing money should be effortless, transparent, and empowering.
            </p>
            <p className="text-sm text-primary font-medium italic">
              "Your Money, Simplified" - More than just a tagline, it's our commitment to you.
            </p>
          </CardContent>
        </Card>

        {/* Contact */}
        <Card
          className={`neumorphic transition-all duration-1000 delay-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <CardContent className="p-6 text-center">
            <h3 className="text-lg font-semibold text-foreground mb-2">Get in Touch</h3>
            <p className="text-muted-foreground mb-4">Have questions or feedback? We'd love to hear from you.</p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 neumorphic-inset hover-lift transition-all-300 bg-transparent"
              >
                Support
              </Button>
              <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:scale-105 active:scale-95">
                Contact Us
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
