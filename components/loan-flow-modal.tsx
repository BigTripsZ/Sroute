"use client"

import { useState } from "react"
import { X } from "lucide-react"
import { ErrorModal } from "./error-modal"

interface LoanFlowModalProps {
  isOpen: boolean
  onClose: () => void
}

export function LoanFlowModal({ isOpen, onClose }: LoanFlowModalProps) {
  const [currentScreen, setCurrentScreen] = useState<"amount" | "documents">("amount")
  const [selectedAmount, setSelectedAmount] = useState(2500)
  const [selectedMonth, setSelectedMonth] = useState("Mar")
  const [uploadedFiles, setUploadedFiles] = useState<{ id?: File; pay?: File; addr?: File }>({})
  const [consent, setConsent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showError, setShowError] = useState(false)

  const months = ["Jan", "Feb", "Mar", "Apr", "May"]

  const handleFileUpload = (key: "id" | "pay" | "addr", file: File) => {
    if (file.size > 8 * 1024 * 1024) {
      alert("File size exceeds 8MB limit")
      return
    }
    setUploadedFiles((prev) => ({ ...prev, [key]: file }))
  }

  const handleSubmit = async () => {
    if (!uploadedFiles.id || !uploadedFiles.pay || !uploadedFiles.addr || !consent) {
      alert("Please upload all documents and confirm consent")
      return
    }

    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setShowError(true)
  }

  const canSubmit = uploadedFiles.id && uploadedFiles.pay && uploadedFiles.addr && consent

  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
        <div className="bg-gradient-to-b from-[#030303] to-[#070707] rounded-3xl w-full max-w-md max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-white/10">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div>
              <p className="text-xs text-[#9ca3af] mb-1">
                {currentScreen === "amount" ? "Select Loan Amount" : "Provide Documents"}
              </p>
              <h2 className="text-lg font-bold text-white">
                {currentScreen === "amount"
                  ? "Move the slider to select your loan amount"
                  : "Upload documents to verify your application"}
              </h2>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg transition-colors flex-shrink-0">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {currentScreen === "amount" ? (
              <div className="space-y-6">
                {/* Amount Display */}
                <div className="bg-gradient-to-b from-[rgba(255,255,255,0.01)] to-[rgba(255,255,255,0.015)] rounded-2xl p-4 shadow-[6px_6px_18px_rgba(0,0,0,0.7)]">
                  <div className="text-4xl font-bold text-white text-center mb-4">${selectedAmount}</div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-[#9ca3af]">$100</span>
                    <input
                      type="range"
                      min="100"
                      max="5000"
                      step="50"
                      value={selectedAmount}
                      onChange={(e) => setSelectedAmount(Number(e.target.value))}
                      className="flex-1 h-1.5 bg-[rgba(255,255,255,0.1)] rounded-full appearance-none cursor-pointer accent-primary"
                    />
                    <span className="text-xs text-[#9ca3af]">$5,000</span>
                  </div>
                </div>

                {/* Tenure Selection */}
                <div>
                  <p className="text-xs text-[#9ca3af] mb-3">Select Loan Tenure</p>
                  <div className="flex gap-2">
                    {months.map((month) => (
                      <button
                        key={month}
                        onClick={() => setSelectedMonth(month)}
                        className={`flex-1 py-2 rounded-lg font-semibold text-sm transition-all ${
                          selectedMonth === month
                            ? "bg-gradient-to-r from-[#4158d0] to-[#c850c0] text-white shadow-lg"
                            : "bg-[rgba(255,255,255,0.05)] text-[#9ca3af] hover:bg-[rgba(255,255,255,0.1)]"
                        }`}
                      >
                        {month}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Get Offer Button */}
                <button
                  onClick={() => setCurrentScreen("documents")}
                  className="w-full bg-gradient-to-r from-[#4158d0] to-[#c850c0] text-white font-bold py-3 rounded-2xl hover:opacity-90 transition-opacity shadow-lg"
                >
                  Get my offer
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-xs text-[#9ca3af] mb-4">
                  Select or drag & drop the required files below. Accepted: JPG, PNG, PDF. Max 8 MB each.
                </p>

                {/* Document Upload Cards */}
                {[
                  { key: "id" as const, title: "Identity Document", subtitle: "National ID / Passport" },
                  {
                    key: "pay" as const,
                    title: "Payslip / Proof of Income",
                    subtitle: "Recent payslip or bank statement",
                  },
                  { key: "addr" as const, title: "Address Proof", subtitle: "Utility bill or official letter" },
                ].map(({ key, title, subtitle }) => (
                  <div key={key} className="bg-[rgba(255,255,255,0.02)] rounded-lg p-3 flex items-center gap-3">
                    <div className="flex-1">
                      <p className="font-semibold text-white text-sm">{title}</p>
                      <p className="text-xs text-[#9ca3af]">{subtitle}</p>
                    </div>
                    <label className="flex-1 border border-dashed border-[rgba(255,255,255,0.2)] rounded-lg p-3 text-center cursor-pointer hover:border-primary transition-colors">
                      <input
                        type="file"
                        accept=".png,.jpg,.jpeg,.pdf"
                        onChange={(e) => {
                          if (e.target.files?.[0]) {
                            handleFileUpload(key, e.target.files[0])
                          }
                        }}
                        className="hidden"
                      />
                      <span className="text-xs text-[#9ca3af]">
                        {uploadedFiles[key] ? uploadedFiles[key]!.name.slice(0, 20) : "Tap or drop"}
                      </span>
                    </label>
                  </div>
                ))}

                {/* Consent Checkbox */}
                <div className="flex items-center gap-2 mt-4">
                  <input
                    type="checkbox"
                    id="consent"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="w-4 h-4 rounded cursor-pointer"
                  />
                  <label htmlFor="consent" className="text-xs text-[#9ca3af] cursor-pointer">
                    I confirm these documents are valid
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  disabled={!canSubmit || isSubmitting}
                  className={`w-full font-bold py-3 rounded-2xl transition-all mt-4 ${
                    canSubmit && !isSubmitting
                      ? "bg-gradient-to-r from-[#4158d0] to-[#c850c0] text-white hover:opacity-90 shadow-lg"
                      : "bg-[rgba(255,255,255,0.05)] text-[#9ca3af] cursor-not-allowed opacity-50"
                  }`}
                >
                  {isSubmitting ? "Submitting..." : "Submit Documents"}
                </button>
              </div>
            )}
          </div>
        </div>

        <ErrorModal
          isOpen={showError}
          onClose={() => {
            setShowError(false)
            onClose()
          }}
          triggerNotificationOnClose={true}
        />
      </div>
    </>
  )
}
