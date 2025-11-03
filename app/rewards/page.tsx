"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Gift, Star, Zap } from "lucide-react"
import Link from "next/link"

export default function RewardsPage() {
  const rewardTiers = [
    {
      name: "Bronze",
      icon: "🥉",
      cashback: "1%",
      perks: ["Basic cashback", "Monthly statements", "24/7 support"],
      color: "from-orange-900 to-orange-700",
    },
    {
      name: "Silver",
      icon: "🥈",
      cashback: "2%",
      perks: ["Enhanced cashback", "Priority support", "No foreign transaction fees", "Travel insurance"],
      color: "from-gray-400 to-gray-600",
    },
    {
      name: "Gold",
      icon: "🥇",
      cashback: "3%",
      perks: [
        "Premium cashback",
        "Concierge service",
        "Airport lounge access",
        "Extended warranty",
        "Purchase protection",
      ],
      color: "from-yellow-600 to-yellow-800",
    },
  ]

  const categories = [
    { name: "Dining", cashback: "5%", icon: "🍽️" },
    { name: "Gas", cashback: "4%", icon: "⛽" },
    { name: "Groceries", cashback: "3%", icon: "🛒" },
    { name: "Travel", cashback: "3%", icon: "✈️" },
    { name: "Shopping", cashback: "2%", icon: "🛍️" },
    { name: "Everything Else", cashback: "1%", icon: "💳" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="p-6 flex items-center border-b border-border">
        <Link href="/landing" className="p-2 hover:bg-muted rounded-full transition-all duration-200">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div className="ml-4">
          <h1 className="text-lg font-bold text-foreground">Rewards Program</h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-6">
            <Gift className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-5xl font-bold text-foreground mb-4">Earn More with Every Purchase</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get rewarded for your everyday spending with our tiered cashback program
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {rewardTiers.map((tier, index) => (
            <Card key={index} className="neumorphic hover-lift transition-all-300 overflow-hidden">
              <div className={`h-2 bg-gradient-to-r ${tier.color}`} />
              <CardContent className="p-8 text-center">
                <div className="text-6xl mb-4">{tier.icon}</div>
                <h3 className="text-2xl font-bold text-foreground mb-2">{tier.name}</h3>
                <div className="text-4xl font-extrabold text-primary mb-6">{tier.cashback}</div>
                <p className="text-sm text-muted-foreground mb-6">Cashback on all purchases</p>
                <ul className="space-y-3 text-left mb-8">
                  {tier.perks.map((perk, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Star className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground">{perk}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-primary hover:bg-primary/90">Choose {tier.name}</Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Bonus Categories</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <Card key={index} className="neumorphic hover-lift transition-all-300">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">{category.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground">{category.name}</h3>
                      <p className="text-2xl font-bold text-primary">{category.cashback}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card className="neumorphic bg-gradient-to-br from-primary/10 to-accent/10">
          <CardContent className="p-12 text-center">
            <Zap className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-foreground mb-4">Start Earning Today</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of users who are already earning cashback on every purchase. No annual fees, no hidden
              charges.
            </p>
            <Link href="/signup">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
                Get Started Now
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
