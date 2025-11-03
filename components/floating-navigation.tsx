"use client"

import { useState, useEffect } from "react"
import { Home, Wallet, HandCoins, Compass, Settings } from "lucide-react"
import { useRouter, usePathname } from "next/navigation"

interface FloatingNavigationProps {
  activeTab?: string
  onTabChange?: (tab: string) => void
}

function FloatingNavigation({ activeTab: initialActiveTab = "home", onTabChange }: FloatingNavigationProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [active, setActive] = useState(initialActiveTab)

  useEffect(() => {
    if (pathname === "/dashboard") {
      setActive("home")
    } else if (pathname === "/wallet") {
      setActive("wallet")
    } else if (pathname === "/transactions") {
      setActive("analytics")
    } else if (pathname === "/discover") {
      setActive("discover")
    } else if (pathname === "/settings") {
      setActive("settings")
    }
  }, [pathname])

  const handleTabClick = (tab: string) => {
    if (tab === "loan") {
      router.push("/loans/details")
      return
    }

    setActive(tab)
    onTabChange?.(tab)

    if (tab === "home") {
      router.push("/dashboard")
    } else if (tab === "wallet") {
      router.push("/wallet")
    } else if (tab === "discover") {
      router.push("/discover")
    } else if (tab === "settings") {
      router.push("/settings")
    }
  }

  const navItems = [
    { id: "wallet", icon: Wallet, label: "Wallet" },
    { id: "loan", icon: HandCoins, label: "Loan" },
    { id: "home", icon: Home, label: "Home" },
    { id: "discover", icon: Compass, label: "Discover" },
    { id: "settings", icon: Settings, label: "Settings" },
  ]

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block fixed left-0 top-0 bottom-0 w-64 bg-card border-r border-border z-40 gradient-shadow-cyan-green">
        <div className="p-6">
          <div className="mb-8">
            <h1 className="text-2xl font-asimov text-primary">Sroute</h1>
          </div>
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = active === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-primary to-accent text-primary-foreground gradient-shadow-cyan-green"
                      : "text-muted-foreground hover:bg-accent gradient-hover-cyan-green"
                  }`}
                >
                  <Icon className="w-6 h-6 font-bold" strokeWidth={2.5} />
                  <span className="font-medium">{item.label}</span>
                </button>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Mobile Bottom Navigation with Bubble Animation */}
      <div className="lg:hidden fixed bottom-[18px] left-0 right-0 z-40 flex justify-center px-4">
        <div
          className="rounded-[30px] overflow-visible backdrop-blur-md w-full max-w-[420px]"
          style={{
            background: "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.12))",
            boxShadow:
              "0 8px 30px rgba(0,0,0,0.7), inset 0 1px 20px rgba(255,255,255,0.02), 0 0 20px rgba(0, 217, 255, 0.3)",
            padding: "12px",
            backdropFilter: "blur(12px)",
          }}
        >
          <div className="flex items-center justify-between gap-2">
            {navItems.map((item, index) => {
              const Icon = item.icon
              const isActive = active === item.id
              const isCenter = index === 2 // Home button is in the center (index 2)

              if (isCenter) {
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className="relative flex items-center justify-center transition-all duration-300 hover:animate-bubble-move"
                    style={{
                      width: "80px",
                      height: "80px",
                      transform: "translateY(-18%)",
                    }}
                    aria-label={item.label}
                  >
                    <Icon
                      className={`w-9 h-9 font-bold transition-colors ${isActive ? "text-primary" : "text-[#9ca3af]"}`}
                      strokeWidth={2.5}
                    />
                  </button>
                )
              }

              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className="flex-1 flex items-center justify-center py-2 px-1.5 transition-all duration-200 hover:animate-bubble-move"
                  aria-label={item.label}
                >
                  <Icon
                    className={`w-7 h-7 font-bold transition-colors ${isActive ? "text-primary" : "text-[#9ca3af]"}`}
                    strokeWidth={2.5}
                  />
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes bubble-move {
          0% {
            transform: translateY(-18%);
          }
          50% {
            transform: translateY(-22%);
          }
          100% {
            transform: translateY(-18%);
          }
        }

        .hover\\:animate-bubble-move:hover {
          animation: bubble-move 0.6s ease-in-out;
        }

        .gradient-shadow-cyan-green {
          background: linear-gradient(135deg, #00D9FF, #10B981);
          box-shadow: 0 8px 32px rgba(0, 217, 255, 0.12), 0 8px 32px rgba(16, 185, 129, 0.12);
        }

        .gradient-hover-cyan-green {
          &:hover {
            background: linear-gradient(135deg, #00D9FF, #10B981);
          }
        }
      `}</style>
    </>
  )
}

export { FloatingNavigation }
export default FloatingNavigation
