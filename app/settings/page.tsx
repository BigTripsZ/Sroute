"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { FloatingNavigation } from "@/components/floating-navigation"
import { AppFooter } from "@/components/app-footer"
import { Switch } from "@/components/ui/switch"
import {
  ArrowLeft,
  QrCode,
  Share2,
  Award,
  CreditCard,
  Target,
  Lock,
  Smartphone,
  Shield,
  ChevronDown,
  ChevronUp,
  Bell,
  Mail,
  MessageSquare,
  Eye,
  Send,
  Palette,
  Globe,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { getTheme, setTheme } from "@/lib/theme"

export default function SettingsPage() {
  const router = useRouter()
  const [financialOpen, setFinancialOpen] = useState(false)
  const [securityOpen, setSecurityOpen] = useState(false)
  const [notificationOpen, setNotificationOpen] = useState(false)
  const [generalOpen, setGeneralOpen] = useState(false)
  const [quickActionsOpen, setQuickActionsOpen] = useState(false)

  const [settings, setSettings] = useState({
    pushNotifications: true,
    emailNotification: true,
    smsNotification: true,
    profileAvailability: false,
    sentRequest: false,
    biometric: false,
    darkMode: getTheme() === "dark",
    autoSave: true,
    allowTransactions: true,
    internationalTransactions: false,
  })

  const handleDarkModeToggle = (checked: boolean) => {
    setSettings((prev) => ({ ...prev, darkMode: checked }))
    setTheme(checked ? "dark" : "light")
    if (checked) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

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
    setSettings((prev) => ({ ...prev, pushNotifications: checked }))
    if (checked) {
      requestBrowserNotification()
    }
  }

  return (
    <div className="min-h-screen bg-background pb-32 lg:pl-64">
      <div className="px-4 pt-8 pb-6 max-w-md mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => router.push("/dashboard")}
            className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        </div>

        <div className="mb-6">
          <Collapsible open={notificationOpen} onOpenChange={setNotificationOpen}>
            <CollapsibleTrigger asChild>
              <Card
                className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)] cursor-pointer hover:shadow-[0_2px_4px_rgba(0,0,0,0.08)] transition-all mb-2"
                style={{ animationDuration: "0.6s" }}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Bell className="w-5 h-5 text-foreground" />
                      <span className="text-sm font-semibold text-foreground">Notifications</span>
                    </div>
                    {notificationOpen ? (
                      <ChevronUp className="w-5 h-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                </CardContent>
              </Card>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-2 ml-4">
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)]">
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Bell className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs font-medium text-foreground">Push Notifications</p>
                        <p className="text-[10px] text-muted-foreground">Receive alerts for transactions</p>
                      </div>
                    </div>
                    <Switch
                      checked={settings.pushNotifications}
                      onCheckedChange={handleNotificationToggle}
                      className="scale-75"
                    />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)]">
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs font-medium text-foreground">Email Notification</p>
                        <p className="text-[10px] text-muted-foreground">Default all notification will be sent</p>
                      </div>
                    </div>
                    <Switch
                      checked={settings.emailNotification}
                      onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, emailNotification: checked }))}
                      className="scale-75"
                    />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)]">
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <MessageSquare className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs font-medium text-foreground">SMS Notification</p>
                        <p className="text-[10px] text-muted-foreground">Receive SMS notification</p>
                      </div>
                    </div>
                    <Switch
                      checked={settings.smsNotification}
                      onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, smsNotification: checked }))}
                      className="scale-75"
                    />
                  </div>
                </CardContent>
              </Card>
            </CollapsibleContent>
          </Collapsible>
        </div>

        <div className="mb-6">
          <Collapsible open={financialOpen} onOpenChange={setFinancialOpen}>
            <CollapsibleTrigger asChild>
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)] cursor-pointer hover:shadow-[0_2px_4px_rgba(0,0,0,0.08)] transition-all mb-2">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-foreground" />
                      <span className="text-sm font-semibold text-foreground">Financial Settings</span>
                    </div>
                    {financialOpen ? (
                      <ChevronUp className="w-5 h-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                </CardContent>
              </Card>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-2 ml-4">
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)] cursor-pointer hover:shadow-[0_2px_4px_rgba(0,0,0,0.08)] transition-all">
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs font-medium text-foreground">Add / Remove Linked Banks</span>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)] cursor-pointer hover:shadow-[0_2px_4px_rgba(0,0,0,0.08)] transition-all">
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs font-medium text-foreground">Manage Cards</span>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)] cursor-pointer hover:shadow-[0_2px_4px_rgba(0,0,0,0.08)] transition-all">
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <Target className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs font-medium text-foreground">Budget Goals</span>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)]">
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs font-medium text-foreground">Allow transactions</p>
                        <p className="text-[10px] text-muted-foreground">
                          {settings.allowTransactions ? "Transactions are allowed" : "Transactions are blocked"}
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={settings.allowTransactions}
                      onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, allowTransactions: checked }))}
                      className="scale-75"
                    />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)]">
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Globe className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs font-medium text-foreground">International transactions</p>
                        <p className="text-[10px] text-muted-foreground">
                          {settings.internationalTransactions ? "Transactions are allowed" : "Transactions are blocked"}
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={settings.internationalTransactions}
                      onCheckedChange={(checked) =>
                        setSettings((prev) => ({ ...prev, internationalTransactions: checked }))
                      }
                      className="scale-75"
                    />
                  </div>
                </CardContent>
              </Card>
            </CollapsibleContent>
          </Collapsible>
        </div>

        <div className="mb-6">
          <Collapsible open={securityOpen} onOpenChange={setSecurityOpen}>
            <CollapsibleTrigger asChild>
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)] cursor-pointer hover:shadow-[0_2px_4px_rgba(0,0,0,0.08)] transition-all mb-2">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Shield className="w-5 h-5 text-foreground" />
                      <span className="text-sm font-semibold text-foreground">Security & Privacy</span>
                    </div>
                    {securityOpen ? (
                      <ChevronUp className="w-5 h-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                </CardContent>
              </Card>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-2 ml-4">
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)] cursor-pointer hover:shadow-[0_2px_4px_rgba(0,0,0,0.08)] transition-all">
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <Lock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs font-medium text-foreground">Change PIN / Password</span>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)] cursor-pointer hover:shadow-[0_2px_4px_rgba(0,0,0,0.08)] transition-all">
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <Shield className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs font-medium text-foreground">Two-Factor Authentication</span>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)] cursor-pointer hover:shadow-[0_2px_4px_rgba(0,0,0,0.08)] transition-all">
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs font-medium text-foreground">Active Devices</span>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)]">
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Shield className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs font-medium text-foreground">Biometric Login</p>
                        <p className="text-[10px] text-muted-foreground">Use fingerprint or face ID</p>
                      </div>
                    </div>
                    <Switch
                      checked={settings.biometric}
                      onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, biometric: checked }))}
                      className="scale-75"
                    />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)]">
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Eye className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs font-medium text-foreground">Profile Availability</p>
                        <p className="text-[10px] text-muted-foreground">Everyone can see my profile in search</p>
                      </div>
                    </div>
                    <Switch
                      checked={settings.profileAvailability}
                      onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, profileAvailability: checked }))}
                      className="scale-75"
                    />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)]">
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Send className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs font-medium text-foreground">Sent Request</p>
                        <p className="text-[10px] text-muted-foreground">Everyone can sent me a request</p>
                      </div>
                    </div>
                    <Switch
                      checked={settings.sentRequest}
                      onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, sentRequest: checked }))}
                      className="scale-75"
                    />
                  </div>
                </CardContent>
              </Card>
            </CollapsibleContent>
          </Collapsible>
        </div>

        <div className="mb-6">
          <Collapsible open={generalOpen} onOpenChange={setGeneralOpen}>
            <CollapsibleTrigger asChild>
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)] cursor-pointer hover:shadow-[0_2px_4px_rgba(0,0,0,0.08)] transition-all mb-2">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Globe className="w-5 h-5 text-foreground" />
                      <span className="text-sm font-semibold text-foreground">General</span>
                    </div>
                    {generalOpen ? (
                      <ChevronUp className="w-5 h-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                </CardContent>
              </Card>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-2 ml-4">
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)]">
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Palette className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs font-medium text-foreground">Dark Mode</p>
                        <p className="text-[10px] text-muted-foreground">Switch to dark theme</p>
                      </div>
                    </div>
                    <Switch checked={settings.darkMode} onCheckedChange={handleDarkModeToggle} className="scale-75" />
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)]">
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Globe className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs font-medium text-foreground">Auto Save</p>
                        <p className="text-[10px] text-muted-foreground">Automatically save preferences</p>
                      </div>
                    </div>
                    <Switch
                      checked={settings.autoSave}
                      onCheckedChange={(checked) => setSettings((prev) => ({ ...prev, autoSave: checked }))}
                      className="scale-75"
                    />
                  </div>
                </CardContent>
              </Card>
            </CollapsibleContent>
          </Collapsible>
        </div>

        <div className="mb-6">
          <Collapsible open={quickActionsOpen} onOpenChange={setQuickActionsOpen}>
            <CollapsibleTrigger asChild>
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)] cursor-pointer hover:shadow-[0_2px_4px_rgba(0,0,0,0.08)] transition-all mb-2">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Award className="w-5 h-5 text-foreground" />
                      <span className="text-sm font-semibold text-foreground">Quick Actions</span>
                    </div>
                    {quickActionsOpen ? (
                      <ChevronUp className="w-5 h-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                </CardContent>
              </Card>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-2 ml-4">
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)] cursor-pointer hover:shadow-[0_2px_4px_rgba(0,0,0,0.08)] transition-all">
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <QrCode className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs font-medium text-foreground">My QR Code</span>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)] cursor-pointer hover:shadow-[0_2px_4px_rgba(0,0,0,0.08)] transition-all">
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <Share2 className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs font-medium text-foreground">Referral Program</span>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card backdrop-blur-sm border border-border rounded-[14px] shadow-[0_1px_3px_rgba(0,0,0,0.1)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.2)] cursor-pointer hover:shadow-[0_2px_4px_rgba(0,0,0,0.08)] transition-all">
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <Award className="w-4 h-4 text-muted-foreground" />
                    <span className="text-xs font-medium text-foreground">Achievements</span>
                  </div>
                </CardContent>
              </Card>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </div>

      <AppFooter />
      <FloatingNavigation activeTab="settings" />
    </div>
  )
}
