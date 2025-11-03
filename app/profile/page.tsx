"use client"

import { useState, useEffect } from "react"
import { FloatingNavigation } from "@/components/floating-navigation"
import { AppFooter } from "@/components/app-footer"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronRight, User, HelpCircle, LogOut } from "lucide-react"
import { getUserData, getUserProfile, clearUserData, type UserData } from "@/lib/auth"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { LiveChatModal } from "@/components/live-chat-modal"

export default function ProfilePage() {
  const router = useRouter()
  const [userData, setUserData] = useState<UserData | null>(null)
  const [profileData, setProfileData] = useState<{ fullName: string; photo: string } | null>(null)
  const [showAvatarModal, setShowAvatarModal] = useState(false)
  const [showLiveChat, setShowLiveChat] = useState(false)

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

  const handleLogout = () => {
    clearUserData()
    window.location.href = "/login"
  }

  const menuItems = [
    {
      icon: User,
      label: "Personal Information",
      action: () => router.push("/profile/personal-info"),
    },
    {
      icon: HelpCircle,
      label: "Help & Support",
      action: () => setShowLiveChat(true),
    },
    {
      icon: LogOut,
      label: "Log Out",
      action: handleLogout,
      danger: true,
    },
  ]

  return (
    <div className="min-h-screen bg-background pb-32 lg:pl-64">
      <div className="px-4 md:px-6 lg:px-8 pt-8 pb-6 max-w-[430px] md:max-w-2xl lg:max-w-4xl mx-auto">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-6">Profile</h1>

        <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] mb-6 shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)]">
          <CardContent className="p-6 md:p-8">
            <div className="flex items-center gap-4 md:gap-6">
              {profileData?.photo && profileData.photo !== "" ? (
                <div
                  className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full overflow-hidden flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => setShowAvatarModal(true)}
                >
                  <Image
                    src={profileData.photo || "/placeholder.svg"}
                    alt={profileData.fullName}
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div
                  className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full bg-primary flex items-center justify-center flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => setShowAvatarModal(true)}
                >
                  <User className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 text-primary-foreground" />
                </div>
              )}
              <div>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground">
                  {profileData?.fullName || userData?.name || "User"}
                </h2>
                <p className="text-sm md:text-base text-muted-foreground">
                  {profileData?.fullName || userData?.name || "User"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3">
          {menuItems.map((item, index) => (
            <Card
              key={index}
              onClick={() => {
                try {
                  item.action()
                } catch (error) {
                  console.error("Navigation error:", error)
                }
              }}
              className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)] hover:shadow-[0_2px_4px_rgba(0,0,0,0.08)] transition-all cursor-pointer"
            >
              <CardContent className="p-4 md:p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 md:gap-4">
                    <item.icon
                      className={`w-5 h-5 md:w-6 md:h-6 ${item.danger ? "text-red-500" : "text-foreground"}`}
                    />
                    <span className={`font-medium md:text-lg ${item.danger ? "text-red-500" : "text-foreground"}`}>
                      {item.label}
                    </span>
                  </div>
                  <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {showAvatarModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm" onClick={() => setShowAvatarModal(false)}>
          <div
            className="fixed left-0 top-0 bottom-0 w-80 bg-card border-r border-border animate-slide-in-left flex flex-col items-center justify-center p-6"
            style={{ animationDuration: "0.6s" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowAvatarModal(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-muted hover:bg-muted/80 transition-colors flex items-center justify-center"
            >
              ✕
            </button>
            {profileData?.photo && profileData.photo !== "" ? (
              <Image
                src={profileData.photo || "/placeholder.svg"}
                alt={profileData.fullName}
                width={200}
                height={200}
                className="w-48 h-48 rounded-full object-cover mb-4"
              />
            ) : (
              <div className="w-48 h-48 rounded-full bg-primary flex items-center justify-center mb-4">
                <User className="w-24 h-24 text-primary-foreground" />
              </div>
            )}
            <h2 className="text-2xl font-bold text-foreground text-center">
              {profileData?.fullName || userData?.name || "User"}
            </h2>
          </div>
        </div>
      )}

      <LiveChatModal isOpen={showLiveChat} onClose={() => setShowLiveChat(false)} />

      <AppFooter />
      <FloatingNavigation activeTab="profile" />
    </div>
  )
}
