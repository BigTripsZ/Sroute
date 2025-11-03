// Shared notification store for API routes
let notificationStore: Array<{
  id: string
  message: string
  type: "success" | "error" | "info" | "warning"
  timestamp: number
}> = []

export function addNotification(notification: {
  message: string
  type: "success" | "error" | "info" | "warning"
}) {
  const newNotification = {
    id: Date.now().toString(),
    ...notification,
    timestamp: Date.now(),
  }
  notificationStore.push(newNotification)
  return newNotification
}

export function getNotifications() {
  return notificationStore
}

export function clearNotifications() {
  notificationStore = []
}

export function removeNotification(id: string) {
  notificationStore = notificationStore.filter((n) => n.id !== id)
}
