"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Handshake, FileText, Monitor, Headset, MessageSquare, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const helpCategories = [
    {
      icon: <Handshake className="w-8 h-8 text-primary" />,
      title: "Resolution Center",
      description: "Fix transaction and account related issues",
    },
    {
      icon: <FileText className="w-8 h-8 text-primary" />,
      title: "Tax center",
      description: "Get your 1099-K and other tax info here",
    },
    {
      icon: <Monitor className="w-8 h-8 text-primary" />,
      title: "Technical Help",
      description: "Find out how Sroute works for your business",
    },
    {
      icon: <Headset className="w-8 h-8 text-primary" />,
      title: "Contact Us",
      description: "Contact customer service",
    },
    {
      icon: <MessageSquare className="w-8 h-8 text-primary" />,
      title: "Message Center",
      description: "Send, receive, and view your Sroute messages",
    },
  ]

  const personalizedQuestions = [
    "How do I remove a limitation from my account?",
    "How do I confirm my identity? (CIP)",
    "How do I confirm my identity to remove the limitation on my account?",
    "How do I check the status of my dispute or claim?",
    "How do I escalate a Sroute dispute to a claim?",
  ]

  const commonQuestions = [
    "How do I issue a refund?",
    "Why was my payment declined?",
    "I forgot my password. How do I reset it?",
    "How do I link a debit or credit card to my Sroute account?",
    "How do I verify my Sroute account?",
  ]

  const accountCategories = [
    "Payments and Transfers",
    "Disputes and Limitations",
    "My Account",
    "My Wallet",
    "Login & Security",
    "Seller Tools",
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-background border-b border-border px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <Link href="/landing" className="p-2 hover:bg-muted rounded-full transition-all">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div>
            <p className="text-sm text-muted-foreground">Help Center - Personal Account</p>
            <h1 className="text-2xl font-bold text-foreground">Hi there. How can we help?</h1>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-card px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions, keywords, or topics"
              className="h-14 pl-12 text-lg border-border rounded-xl bg-background text-foreground"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Personalized Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">For you</h2>
          <div className="space-y-2">
            {personalizedQuestions.map((question, index) => (
              <Link key={index} href="#" className="block text-primary hover:underline text-lg">
                {question}
              </Link>
            ))}
          </div>
        </div>

        {/* Common Questions */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Common Questions</h2>
          <div className="space-y-2">
            {commonQuestions.map((question, index) => (
              <Link key={index} href="#" className="block text-primary hover:underline text-lg">
                {question}
              </Link>
            ))}
          </div>
        </div>

        {/* Account Categories */}
        <div className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {accountCategories.map((category, index) => (
              <Link
                key={index}
                href="#"
                className="p-4 border border-border rounded-xl hover:border-primary transition-all bg-card"
              >
                <h3 className="text-lg font-semibold text-foreground">{category}</h3>
              </Link>
            ))}
          </div>
        </div>

        {/* More Ways We Can Help */}
        <div className="bg-card -mx-6 px-6 py-12">
          <h2 className="text-3xl font-bold mb-8 text-center text-foreground">More ways we can help</h2>
          <div className="space-y-4 max-w-2xl mx-auto">
            {helpCategories.map((category, index) => (
              <Link
                key={index}
                href="#"
                className="block bg-background p-6 rounded-2xl hover:shadow-md transition-all border border-border"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">{category.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold mb-1 text-foreground">{category.title}</h3>
                    <p className="text-muted-foreground">{category.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Survey Section */}
          <div className="text-center mt-12">
            <h3 className="text-2xl font-bold mb-4 text-foreground">How are we doing?</h3>
            <Button className="h-12 px-8 bg-foreground text-background border-2 border-foreground hover:bg-background hover:text-foreground rounded-full text-lg font-semibold">
              Take our survey
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
