"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { LoadingSpinner } from "./ui/loading-spinner"

export function NavigationLoaderWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [isNavigating, setIsNavigating] = useState(false)
  const [prevPathname, setPrevPathname] = useState(pathname)

  useEffect(() => {
    if (pathname !== prevPathname) {
      setIsNavigating(true)

      const timer = setTimeout(() => {
        setIsNavigating(false)
        setPrevPathname(pathname)
      }, 1500) // Show loader for 1.5 seconds on navigation

      return () => clearTimeout(timer)
    }
  }, [pathname, prevPathname])

  const isProfilePage = pathname === "/profile"
  const isSettingsPage = pathname === "/settings"

  return (
    <>
      {isNavigating && !isProfilePage && !isSettingsPage && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-[9999]">
          <LoadingSpinner />
        </div>
      )}
      {children}
    </>
  )
}
