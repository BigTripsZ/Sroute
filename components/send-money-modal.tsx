"use client"

import { useState, useEffect, useRef } from "react"
import { X, Send, Building2, Globe, Camera, Check, AlertCircle } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { formatAmount, getNumericValue } from "@/lib/format-amount"
import { ErrorModal } from "./error-modal"
import { useNotifications } from "@/lib/notifications-context"

type TransferType = "money-beam" | "bank-transfer" | "fx-transfer" | null

interface SendMoneyModalProps {
  isOpen: boolean
  onClose: () => void
}

const EXCHANGE_RATES: Record<string, Record<string, number>> = {
  USD: { EUR: 0.92, GBP: 0.79, JPY: 149.5, USD: 1 },
  EUR: { USD: 1.09, GBP: 0.86, JPY: 162.5, EUR: 1 },
  GBP: { USD: 1.27, EUR: 1.16, JPY: 189.0, GBP: 1 },
  JPY: { USD: 0.0067, EUR: 0.0062, GBP: 0.0053, JPY: 1 },
}

export function SendMoneyModal({ isOpen, onClose }: SendMoneyModalProps) {
  const [step, setStep] = useState<"select" | "recipient" | "amount" | "review" | "success">("select")
  const [transferType, setTransferType] = useState<TransferType>(null)
  const [recipient, setRecipient] = useState({ name: "", iban: "" })
  const [amount, setAmount] = useState("")
  const [note, setNote] = useState("")
  const [scanning, setScanning] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [showCamera, setShowCamera] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [showError, setShowError] = useState(false)

  const [fxData, setFxData] = useState({
    sendAmount: "",
    sendCurrency: "GBP",
    receiveCurrency: "EUR",
    rate: 0.86,
    fee: 1.95,
  })

  const { addNotification } = useNotifications()

  useEffect(() => {
    if (fxData.sendCurrency && fxData.receiveCurrency) {
      const rate = EXCHANGE_RATES[fxData.sendCurrency]?.[fxData.receiveCurrency] || 1
      setFxData((prev) => ({ ...prev, rate }))
    }
  }, [fxData.sendCurrency, fxData.receiveCurrency])

  useEffect(() => {
    if (showCamera && videoRef.current) {
      navigator.mediaDevices
        .getUserMedia({ video: { facingMode: "environment" } })
        .then((stream) => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream
          }
        })
        .catch((err) => {
          console.error("Camera access denied:", err)
          setShowCamera(false)
        })
    }

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks()
        tracks.forEach((track) => track.stop())
      }
    }
  }, [showCamera])

  const handleSelectTransfer = (type: TransferType) => {
    setTransferType(type)
    if (type === "money-beam") {
      setStep("recipient")
    } else if (type === "bank-transfer") {
      setStep("recipient")
    } else if (type === "fx-transfer") {
      setStep("amount")
    }
  }

  const handleBack = () => {
    if (step === "select") {
      onClose()
    } else if (step === "recipient") {
      setStep("select")
    } else if (step === "amount") {
      if (transferType === "fx-transfer") {
        setStep("select")
      } else {
        setStep("recipient")
      }
    } else if (step === "review") {
      setStep("amount")
    } else if (step === "success") {
      handleClose()
    }
  }

  const handleClose = () => {
    setStep("select")
    setTransferType(null)
    setRecipient({ name: "", iban: "" })
    setAmount("")
    setNote("")
    setScanning(false)
    setProcessing(false)
    setShowCamera(false)
    setFxData({ sendAmount: "", sendCurrency: "GBP", receiveCurrency: "EUR", rate: 0.86, fee: 1.95 })
    setShowError(false)
    onClose()
  }

  const handleScanIBAN = () => {
    setShowCamera(true)
  }

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext("2d")
      if (context) {
        context.drawImage(videoRef.current, 0, 0, canvasRef.current.width, canvasRef.current.height)
        // Simulate OCR extraction of IBAN
        const extractedIBAN = "DE89 3704 0044 0532 0130 00"
        setRecipient({ ...recipient, iban: extractedIBAN })
        setShowCamera(false)
      }
    }
  }

  const handleConfirm = async () => {
    if (step === "recipient") {
      setStep("amount")
    } else if (step === "amount") {
      setStep("review")
    } else if (step === "review") {
      setProcessing(true)
      setTimeout(() => {
        setProcessing(false)
        setShowError(true)
      }, 2500)
    }
  }

  const handleErrorClose = () => {
    setShowError(false)
    handleClose()
  }

  const isIBANValid = recipient.iban.replace(/\s/g, "").length >= 15
  const isAmountValid = Number.parseFloat(amount) > 0 || Number.parseFloat(fxData.sendAmount) > 0
  const receiveAmount = (Number.parseFloat(fxData.sendAmount || "0") * fxData.rate).toFixed(2)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />

          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 bg-[#0a0a0a] border-t border-[rgba(255,255,255,0.1)] rounded-t-3xl z-50 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-12 h-1.5 bg-[rgba(255,255,255,0.2)] rounded-full" />
            </div>

            <div className="flex items-center justify-between px-6 py-4 border-b border-[rgba(255,255,255,0.1)]">
              <div>
                <h2 className="text-xl font-bold text-white">Send Money</h2>
                <p className="text-sm text-[#9ca3af]">
                  {step === "select" && "Choose a transfer type"}
                  {step === "recipient" && "Add recipient"}
                  {step === "amount" && transferType === "fx-transfer" && "Foreign currency transfer"}
                  {step === "amount" && transferType !== "fx-transfer" && "Enter amount"}
                  {step === "review" && "Review transfer"}
                  {step === "success" && "Success!"}
                </p>
              </div>
              <button
                onClick={handleClose}
                className="p-2 hover:bg-[rgba(255,255,255,0.05)] rounded-lg transition-colors"
              >
                <X size={20} className="text-white" />
              </button>
            </div>

            <div className="px-6 py-6">
              {/* SELECT TRANSFER TYPE */}
              {step === "select" && (
                <div className="space-y-3">
                  <button
                    onClick={() => handleSelectTransfer("money-beam")}
                    className="w-full p-4 bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] rounded-xl transition-all text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[rgba(6,182,212,0.1)] flex items-center justify-center">
                        <Send size={24} className="text-[#06b6d4]" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">Money Beam</p>
                        <p className="text-sm text-[#9ca3af]">Instant transfer to Sroute friends</p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleSelectTransfer("bank-transfer")}
                    className="w-full p-4 bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] rounded-xl transition-all text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[rgba(16,185,129,0.1)] flex items-center justify-center">
                        <Building2 size={24} className="text-[#10b981]" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">Bank Transfer</p>
                        <p className="text-sm text-[#9ca3af]">Transfer to another bank</p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleSelectTransfer("fx-transfer")}
                    className="w-full p-4 bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] rounded-xl transition-all text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[rgba(139,92,246,0.1)] flex items-center justify-center">
                        <Globe size={24} className="text-[#8b5cf6]" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">Foreign Currency Transfer</p>
                        <p className="text-sm text-[#9ca3af]">Send money in other currencies</p>
                      </div>
                    </div>
                  </button>
                </div>
              )}

              {/* ADD RECIPIENT */}
              {step === "recipient" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white">Recipient Name</label>
                    <input
                      type="text"
                      placeholder="Enter recipient name"
                      value={recipient.name}
                      onChange={(e) => setRecipient({ ...recipient, name: e.target.value })}
                      className="w-full px-4 py-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#06b6d4]"
                    />
                  </div>

                  {transferType === "bank-transfer" && (
                    <div>
                      <label className="block text-sm font-medium mb-2 text-white">IBAN</label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="DE89 3704 0044 0532 0130 00"
                          value={recipient.iban}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\s/g, "")
                            const formatted = value.match(/.{1,4}/g)?.join(" ") || value
                            setRecipient({ ...recipient, iban: formatted })
                          }}
                          className="w-full px-4 py-3 pr-12 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#06b6d4]"
                        />
                        <button
                          onClick={handleScanIBAN}
                          disabled={scanning}
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-2 hover:bg-[rgba(255,255,255,0.05)] rounded-lg transition-colors disabled:opacity-50"
                        >
                          <Camera size={20} className="text-[#9ca3af]" />
                        </button>
                      </div>
                      {recipient.iban && isIBANValid && (
                        <p className="text-sm text-[#10b981] mt-2 flex items-center gap-2">
                          <Check size={16} />
                          IBAN Found!
                        </p>
                      )}
                      {recipient.iban && !isIBANValid && (
                        <p className="text-sm text-[#ef4444] mt-2 flex items-center gap-2">
                          <AlertCircle size={16} />
                          Invalid IBAN
                        </p>
                      )}
                    </div>
                  )}

                  {showCamera && (
                    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center">
                      <div className="relative w-full h-full flex flex-col">
                        <div className="flex items-center justify-between p-4 bg-[#0a0a0a] border-b border-[rgba(255,255,255,0.1)]">
                          <h3 className="text-white font-semibold">Scan IBAN</h3>
                          <button
                            onClick={() => setShowCamera(false)}
                            className="p-2 hover:bg-[rgba(255,255,255,0.05)] rounded-lg transition-colors"
                          >
                            <X size={20} className="text-white" />
                          </button>
                        </div>

                        <div className="flex-1 relative flex items-center justify-center bg-black">
                          <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="w-64 h-40 border-2 border-primary rounded-lg opacity-50" />
                          </div>
                          <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white text-sm text-center">
                            Position IBAN within the frame
                          </p>
                        </div>

                        <div className="p-4 bg-[#0a0a0a] border-t border-[rgba(255,255,255,0.1)] flex gap-3">
                          <button
                            onClick={() => setShowCamera(false)}
                            className="flex-1 px-4 py-3 bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.08)] text-white rounded-lg font-semibold transition-colors"
                          >
                            Cancel
                          </button>
                          <button
                            onClick={handleCapture}
                            className="flex-1 px-4 py-3 bg-primary hover:bg-primary/80 text-white rounded-lg font-semibold transition-colors"
                          >
                            Capture
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* AMOUNT ENTRY */}
              {step === "amount" && transferType !== "fx-transfer" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white">Amount</label>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-white">$</span>
                      <input
                        type="text"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => setAmount(formatAmount(e.target.value))}
                        className="flex-1 text-3xl font-bold bg-transparent border-b-2 border-[#06b6d4] text-white focus:outline-none"
                      />
                    </div>
                    <p className="text-sm text-[#9ca3af] mt-2">Available: $5,000.00</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-white">Note (Optional)</label>
                    <input
                      type="text"
                      placeholder="Add a note"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      className="w-full px-4 py-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#06b6d4]"
                    />
                  </div>

                  {transferType === "bank-transfer" && (
                    <div className="bg-[rgba(6,182,212,0.05)] border border-[rgba(6,182,212,0.2)] p-4 rounded-xl">
                      <p className="text-sm text-[#9ca3af]">
                        Estimated arrival: <span className="text-white font-semibold">1-2 business days</span>
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* FX TRANSFER */}
              {step === "amount" && transferType === "fx-transfer" && (
                <div className="space-y-4">
                  <div className="bg-[rgba(139,92,246,0.05)] border border-[rgba(139,92,246,0.2)] p-5 rounded-xl space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-white">You send</label>
                      <div className="flex items-center gap-2">
                        <select
                          value={fxData.sendCurrency}
                          onChange={(e) => setFxData({ ...fxData, sendCurrency: e.target.value })}
                          className="px-3 py-2 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-lg text-white focus:outline-none"
                        >
                          <option value="GBP">GBP</option>
                          <option value="EUR">EUR</option>
                          <option value="USD">USD</option>
                          <option value="JPY">JPY</option>
                        </select>
                        <input
                          type="text"
                          placeholder="0.00"
                          value={fxData.sendAmount}
                          onChange={(e) => setFxData({ ...fxData, sendAmount: formatAmount(e.target.value) })}
                          className="flex-1 px-3 py-2 bg-[rgba(255,255,255,0.05)] border border-[rgba(139,92,246,0.3)] rounded-lg text-white text-base font-semibold focus:outline-none focus:ring-2 focus:ring-[#8b5cf6]"
                        />
                      </div>
                    </div>

                    <div className="flex justify-center">
                      <div className="w-8 h-8 rounded-full bg-[rgba(139,92,246,0.2)] flex items-center justify-center">
                        <span className="text-[#8b5cf6]">⇅</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2 text-white">Recipient gets</label>
                      <div className="flex items-center gap-2">
                        <select
                          value={fxData.receiveCurrency}
                          onChange={(e) => setFxData({ ...fxData, receiveCurrency: e.target.value })}
                          className="px-3 py-2 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-lg text-white focus:outline-none"
                        >
                          <option value="EUR">EUR</option>
                          <option value="USD">USD</option>
                          <option value="GBP">GBP</option>
                          <option value="JPY">JPY</option>
                        </select>
                        <div className="flex-1 px-3 py-2 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-lg text-white text-base font-semibold">
                          {receiveAmount}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#9ca3af]">Transfer fee:</span>
                      <span className="text-white font-semibold">${fxData.fee.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#9ca3af]">Guaranteed rate:</span>
                      <span className="text-white font-semibold">{fxData.rate.toFixed(4)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#9ca3af]">Delivery ETA:</span>
                      <span className="text-white font-semibold">26th May</span>
                    </div>
                  </div>
                </div>
              )}

              {/* REVIEW */}
              {step === "review" && (
                <div className="space-y-4 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] p-5 rounded-xl">
                  <h3 className="text-lg font-semibold text-white mb-4">Review Transfer</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-[#9ca3af]">Recipient:</span>
                      <span className="font-semibold text-white">{recipient.name}</span>
                    </div>
                    {transferType === "bank-transfer" && (
                      <div className="flex justify-between">
                        <span className="text-[#9ca3af]">IBAN:</span>
                        <span className="font-mono text-sm text-white">{recipient.iban.slice(-8)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-[#9ca3af]">Amount:</span>
                      <span className="font-semibold text-white">
                        {transferType === "fx-transfer" ? `${fxData.sendAmount} ${fxData.sendCurrency}` : `$${amount}`}
                      </span>
                    </div>
                    {transferType === "fx-transfer" && (
                      <>
                        <div className="flex justify-between">
                          <span className="text-[#9ca3af]">Recipient gets:</span>
                          <span className="font-semibold text-white">
                            {receiveAmount} {fxData.receiveCurrency}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#9ca3af]">Fee:</span>
                          <span className="font-semibold text-white">${fxData.fee.toFixed(2)}</span>
                        </div>
                      </>
                    )}
                    {transferType !== "fx-transfer" && (
                      <div className="flex justify-between">
                        <span className="text-[#9ca3af]">Fee:</span>
                        <span className="font-semibold text-white">$0.50</span>
                      </div>
                    )}
                    <div className="border-t border-[rgba(255,255,255,0.1)] pt-3 flex justify-between">
                      <span className="font-semibold text-white">Total:</span>
                      <span className="font-bold text-xl text-[#10b981]">
                        {transferType === "fx-transfer"
                          ? `$${(getNumericValue(fxData.sendAmount) + fxData.fee).toFixed(2)}`
                          : `$${(getNumericValue(amount) + 0.5).toFixed(2)}`}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* SUCCESS */}
              {step === "success" && <ErrorModal isOpen={true} onClose={handleErrorClose} />}
            </div>

            {/* FOOTER */}
            {step !== "success" && !showCamera && (
              <div className="px-6 py-4 border-t border-[rgba(255,255,255,0.1)] flex gap-3">
                <button
                  onClick={handleBack}
                  disabled={processing}
                  className="flex-1 px-4 py-3 bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.08)] disabled:opacity-50 rounded-lg font-semibold transition-colors text-white"
                >
                  {step === "select" ? "Cancel" : "Back"}
                </button>
                {step !== "select" && (
                  <button
                    onClick={handleConfirm}
                    disabled={
                      processing ||
                      (step === "recipient" &&
                        (!recipient.name || (transferType === "bank-transfer" && !isIBANValid))) ||
                      (step === "amount" && !isAmountValid)
                    }
                    className="flex-1 px-4 py-3 bg-[#06b6d4] hover:bg-[#0891b2] disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-colors"
                  >
                    {processing ? "Processing..." : step === "review" ? "Confirm" : "Continue"}
                  </button>
                )}
              </div>
            )}

            {step === "success" && (
              <div className="px-6 py-4 border-t border-[rgba(255,255,255,0.1)] flex gap-3">
                <button
                  onClick={handleClose}
                  className="flex-1 px-4 py-3 bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.08)] text-white rounded-lg font-semibold transition-colors"
                >
                  View Receipt
                </button>
                <button
                  onClick={handleClose}
                  className="flex-1 px-4 py-3 bg-[#06b6d4] hover:bg-[#0891b2] text-white rounded-lg font-semibold transition-colors"
                >
                  Done
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
      <ErrorModal isOpen={showError} onClose={handleErrorClose} />
      <canvas ref={canvasRef} className="hidden" width={640} height={480} />
    </AnimatePresence>
  )
}
