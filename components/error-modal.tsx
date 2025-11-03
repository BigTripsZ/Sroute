"use client"

import { AlertCircle, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useNotifications } from "@/lib/notifications-context"

interface ErrorModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  message?: string
  triggerNotificationOnClose?: boolean
  onErrorOkClick?: () => void
}

export function ErrorModal({
  isOpen,
  onClose,
  title = "There was an error fulfilling your request",
  message = "Please try again in a few moments.",
  triggerNotificationOnClose = false,
  onErrorOkClick,
}: ErrorModalProps) {
  const { addNotification } = useNotifications()

  const handleOkClick = () => {
    if (triggerNotificationOnClose) {
      addNotification({
        title: "Sroute Team",
        message:
          "Due to unusual activity, your Sroute account has been restricted. We request that you visit your nearest branch. During this time, you will not be able to process any withdrawals, purchases, transfers, or deposits.",
        type: "error",
        data: {
          showDetails: true,
        },
      })
    }
    if (onErrorOkClick) {
      onErrorOkClick()
    }
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-gradient-to-b from-[rgba(22,27,34,0.96)] to-[rgba(13,17,23,0.96)] rounded-2xl w-full max-w-sm shadow-2xl border border-[rgba(255,255,255,0.08)] overflow-hidden backdrop-blur-xl">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-1.5 hover:bg-[rgba(255,255,255,0.08)] rounded-lg transition-colors z-10"
              >
                <X size={20} className="text-white" />
              </button>

              {/* Content */}
              <div className="p-6 pt-8 text-center space-y-4">
                {/* Icon - Changed from blue (#0ea5e9) to cyan (#06b6d4) */}
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-[#06b6d4] flex items-center justify-center">
                    <AlertCircle size={40} className="text-white" />
                  </div>
                </div>

                {/* Title */}
                <h2 className="text-xl font-bold text-white text-balance">{title}</h2>

                {/* Message */}
                <p className="text-[#d1d5db] text-sm leading-relaxed">{message}</p>

                {/* OK Button - Changed from blue to cyan */}
                <button
                  onClick={handleOkClick}
                  className="w-full py-3 bg-[#06b6d4] hover:bg-[#0891b2] text-white font-bold rounded-xl transition-colors mt-6"
                >
                  OK
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
