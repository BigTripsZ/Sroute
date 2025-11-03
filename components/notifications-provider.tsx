"use client"

import type React from "react"

import { useEffect } from "react"
import { NotificationsProvider, useNotifications } from "@/lib/notifications-context"
import { NotificationToast } from "./notification-toast"
import { isAuthenticated } from "@/lib/auth"

function NotificationsDisplay() {
  const { notifications, removeNotification, clearAll, addNotification } = useNotifications()

  useEffect(() => {
    return () => {
      clearAll()
    }
  }, [clearAll])

  useEffect(() => {
    if (!isAuthenticated()) return

    const pollInterval = setInterval(async () => {
      try {
        const response = await fetch("/api/notifications/poll", {
          credentials: "include",
        })
        if (response.ok) {
          const data = await response.json()
          if (data.notifications && data.notifications.length > 0) {
            data.notifications.forEach((notification: any) => {
              addNotification({
                message: notification.message,
                type: notification.type || "info",
              })
            })
          }
        }
      } catch (error) {
        console.error("[v0] Polling error:", error)
      }
    }, 3000) // Poll every 3 seconds

    return () => clearInterval(pollInterval)
  }, [addNotification])

  return (
    <>
      {notifications.map((notification) => (
        <NotificationToast
          key={notification.id}
          notification={notification}
          onClose={() => removeNotification(notification.id)}
        />
      ))}
    </>
  )
}

export function NotificationsProviderWrapper({ children }: React.ReactNode) {
  return (
    <NotificationsProvider>
      <NotificationsDisplay />
      {children}
    </NotificationsProvider>
  )
}
