"use client"

import { X } from "lucide-react"
import { motion } from "framer-motion"
import type { Notification } from "@/lib/notifications-context"

interface NeomorphicNotificationProps {
  notification: Notification
  onClose: () => void
}

export function NeomorphicNotification({ notification, onClose }: NeomorphicNotificationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4"
    >
      <div className="relative overflow-hidden rounded-3xl backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(255,255,255,0.85)] to-[rgba(248,251,253,0.95)] dark:from-[rgba(30,30,30,0.85)] dark:to-[rgba(20,20,20,0.95)]" />

        {/* Glossy top sheen */}
        <div className="absolute left-0 right-0 top-0 h-1/2 bg-gradient-to-b from-[rgba(255,255,255,0.9)] to-[rgba(255,255,255,0.35)] blur-lg opacity-75 pointer-events-none" />

        {/* Shadow glow */}
        <div className="absolute left-6 right-6 -bottom-3 h-2 bg-radial-gradient blur-lg opacity-20 pointer-events-none" />

        {/* Border */}
        <div className="absolute inset-0 rounded-3xl border border-[rgba(255,255,255,0.6)]" />

        {/* Content */}
        <div className="relative p-6 space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-[#0b2b4a] dark:text-white">{notification.title}</h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-[rgba(0,0,0,0.05)] dark:hover:bg-[rgba(255,255,255,0.1)] rounded-lg transition-colors flex-shrink-0"
            >
              <X size={20} className="text-[#0b2b4a] dark:text-white" />
            </button>
          </div>

          {/* Message */}
          <p className="text-sm text-[#6b7785] dark:text-[#d1d5db] leading-relaxed">{notification.message}</p>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="w-full py-2.5 px-4 bg-gradient-to-b from-[rgba(11,43,74,0.95)] to-[rgba(7,28,52,0.95)] dark:from-[rgba(59,130,246,0.9)] dark:to-[rgba(37,99,235,0.9)] hover:from-[rgba(11,43,74,0.98)] hover:to-[rgba(7,28,52,0.98)] text-white text-sm font-semibold rounded-xl transition-all shadow-lg"
          >
            Close
          </button>
        </div>
      </div>
    </motion.div>
  )
}
