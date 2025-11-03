"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, ChevronDown, ChevronUp } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import Image from "next/image"

export default function VerificationInfoPage() {
  const router = useRouter()
  const [showAccountImpact, setShowAccountImpact] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleResolve = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    router.push("/login")
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="p-6 flex items-center border-b border-border">
        <Link href="/otp" className="p-2 hover:bg-muted rounded-full transition-all duration-200">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div className="ml-4">
          <h1 className="text-lg font-bold">
            <span className="font-bold">Sroute</span>
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 py-8 max-w-2xl mx-auto w-full">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-foreground">We need some info from you</h1>
          <p className="text-base text-muted-foreground leading-relaxed mb-4">
            We want to confirm that the information in your <span className="font-bold">Sroute</span> account is
            accurate as we noticed some suspicious activity in your account. To understand this better, we will require
            some information from you.
          </p>
          <p className="text-base text-muted-foreground leading-relaxed">
            In an effort to keep your account secure, we've also limited certain features in your account. You'll be
            able to regain access to these features once you provide the information we've requested.
          </p>
        </div>

        {/* Account Impact Section */}
        <Card className="mb-6 bg-card border border-border">
          <CardContent className="p-0">
            <button
              onClick={() => setShowAccountImpact(!showAccountImpact)}
              className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
            >
              <span className="text-lg font-semibold text-foreground">Account impact</span>
              {showAccountImpact ? (
                <ChevronUp className="w-5 h-5 text-muted-foreground" />
              ) : (
                <ChevronDown className="w-5 h-5 text-muted-foreground" />
              )}
            </button>

            {showAccountImpact && (
              <div className="px-4 pb-4 space-y-3 border-t border-border pt-4">
                <div className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm text-foreground">Pay using Sroute</span>
                </div>

                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm text-foreground">Refund money to customers</span>
                </div>

                <div className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm text-foreground">Send money or payments</span>
                </div>

                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm text-foreground">Receive money or payments</span>
                </div>

                <div className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-destructive mt-0.5 flex-shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-sm text-foreground">Withdraw money from Sroute</span>
                </div>

                <button className="text-sm text-primary font-medium hover:underline mt-2">View all</button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Reference ID */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            Reference ID: <span className="font-mono">SR-L-595275393048</span>
          </p>
        </div>

        {/* Info Box */}
        <Card className="mb-8 bg-muted/50 border border-border">
          <CardContent className="p-4">
            <div className="flex gap-3">
              <svg className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
              <p className="text-sm text-foreground">
                We'll start our review after you have completed all of the below required tasks
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Upload Photo ID Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/default-avatar-profile-icon-social-media-user-vector-49816613-4G4sbluqBHq5DjcwaX0pRoY88kt8er.png"
                  alt="User"
                  width={48}
                  height={48}
                  className="rounded-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Upload a photo ID</h3>
              </div>
            </div>
            <Button
              onClick={handleResolve}
              disabled={isLoading}
              className="bg-foreground text-background hover:bg-foreground/90 font-semibold px-8 py-6 rounded-full"
            >
              {isLoading ? "Processing..." : "Resolve"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
