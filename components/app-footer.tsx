"use client"

import Image from "next/image"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function AppFooter() {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const logoSrc = "/sroute-logo-dark.png"

  return (
    <footer className="bg-card border-t border-border mt-12 py-8 relative">
      <div className="max-w-[430px] md:max-w-[768px] lg:max-w-[1024px] mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-2 animate-fade-in">
            <div className="relative w-12 h-12">
              <Image src={logoSrc || "/placeholder.svg"} alt="Sroute Logo" fill className="object-contain opacity-90" />
            </div>
            <span className="text-xl font-asimov text-foreground">Sroute</span>
          </div>

          <div className="flex flex-col items-center gap-4 w-full">
            <button className="text-base font-medium text-foreground hover:text-primary transition-colors">Help</button>
            <button className="text-base font-medium text-foreground hover:text-primary transition-colors">
              Contact Us
            </button>
            <button className="text-base font-medium text-foreground hover:text-primary transition-colors">
              Security
            </button>
          </div>

          <div className="text-center text-sm text-muted-foreground pt-4 font-banking">
            ©2025 Sroute, Inc. All rights reserved.
          </div>

          <div className="flex flex-col items-center gap-3 w-full border-t border-border pt-6">
            <button className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Privacy
            </button>
            <button className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Cookies
            </button>
            <button className="text-sm font-medium text-foreground hover:text-primary transition-colors">Legal</button>
          </div>

          <div className="text-xs text-muted-foreground text-center leading-relaxed max-w-md pt-4 font-banking">
            Sroute is a financial technology platform. Banking services provided by partner institutions.
          </div>
        </div>
      </div>
    </footer>
  )
}
