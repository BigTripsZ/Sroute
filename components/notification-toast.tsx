"use client"

import { useEffect, useState } from "react"
import { X } from "lucide-react"
import type { Notification } from "@/lib/notifications-context"

interface NotificationToastProps {
  notification: Notification
  onClose: () => void
  duration?: number
}

export function NotificationToast({ notification, onClose, duration = 15000 }: NotificationToastProps) {
  const [progress, setProgress] = useState(100)

  const effectiveDuration = notification.type === "login" ? 10000 : duration

  useEffect(() => {
    const startTime = Date.now()
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime
      const remaining = Math.max(0, 100 - (elapsed / effectiveDuration) * 100)
      setProgress(remaining)

      if (remaining === 0) {
        clearInterval(interval)
        onClose()
      }
    }, 16)

    return () => clearInterval(interval)
  }, [effectiveDuration, onClose])

  return (
    <div className="fixed top-6 right-6 z-50 animate-in slide-in-from-top-2 fade-in">
      <div className="relative w-96 max-w-[calc(100vw-32px)] rounded-2xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[rgba(0,0,0,0.85)] to-[rgba(0,0,0,0.75)] backdrop-blur-2xl border border-[rgba(255,255,255,0.15)] rounded-2xl" />

        <div className="relative p-6 space-y-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white">{notification.title}</h3>
              <p className="text-sm text-white/90 mt-2">{notification.message}</p>

              {notification.data && (
                <div className="mt-3 space-y-1 text-xs text-white/85">
                  {notification.data.city && <p>City: {notification.data.city}</p>}
                  {notification.data.ip && <p>IP: {notification.data.ip}</p>}
                  {notification.data.browser && <p>Browser: {notification.data.browser}</p>}
                </div>
              )}
            </div>

            <button onClick={onClose} className="ml-4 p-1 hover:bg-white/20 rounded-lg transition-colors flex-shrink-0">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          <div className="h-1 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
