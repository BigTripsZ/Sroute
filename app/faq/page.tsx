"use client"

import { useState } from "react"
import { ArrowLeft, ChevronDown } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const faqs = [
  {
    question: "What is Sroute?",
    answer:
      "Sroute is a financial technology company that provides modern digital banking services. We offer features like early pay, high-yield savings, cash back rewards, and more through our Cash and Cash+ accounts.",
  },
  {
    question: "How do I get started with Sroute?",
    answer:
      "Simply click the 'Join Sroute' button and create your account. You'll need to provide basic information and verify your identity. Once approved, you can start using your Sroute account immediately.",
  },
  {
    question: "What is Sroute Cash+?",
    answer:
      "Sroute Cash+ is our premium account tier that unlocks additional benefits like 3% cash back at Walmart or on gas, 3.35% APY on savings, up to $200 fee-free overdraft, and more. It's available when you meet certain deposit requirements.",
  },
  {
    question: "How does the 3% cash back work?",
    answer:
      "With Sroute Cash+, you can earn 3% cash back at Walmart or on gas purchases, on up to $150 spent per month. Cash back is earned as Sroute Rewards Points that can be redeemed for cash in your account.",
  },
  {
    question: "What is the 3.35% APY on Savings?",
    answer:
      "Sroute Cash+ accounts can earn 3.35% annual percentage yield (APY) on savings balances up to $250,000. This helps your money grow faster while you sleep.",
  },
  {
    question: "Are there any monthly fees?",
    answer:
      "No! Sroute has no monthly fees, no overdraft fees, and no minimum balance requirements. We believe banking should be accessible to everyone.",
  },
  {
    question: "How does early pay work?",
    answer:
      "With direct deposit, you can get your paycheck up to 2 days earlier than traditional banks. This is available to Sroute Cash accounts that meet certain deposit requirements.",
  },
  {
    question: "Is my money safe with Sroute?",
    answer:
      "Yes! While Sroute is a financial technology company, banking services are provided by Coastal Community Bank or Lead Bank, Members FDIC. Your deposits are FDIC-insured up to $250,000.",
  },
  {
    question: "What are Sroute Rewards?",
    answer:
      "Sroute Rewards is our points program where you earn points for shopping at select brands. You can redeem these points for cash back in your Sroute Cash account.",
  },
  {
    question: "How do I contact support?",
    answer:
      "You can reach us at (855) 830-6200 from 9AM - 9PM ET, 7 days a week. You can also chat with us 24/7 through the app, or email us at support@sroute.com.",
  },
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/landing" className="flex items-center gap-2">
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back to Home</span>
            </Link>
            <div className="flex items-center gap-2">
              <Image src="/sroute-logo-dark.png" alt="Sroute" width={32} height={32} />
              <span className="text-xl font-playwrite font-bold">Sroute</span>
            </div>
          </div>
        </div>
      </header>

      {/* FAQ Content */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-muted-foreground">
            Find answers to common questions about <span className="font-bold">Sroute</span>
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-lg overflow-hidden transition-all duration-200 hover:shadow-md"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors"
              >
                <span className="font-semibold text-lg pr-4 text-foreground">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 ${openIndex === index ? "rotate-180" : ""}`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-200 ${openIndex === index ? "max-h-96" : "max-h-0"}`}
              >
                <div className="px-6 pb-6 text-muted-foreground leading-relaxed">{faq.answer}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Still have questions?</p>
          <Link
            href="/landing"
            className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors"
          >
            Contact Support
          </Link>
        </div>
      </main>
    </div>
  )
}
