"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"
import Image from "next/image"

export function PWAInstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e)

      // Check if user has dismissed before
      const dismissed = localStorage.getItem("pwa-install-dismissed")
      if (!dismissed) {
        setTimeout(() => setShowPrompt(true), 3000)
      }
    }

    window.addEventListener("beforeinstallprompt", handler)
    return () => window.removeEventListener("beforeinstallprompt", handler)
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) return

    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice

    if (outcome === "accepted") {
      setDeferredPrompt(null)
    }
    setShowPrompt(false)
  }

  const handleDismiss = () => {
    localStorage.setItem("pwa-install-dismissed", "true")
    setShowPrompt(false)
  }

  if (!showPrompt) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-4 pointer-events-none">
      <div className="w-full max-w-md pointer-events-auto animate-slide-up">
        <div className="relative bg-gradient-to-br from-primary/20 via-accent/20 to-primary/20 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-primary/30 overflow-hidden">
          {/* Glossy overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-white/10 to-transparent pointer-events-none" />

          {/* Animated glow */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/30 rounded-full blur-3xl animate-pulse-glow" />
          <div
            className="absolute -bottom-20 -left-20 w-40 h-40 bg-accent/30 rounded-full blur-3xl animate-pulse-glow"
            style={{ animationDelay: "1s" }}
          />

          <button
            onClick={handleDismiss}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-background/50 backdrop-blur-sm flex items-center justify-center hover:bg-background/70 transition-colors z-10"
          >
            <X className="w-5 h-5 text-foreground" />
          </button>

          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-2xl bg-background/80 backdrop-blur-sm flex items-center justify-center shadow-lg">
                <Image src="/sroute-logo-dark.png" alt="Sroute" width={48} height={48} className="object-contain" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">Install Sroute</h3>
                <p className="text-sm text-muted-foreground">Smart Route For Your Cash Flow</p>
              </div>
            </div>

            <p className="text-sm text-foreground/90 mb-6">
              Install Sroute on your device for quick access, offline support, and a native app experience.
            </p>

            <div className="flex gap-3">
              <button
                onClick={handleInstall}
                className="flex-1 bg-primary text-primary-foreground font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Install Now
              </button>
              <button
                onClick={handleDismiss}
                className="px-6 py-3 rounded-xl bg-background/50 backdrop-blur-sm text-foreground font-medium hover:bg-background/70 transition-colors"
              >
                Later
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
