"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { FloatingNavigation } from "@/components/floating-navigation"
import { AppFooter } from "@/components/app-footer"
import { ArrowLeft, Copy, Check, Shield } from "lucide-react"
import { getUserData, getUserProfile, type UserData } from "@/lib/auth"
import { useRouter } from "next/navigation"
import Image from "next/image"

export default function PersonalInfoPage() {
  const router = useRouter()
  const [userData, setUserData] = useState<UserData | null>(null)
  const [profileData, setProfileData] = useState<{ fullName: string; photo: string } | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const user = getUserData()
    if (user) {
      setUserData(user)
      const profile = getUserProfile(user.name)
      setProfileData(profile)
    } else {
      router.push("/login")
    }
  }, [router])

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const accountId = `SR-${Math.random().toString(36).substr(2, 9).toUpperCase()}`

  return (
    <div className="min-h-screen bg-background pb-32 lg:pl-64">
      <div className="px-4 pt-8 pb-6 max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-2xl font-bold text-foreground">Profile Information</h1>
        </div>

        {/* 1. User Overview */}
        <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] mb-6 shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)]">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              {profileData?.photo && profileData.photo !== "" ? (
                <Image
                  src={profileData.photo || "/placeholder.svg"}
                  alt={profileData.fullName}
                  width={64}
                  height={64}
                  className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-primary-foreground">
                    {userData?.name?.charAt(0).toUpperCase() || "U"}
                  </span>
                </div>
              )}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-xl font-bold text-foreground">{userData?.name || "User"}</h2>
                  <Shield className="w-4 h-4 text-green-500" />
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  @{userData?.name?.toLowerCase().replace(/\s+/g, "") || "user"}
                </p>
                <div className="flex items-center gap-2">
                  <p className="text-xs font-mono text-muted-foreground">{accountId}</p>
                  <button
                    onClick={() => copyToClipboard(accountId)}
                    className="p-1 hover:bg-muted rounded transition-colors"
                  >
                    {copied ? (
                      <Check className="w-3 h-3 text-green-500" />
                    ) : (
                      <Copy className="w-3 h-3 text-muted-foreground" />
                    )}
                  </button>
                </div>
                <div className="mt-2 inline-block px-2 py-1 bg-primary/10 rounded-full">
                  <span className="text-xs font-semibold text-primary">Silver Member</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 2. Account Summary */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-foreground mb-3">Account Summary</h3>
          <div className="space-y-2">
            <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)]">
              <CardContent className="p-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Current Balance</span>
                  <span className="text-sm font-semibold text-foreground">$90.00</span>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)]">
              <CardContent className="p-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Linked Banks</span>
                  <span className="text-sm font-semibold text-foreground">Chase Bank</span>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)]">
              <CardContent className="p-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Linked Cards</span>
                  <span className="text-sm font-semibold text-foreground">**** 5682</span>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)]">
              <CardContent className="p-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Wallet Type</span>
                  <span className="text-sm font-semibold text-foreground">USD</span>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)]">
              <CardContent className="p-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Daily Limit</span>
                  <span className="text-sm font-semibold text-foreground">$5,000</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <AppFooter />
      <FloatingNavigation activeTab="profile" />
    </div>
  )
}
