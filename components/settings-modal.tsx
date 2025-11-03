"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { X, Bell, Shield, Palette, Globe, HelpCircle, LogOut, Mail, MessageSquare, Eye, Send } from "lucide-react"
import { getTheme, setTheme } from "@/lib/theme"
import { clearUserData } from "@/lib/auth"
import { LiveChatModal } from "@/components/live-chat-modal"

interface SettingsModalProps {
  isOpen: boolean
  onClose: () => void
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const [settings, setSettings] = useState({
    notifications: true,
    biometric: false,
    darkMode: false,
    autoSave: true,
    emailNotification: true,
    smsNotification: true,
    profileAvailability: false,
    sentRequest: false,
  })

  const [showLiveChat, setShowLiveChat] = useState(false)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen) {
      const currentTheme = getTheme()
      setSettings((prev) => ({ ...prev, darkMode: currentTheme === "dark" }))
    }
  }, [isOpen])

  const requestBrowserNotification = async () => {
    if ("Notification" in window) {
      if (Notification.permission === "granted") {
        new Notification("Sroute", {
          body: "Browser notifications are enabled!",
          icon: "/sroute-icon.png",
        })
      } else if (Notification.permission !== "denied") {
        const permission = await Notification.requestPermission()
        if (permission === "granted") {
          new Notification("Sroute", {
            body: "Browser notifications are now enabled!",
            icon: "/sroute-icon.png",
          })
        }
      }
    }
  }

  const handleNotificationToggle = (checked: boolean) => {
    setSettings((prev) => ({ ...prev, notifications: checked }))
    if (checked) {
      requestBrowserNotification()
    }
  }

  const handleDarkModeToggle = (checked: boolean) => {
    setSettings((prev) => ({ ...prev, darkMode: checked }))
    setTheme(checked ? "dark" : "light")
    if (checked) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  const handleLogout = () => {
    clearUserData()
    window.location.href = "/login"
  }

  if (!isOpen) return null

  const settingsGroups = [
    {
      title: "Notifications",
      items: [
        {
          icon: Bell,
          label: "Push Notifications",
          description: "Receive alerts for transactions",
          key: "notifications" as keyof typeof settings,
          onChange: handleNotificationToggle,
        },
        {
          icon: Mail,
          label: "Email Notification",
          description: "Default all notification will be sent",
          key: "emailNotification" as keyof typeof settings,
          onChange: (checked: boolean) => setSettings((prev) => ({ ...prev, emailNotification: checked })),
        },
        {
          icon: MessageSquare,
          label: "SMS Notification",
          description: "Receive SMS notification",
          key: "smsNotification" as keyof typeof settings,
          onChange: (checked: boolean) => setSettings((prev) => ({ ...prev, smsNotification: checked })),
        },
      ],
    },
    {
      title: "Privacy",
      items: [
        {
          icon: Eye,
          label: "Profile Availability",
          description: "Everyone can see my profile in search",
          key: "profileAvailability" as keyof typeof settings,
          onChange: (checked: boolean) => setSettings((prev) => ({ ...prev, profileAvailability: checked })),
        },
        {
          icon: Send,
          label: "Sent Request",
          description: "Everyone can sent me a request",
          key: "sentRequest" as keyof typeof settings,
          onChange: (checked: boolean) => setSettings((prev) => ({ ...prev, sentRequest: checked })),
        },
      ],
    },
    {
      title: "Security",
      items: [
        {
          icon: Shield,
          label: "Biometric Login",
          description: "Use fingerprint or face ID",
          key: "biometric" as keyof typeof settings,
          onChange: (checked: boolean) => setSettings((prev) => ({ ...prev, biometric: checked })),
        },
      ],
    },
    {
      title: "Appearance",
      items: [
        {
          icon: Palette,
          label: "Dark Mode",
          description: "Switch to dark theme",
          key: "darkMode" as keyof typeof settings,
          onChange: handleDarkModeToggle,
        },
      ],
    },
    {
      title: "General",
      items: [
        {
          icon: Globe,
          label: "Auto Save",
          description: "Automatically save preferences",
          key: "autoSave" as keyof typeof settings,
          onChange: (checked: boolean) => setSettings((prev) => ({ ...prev, autoSave: checked })),
        },
      ],
    },
  ]

  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
        <div className="absolute inset-0" onClick={onClose} />

        <div className="absolute bottom-0 left-0 right-0 bg-background rounded-t-3xl p-6 animate-slide-up max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-foreground">Settings</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="w-8 h-8 p-0 text-muted-foreground hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Settings Groups */}
          <div className="space-y-6">
            {settingsGroups.map((group, groupIndex) => (
              <div key={groupIndex}>
                <h3 className="text-lg font-semibold mb-3 text-foreground">{group.title}</h3>
                <div className="space-y-2">
                  {group.items.map((item, itemIndex) => {
                    const Icon = item.icon
                    return (
                      <Card
                        key={itemIndex}
                        className="bg-white dark:bg-card shadow-[0_4px_12px_rgba(0,0,0,0.15)] dark:shadow-none hover-lift transition-all-300 border-0"
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                                <Icon className="w-5 h-5 text-primary" />
                              </div>
                              <div>
                                <p className="font-medium text-foreground">{item.label}</p>
                                <p className="text-sm text-muted-foreground">{item.description}</p>
                              </div>
                            </div>
                            <Switch checked={settings[item.key]} onCheckedChange={item.onChange} />
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </div>
            ))}

            {/* Action Items */}
            <div>
              <h3 className="text-lg font-semibold mb-3 text-foreground">Actions</h3>
              <div className="space-y-2">
                <Card
                  className="bg-white dark:bg-card shadow-[0_4px_12px_rgba(0,0,0,0.15)] dark:shadow-none hover-lift transition-all-300 cursor-pointer active-press border-0"
                  onClick={() => setShowLiveChat(true)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center bg-primary/10">
                        <HelpCircle className="w-5 h-5 text-primary" />
                      </div>
                      <p className="font-medium text-foreground">Help & Support</p>
                    </div>
                  </CardContent>
                </Card>

                <Card
                  className="bg-white dark:bg-card shadow-[0_4px_12px_rgba(0,0,0,0.15)] dark:shadow-none hover-lift transition-all-300 cursor-pointer active-press border-0"
                  onClick={handleLogout}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center bg-destructive/10">
                        <LogOut className="w-5 h-5 text-destructive" />
                      </div>
                      <p className="font-medium text-destructive">Sign Out</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>

      <LiveChatModal isOpen={showLiveChat} onClose={() => setShowLiveChat(false)} />
    </>
  )
}
