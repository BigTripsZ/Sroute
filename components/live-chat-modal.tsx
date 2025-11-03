"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, Send, User } from "lucide-react"

interface LiveChatModalProps {
  isOpen: boolean
  onClose: () => void
}

interface Message {
  id: string
  text: string
  sender: "user" | "support"
  timestamp: Date
}

export function LiveChatModal({ isOpen, onClose }: LiveChatModalProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! How can I help you today?",
      sender: "support",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const notificationPermissionRef = useRef<NotificationPermission | null>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (typeof window !== "undefined" && "Notification" in window) {
      if (Notification.permission === "granted") {
        notificationPermissionRef.current = "granted"
      } else if (Notification.permission !== "denied") {
        Notification.requestPermission().then((permission) => {
          notificationPermissionRef.current = permission
        })
      }
    }
  }, [])

  useEffect(() => {
    if (!isOpen) return

    const pollInterval = setInterval(async () => {
      try {
        const response = await fetch("/api/chat/messages")
        if (response.ok) {
          const data = await response.json()
          if (data.messages && data.messages.length > 0) {
            const newMessages = data.messages.map((msg: any) => ({
              id: msg.id,
              text: msg.text,
              sender: "support" as const,
              timestamp: new Date(msg.timestamp),
            }))

            setMessages((prev) => {
              const existingIds = new Set(prev.map((m) => m.id))
              const uniqueNewMessages = newMessages.filter((m) => !existingIds.has(m.id))

              if (uniqueNewMessages.length > 0 && notificationPermissionRef.current === "granted") {
                uniqueNewMessages.forEach((msg) => {
                  new Notification("Sroute Support", {
                    body: msg.text,
                    icon: "/icon-192.jpg",
                    badge: "/icon-192.jpg",
                    tag: "sroute-chat",
                    requireInteraction: false,
                  })
                })
              }

              return uniqueNewMessages.length > 0 ? [...prev, ...uniqueNewMessages] : prev
            })
          }
        }
      } catch (error) {
        console.error("[v0] Error polling messages:", error)
      }
    }, 1500)

    return () => clearInterval(pollInterval)
  }, [isOpen])

  const handleSend = async () => {
    if (!inputValue.trim()) return

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, newMessage])
    const messageText = inputValue
    setInputValue("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: messageText }),
      })

      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          const supportMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: "Message sent to support team. They will respond shortly.",
            sender: "support",
            timestamp: new Date(),
          }
          setMessages((prev) => [...prev, supportMessage])
        }
      }
    } catch (error) {
      console.error("[v0] Error sending message:", error)
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        text: "Failed to send message. Please try again.",
        sender: "support",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="absolute bottom-0 left-0 right-0 bg-background rounded-t-3xl flex flex-col animate-slide-up h-[85vh]">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-border neumorphic-inset">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-foreground">Live Support</h2>
              <p className="text-sm text-muted-foreground">We're here to help</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="w-8 h-8 p-0 text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[75%] rounded-2xl p-4 ${
                  message.sender === "user"
                    ? "bg-primary text-primary-foreground neumorphic"
                    : "bg-muted text-foreground neumorphic-inset"
                }`}
              >
                <p className="text-sm leading-relaxed">{message.text}</p>
                <p
                  className={`text-xs mt-1 ${
                    message.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                  }`}
                >
                  {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-6 border-t border-border neumorphic-inset">
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              disabled={isLoading}
              className="flex-1 neumorphic-inset border-0"
            />
            <Button onClick={handleSend} disabled={!inputValue.trim() || isLoading} className="neumorphic active-press">
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
