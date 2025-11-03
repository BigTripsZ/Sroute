"use client"

import { useState } from "react"
import { X, CreditCard, Wallet, Building2, Copy, Check, MapPin, Apple } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { formatAmount, getNumericValue } from "@/lib/format-amount"
import { ErrorModal } from "./error-modal"
import { useNotifications } from "@/lib/notifications-context"

type FundingMethod = "card" | "wallet" | "bank-transfer" | "cash-deposit" | null
type WalletType = "apple-pay" | "google-pay" | "paypal" | null

interface AddMoneyModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AddMoneyModal({ isOpen, onClose }: AddMoneyModalProps) {
  const [step, setStep] = useState<"select" | "details" | "wallet-select" | "confirm" | "success">("select")
  const [method, setMethod] = useState<FundingMethod>(null)
  const [selectedWallet, setSelectedWallet] = useState<WalletType>(null)
  const [amount, setAmount] = useState("")
  const [cardDetails, setCardDetails] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
  })
  const [copied, setCopied] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [showError, setShowError] = useState(false)

  const userIBAN = "DE89 3704 0044 0532 0130 00"
  const userBIC = "COBADEFFXXX"

  const { addNotification } = useNotifications()

  const handleSelectMethod = (selectedMethod: FundingMethod) => {
    setMethod(selectedMethod)
    if (selectedMethod === "wallet") {
      setStep("wallet-select")
    } else if (selectedMethod === "bank-transfer") {
      setStep("details")
    } else if (selectedMethod === "cash-deposit") {
      setStep("details")
    } else {
      setStep("details")
    }
  }

  const handleBack = () => {
    if (step === "select") {
      onClose()
    } else if (step === "wallet-select") {
      setStep("select")
    } else if (step === "details") {
      if (method === "wallet") {
        setStep("wallet-select")
      } else {
        setStep("select")
      }
    } else if (step === "confirm") {
      setStep("details")
    } else if (step === "success") {
      handleClose()
    }
  }

  const handleClose = () => {
    setStep("select")
    setMethod(null)
    setSelectedWallet(null)
    setAmount("")
    setCardDetails({ number: "", expiry: "", cvv: "", name: "" })
    setCopied(false)
    setProcessing(false)
    setShowError(false)
    onClose()
  }

  const handleErrorClose = () => {
    setShowError(false)
    handleClose()
  }

  const handleCopyIBAN = () => {
    navigator.clipboard.writeText(userIBAN)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleWalletSelect = (wallet: WalletType) => {
    setSelectedWallet(wallet)
    setStep("details")
  }

  const handleConfirm = async () => {
    if (step === "details" && method === "card") {
      setStep("confirm")
    } else if (step === "details" && method === "wallet") {
      setProcessing(true)
      setTimeout(() => {
        setProcessing(false)
        setShowError(true)
      }, 2000)
    } else if (step === "confirm") {
      setProcessing(true)
      setTimeout(() => {
        setProcessing(false)
        setShowError(true)
      }, 2500)
    }
  }

  const isCardFormValid = cardDetails.number.length >= 16 && cardDetails.expiry && cardDetails.cvv && cardDetails.name
  const isAmountValid = getNumericValue(amount) > 0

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
                <h2 className="text-xl font-bold text-white">Add Money</h2>
                <p className="text-sm text-[#9ca3af]">
                  {step === "select" && "Choose a funding method"}
                  {step === "wallet-select" && "Select your wallet"}
                  {step === "details" && method === "bank-transfer" && "Your account details"}
                  {step === "details" && method === "cash-deposit" && "Deposit instructions"}
                  {step === "details" && (method === "card" || method === "wallet") && "Enter amount"}
                  {step === "confirm" && "Confirm transaction"}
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
              {/* SELECT METHOD */}
              {step === "select" && (
                <div className="space-y-3">
                  <button
                    onClick={() => handleSelectMethod("bank-transfer")}
                    className="w-full p-4 bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] rounded-xl transition-all text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[rgba(6,182,212,0.1)] flex items-center justify-center">
                        <Building2 size={24} className="text-[#06b6d4]" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">Bank Transfer</p>
                        <p className="text-sm text-[#9ca3af]">Add funds via standard transfer</p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleSelectMethod("card")}
                    className="w-full p-4 bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] rounded-xl transition-all text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[rgba(16,185,129,0.1)] flex items-center justify-center">
                        <CreditCard size={24} className="text-[#10b981]" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">Debit/Credit Card</p>
                        <p className="text-sm text-[#9ca3af]">Top up instantly using your card</p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleSelectMethod("wallet")}
                    className="w-full p-4 bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] rounded-xl transition-all text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[rgba(139,92,246,0.1)] flex items-center justify-center">
                        <Wallet size={24} className="text-[#8b5cf6]" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">Digital Wallet</p>
                        <p className="text-sm text-[#9ca3af]">Apple Pay, Google Pay, PayPal</p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleSelectMethod("cash-deposit")}
                    className="w-full p-4 bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] rounded-xl transition-all text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[rgba(251,191,36,0.1)] flex items-center justify-center">
                        <MapPin size={24} className="text-[#fbbf24]" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">Cash or Check Deposit</p>
                        <p className="text-sm text-[#9ca3af]">Deposit at a physical branch</p>
                      </div>
                    </div>
                  </button>
                </div>
              )}

              {/* WALLET SELECT */}
              {step === "wallet-select" && (
                <div className="space-y-3">
                  <button
                    onClick={() => handleWalletSelect("apple-pay")}
                    className="w-full p-4 bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] rounded-xl transition-all"
                  >
                    <div className="flex items-center justify-center gap-3">
                      <Apple size={32} className="text-white" />
                      <span className="text-lg font-semibold text-white">Apple Pay</span>
                    </div>
                  </button>

                  <button
                    onClick={() => handleWalletSelect("google-pay")}
                    className="w-full p-4 bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] rounded-xl transition-all"
                  >
                    <div className="flex items-center justify-center gap-3">
                      <span className="text-2xl">G</span>
                      <span className="text-lg font-semibold text-white">Google Pay</span>
                    </div>
                  </button>

                  <button
                    onClick={() => handleWalletSelect("paypal")}
                    className="w-full p-4 bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] rounded-xl transition-all"
                  >
                    <div className="flex items-center justify-center gap-3">
                      <span className="text-2xl font-bold text-[#0070ba]">P</span>
                      <span className="text-lg font-semibold text-white">PayPal</span>
                    </div>
                  </button>
                </div>
              )}

              {/* BANK TRANSFER DETAILS */}
              {step === "details" && method === "bank-transfer" && (
                <div className="space-y-4">
                  <div className="bg-[rgba(6,182,212,0.05)] border border-[rgba(6,182,212,0.2)] p-5 rounded-xl space-y-4">
                    <p className="text-sm font-semibold text-white">
                      Use these details to transfer from your other bank
                    </p>
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-[#9ca3af] mb-1">IBAN</p>
                        <p className="font-mono text-base text-white">{userIBAN}</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#9ca3af] mb-1">BIC</p>
                        <p className="font-mono text-base text-white">{userBIC}</p>
                      </div>
                    </div>
                    <button
                      onClick={handleCopyIBAN}
                      className="w-full mt-4 px-4 py-3 bg-[#06b6d4] hover:bg-[#0891b2] text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                      {copied ? (
                        <>
                          <Check size={18} />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy size={18} />
                          Copy Account Details
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-[#9ca3af] text-center">
                    Funds will arrive in your account within 1-2 business days
                  </p>
                </div>
              )}

              {/* CASH DEPOSIT INSTRUCTIONS */}
              {step === "details" && method === "cash-deposit" && (
                <div className="space-y-4">
                  <div className="bg-[rgba(251,191,36,0.05)] border border-[rgba(251,191,36,0.2)] p-5 rounded-xl space-y-4">
                    <p className="text-sm font-semibold text-white mb-3">How to deposit cash or check:</p>
                    <ol className="space-y-3 text-sm text-[#d1d5db]">
                      <li className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[rgba(251,191,36,0.2)] flex items-center justify-center text-xs font-bold">
                          1
                        </span>
                        <span>Visit a partner bank or ATM that supports deposits</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[rgba(251,191,36,0.2)] flex items-center justify-center text-xs font-bold">
                          2
                        </span>
                        <span>Provide your Sroute account details (IBAN & Name)</span>
                      </li>
                      <li className="flex gap-3">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[rgba(251,191,36,0.2)] flex items-center justify-center text-xs font-bold">
                          3
                        </span>
                        <span>The amount will reflect in your account once processed (1-3 business days)</span>
                      </li>
                    </ol>
                    <button className="w-full mt-4 px-4 py-3 bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.1)] text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2">
                      <MapPin size={18} />
                      Find Nearby Branches
                    </button>
                  </div>
                </div>
              )}

              {/* CARD FORM */}
              {step === "details" && method === "card" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white">Card Number</label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                      value={cardDetails.number}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\s/g, "")
                        const formatted = value.match(/.{1,4}/g)?.join(" ") || value
                        setCardDetails({ ...cardDetails, number: formatted })
                      }}
                      className="w-full px-4 py-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#06b6d4]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-white">Expiry</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        maxLength={5}
                        value={cardDetails.expiry}
                        onChange={(e) => {
                          let value = e.target.value.replace(/\D/g, "")
                          if (value.length >= 2) {
                            value = value.slice(0, 2) + "/" + value.slice(2, 4)
                          }
                          setCardDetails({ ...cardDetails, expiry: value })
                        }}
                        className="w-full px-4 py-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#06b6d4]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-white">CVV</label>
                      <input
                        type="text"
                        placeholder="123"
                        maxLength={3}
                        value={cardDetails.cvv}
                        onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value.replace(/\D/g, "") })}
                        className="w-full px-4 py-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#06b6d4]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white">Name on Card</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={cardDetails.name}
                      onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                      className="w-full px-4 py-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#06b6d4]"
                    />
                  </div>
                  <div className="pt-4">
                    <label className="block text-sm font-medium mb-2 text-white">Amount</label>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-white">$</span>
                      <input
                        type="text"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => {
                          const formatted = formatAmount(e.target.value)
                          setAmount(formatted)
                        }}
                        className="flex-1 text-3xl font-bold bg-transparent border-b-2 border-[#06b6d4] text-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* WALLET AMOUNT */}
              {step === "details" && method === "wallet" && (
                <div className="space-y-4">
                  <div className="bg-[rgba(139,92,246,0.05)] border border-[rgba(139,92,246,0.2)] p-4 rounded-xl">
                    <p className="text-sm text-white mb-2">Selected Wallet</p>
                    <p className="text-lg font-semibold text-white capitalize">{selectedWallet?.replace("-", " ")}</p>
                  </div>
                  <div className="pt-4">
                    <label className="block text-sm font-medium mb-2 text-white">Amount</label>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-white">$</span>
                      <input
                        type="text"
                        placeholder="0.00"
                        value={amount}
                        onChange={(e) => {
                          const formatted = formatAmount(e.target.value)
                          setAmount(formatted)
                        }}
                        className="flex-1 text-3xl font-bold bg-transparent border-b-2 border-[#8b5cf6] text-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* CONFIRM */}
              {step === "confirm" && (
                <div className="space-y-4 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] p-5 rounded-xl">
                  <h3 className="text-lg font-semibold text-white mb-4">Review Transaction</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-[#9ca3af]">Method:</span>
                      <span className="font-semibold text-white capitalize">{method?.replace("-", " ")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#9ca3af]">Amount:</span>
                      <span className="font-semibold text-white">${amount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#9ca3af]">Fee:</span>
                      <span className="font-semibold text-white">$0.00</span>
                    </div>
                    <div className="border-t border-[rgba(255,255,255,0.1)] pt-3 flex justify-between">
                      <span className="font-semibold text-white">Total:</span>
                      <span className="font-bold text-xl text-[#10b981]">${amount}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* SUCCESS */}
              {step === "success" && (
                <ErrorModal
                  isOpen={true}
                  onClose={() => {
                    setShowError(false)
                    handleClose()
                  }}
                />
              )}
            </div>

            {/* FOOTER */}
            {step !== "success" && method !== "bank-transfer" && method !== "cash-deposit" && (
              <div className="px-6 py-4 border-t border-[rgba(255,255,255,0.1)] flex gap-3">
                <button
                  onClick={handleBack}
                  disabled={processing}
                  className="flex-1 px-4 py-3 bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.08)] disabled:opacity-50 rounded-lg font-semibold transition-colors text-white"
                >
                  {step === "select" ? "Cancel" : "Back"}
                </button>
                {step !== "select" && step !== "wallet-select" && (
                  <button
                    onClick={handleConfirm}
                    disabled={
                      processing ||
                      (step === "details" && method === "card" && (!isCardFormValid || !isAmountValid)) ||
                      (step === "details" && method === "wallet" && !isAmountValid)
                    }
                    className="flex-1 px-4 py-3 bg-[#06b6d4] hover:bg-[#0891b2] disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-colors"
                  >
                    {processing ? "Processing..." : step === "confirm" ? "Complete" : "Continue"}
                  </button>
                )}
              </div>
            )}

            {step === "success" && (
              <div className="px-6 py-4 border-t border-[rgba(255,255,255,0.1)]">
                <button
                  onClick={handleClose}
                  className="w-full px-4 py-3 bg-[#06b6d4] hover:bg-[#0891b2] text-white rounded-lg font-semibold transition-colors"
                >
                  Done
                </button>
              </div>
            )}

            {(method === "bank-transfer" || method === "cash-deposit") && step === "details" && (
              <div className="px-6 py-4 border-t border-[rgba(255,255,255,0.1)]">
                <button
                  onClick={handleClose}
                  className="w-full px-4 py-3 bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.08)] text-white rounded-lg font-semibold transition-colors"
                >
                  Done
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
      <ErrorModal isOpen={showError} onClose={handleErrorClose} />
    </AnimatePresence>
  )
}
