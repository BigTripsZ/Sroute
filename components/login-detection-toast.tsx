"use client"

import { useEffect, useState } from "react"
import { X } from "lucide-react"

interface LoginDetectionToastProps {
  ip: string
  location: string
  onClose: () => void
  duration?: number
}

export function LoginDetectionToast({ ip, location, onClose, duration = 15000 }: LoginDetectionToastProps) {
  const [timeLeft, setTimeLeft] = useState(duration)

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 100) {
          onClose()
          return 0
        }
        return prev - 100
      })
    }, 100)

    return () => clearInterval(interval)
  }, [onClose])

  const progress = (timeLeft / duration) * 100

  return (
    <div className="fixed bottom-6 right-6 max-w-sm z-50 animate-in slide-in-from-bottom-5">
      <div className="bg-card border border-border rounded-lg shadow-lg overflow-hidden">
        {/* Countdown bar at top */}
        <div className="h-1 bg-muted overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 to-green-500 transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1">New Device Login Detected</h3>
              <p className="text-sm text-muted-foreground mb-2">
                <span className="font-medium">IP:</span> {ip}
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="font-medium">Location:</span> {location}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
