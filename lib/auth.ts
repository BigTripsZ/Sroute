"use client"

export interface UserData {
  name: string
  email: string
}

export const USER_PROFILES: Record<string, { fullName: string; photo: string }> = {
  Jim: {
    fullName: "James Green",
    photo: "/jim.jpg",
  },
  Vincent: {
    fullName: "Vincent Sanchez",
    photo: "/vincent.jpg",
  },
}

export const AUTH_STORAGE_KEY = "bankingUser"
export const SESSION_TIMESTAMP_KEY = "sessionTimestamp"
export const SESSION_EXPIRATION_TIME = 30 * 60 * 1000 // 30 minutes in milliseconds

export function saveUserData(userData: UserData): void {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userData))
  updateSessionTimestamp()
}

export function getUserData(): UserData | null {
  if (typeof window === "undefined") return null

  const stored = localStorage.getItem(AUTH_STORAGE_KEY)
  if (!stored) return null

  try {
    return JSON.parse(stored)
  } catch {
    return null
  }
}

export function getUserProfile(accountName: string): { fullName: string; photo: string } {
  return USER_PROFILES[accountName] || { fullName: accountName, photo: "" }
}

export function clearUserData(): void {
  localStorage.removeItem(AUTH_STORAGE_KEY)
  localStorage.removeItem(SESSION_TIMESTAMP_KEY)
}

export function isAuthenticated(): boolean {
  return getUserData() !== null
}

export function updateSessionTimestamp(): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(SESSION_TIMESTAMP_KEY, Date.now().toString())
  }
}

export function getSessionTimestamp(): number | null {
  if (typeof window === "undefined") return null
  const timestamp = localStorage.getItem(SESSION_TIMESTAMP_KEY)
  return timestamp ? Number.parseInt(timestamp, 10) : null
}

export function isSessionExpired(): boolean {
  const timestamp = getSessionTimestamp()
  if (!timestamp) return true
  return Date.now() - timestamp > SESSION_EXPIRATION_TIME
}

export function resetSessionTimer(): void {
  if (isAuthenticated()) {
    updateSessionTimestamp()
  }
}
