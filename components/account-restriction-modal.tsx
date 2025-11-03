"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { LiveChatModal } from "./live-chat-modal"

interface AccountRestrictionModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AccountRestrictionModal({ isOpen, onClose }: AccountRestrictionModalProps) {
  const [showLiveChat, setShowLiveChat] = useState(false)

  if (!isOpen) return null

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-gradient-to-b from-[rgba(22,27,34,0.96)] to-[rgba(13,17,23,0.96)] rounded-3xl w-full max-w-md shadow-2xl border border-[rgba(255,255,255,0.08)] overflow-hidden backdrop-blur-xl"
        >
          <div className="p-8 text-center space-y-6">
            <div className="text-4xl font-bold text-[#06b6d4]">Sroute Team</div>
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">Account temporarily restricted</h2>
              <p className="text-[#d1d5db] text-base leading-relaxed">
                Due to unusual activity, your Sroute account has been restricted. We request that you{" "}
                <strong>visit your nearest branch</strong>. During this time, you will not be able to process any
                withdrawals, purchases, transfers, or deposits.
              </p>
              <p className="text-[#9ca3af] text-sm">
                For assistance, call <strong>(855) 810-6200</strong> between <strong>9AM–9PM ET, 7 days a week</strong>.
                Chat is also available 24/7 in-app.
              </p>
            </div>
            <button
              onClick={() => {
                setShowLiveChat(true)
              }}
              className="w-full py-3 bg-[#06b6d4] hover:bg-[#0891b2] text-white font-bold rounded-xl transition-colors"
            >
              Open Live Chat
            </button>
            <div className="text-xs text-[#6b7280] pt-2">Sroute Team</div>
          </div>
        </motion.div>
      </motion.div>

      <LiveChatModal isOpen={showLiveChat} onClose={() => setShowLiveChat(false)} />
    </>
  )
}
