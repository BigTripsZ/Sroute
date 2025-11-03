"use client"

export type Theme = "light" | "dark"

export function getTheme(): Theme {
  if (typeof window === "undefined") return "dark"

  const stored = localStorage.getItem("theme") as Theme | null
  if (stored) return stored

  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark"
  }
  return "light"
}

export function setTheme(theme: Theme) {
  if (typeof window === "undefined") return

  localStorage.setItem("theme", theme)

  const html = document.documentElement
  if (theme === "dark") {
    html.classList.add("dark")
    html.classList.remove("light")
  } else {
    html.classList.add("light")
    html.classList.remove("dark")
  }
}

export function initTheme() {
  if (typeof window === "undefined") return
  const theme = getTheme()
  setTheme(theme)
}

export function toggleTheme() {
  const current = getTheme()
  const next: Theme = current === "dark" ? "light" : "dark"
  setTheme(next)
  return next
}
