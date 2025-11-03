"use client"

import { useState } from "react"
import { Plus, QrCode, ChevronRight, ChevronDown, Eye, EyeOff } from "lucide-react"
import { getUserData } from "@/lib/auth"
import { AppFooter } from "@/components/app-footer"
import { FloatingNavigation } from "@/components/floating-navigation"
import { ScanToPayModal } from "@/components/scan-to-pay-modal"
import { useRouter } from "next/navigation"
import { ChangeCardPINModal } from "@/components/change-card-pin-modal"
import { ReplaceCardModal } from "@/components/replace-card-modal"
import { ActivateCardModal } from "@/components/activate-card-modal"
import { useCurrency } from "@/components/currency-context"
import { formatCurrency } from "@/lib/format-currency"

export default function WalletPage() {
  const router = useRouter()
  const { symbol: currencySymbol } = useCurrency()
  const [isScanModalOpen, setIsScanModalOpen] = useState(false)
  const [isCardFrozen, setIsCardFrozen] = useState(true)
  const [showBalance, setShowBalance] = useState(false)
  const [showCardDetails, setShowCardDetails] = useState(false)
  const [isDefaultCard, setIsDefaultCard] = useState(true)
  const [roundUpsEnabled, setRoundUpsEnabled] = useState(true)
  const [manageCardExpanded, setManageCardExpanded] = useState(false)
  const [showChangePINModal, setShowChangePINModal] = useState(false)
  const [showReplaceCardModal, setShowReplaceCardModal] = useState(false)
  const [showActivateCardModal, setShowActivateCardModal] = useState(false)

  const userData = getUserData()
  const cardNumber = "5550 9898 1098 8981"
  const cvv = "628"
  const expiryDate = "12/28"

  const getMaskedCardNumber = () => {
    const lastFour = cardNumber.slice(-4)
    return `••••••••••••${lastFour}`
  }

  const getMaskedCVV = () => {
    return "***"
  }

  const handleChangeCardPIN = () => {
    setShowChangePINModal(true)
  }

  const handleReplaceCard = () => {
    setShowReplaceCardModal(true)
  }

  const handleActivateCard = () => {
    setShowActivateCardModal(true)
  }

  return (
    <div className="min-h-screen bg-background pb-24 lg:pl-64">
      <div className="flex items-center justify-between p-4 max-w-md mx-auto lg:max-w-4xl">
        <h1 className="text-3xl font-bold text-foreground">Wallet</h1>
        <div className="flex items-center gap-3">
          <div className="px-4 py-1.5 rounded-full bg-card border border-border flex items-center gap-2 gradient-shadow-cyan-green">
            <span className="text-sm font-medium text-muted-foreground">0 pts</span>
          </div>
          <button className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:bg-accent transition-colors gradient-hover-cyan-green">
            <Plus className="w-5 h-5 text-foreground" />
          </button>
        </div>
      </div>

      <div className="px-4 max-w-md mx-auto lg:max-w-4xl space-y-4 mt-4">
        {isCardFrozen && (
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 flex items-start gap-3 shadow-lg border border-border gradient-shadow-cyan-green">
            <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-semibold text-foreground mb-1">Your physical card is frozen</h3>
              <p className="text-sm text-muted-foreground">
                Any purchases made with your card will be declined. Your virtual card still works.
              </p>
            </div>
          </div>
        )}

        <div className="flex justify-center">
          <div
            className="relative w-full max-w-sm"
            style={{
              height: "290px",
            }}
          >
            {/* Balance display BEHIND card - revealed when card moves down */}
            <div
              className="absolute left-1/2 -translate-x-1/2 top-0 text-center pointer-events-none"
              style={{
                color: "rgba(255, 255, 255, 0.6)",
              }}
            >
              <div className="text-base font-semibold">
                Balance:{" "}
                <strong style={{ color: "rgba(255, 255, 255, 0.9)" }}>
                  {formatCurrency(Number.parseFloat(userData?.balance || "327078.87"), currencySymbol)}
                </strong>
              </div>
            </div>

            {/* Glass card - moves down to reveal balance behind it */}
            <div
              className="absolute left-0 right-0 w-full rounded-[18px] border overflow-hidden cursor-pointer transition-all duration-500"
              style={{
                height: "240px",
                borderColor: "rgba(255, 255, 255, 0.08)",
                background: "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                boxShadow: "0 6px 25px rgba(0,0,0,0.6), 0 1px 0 rgba(0,0,0,0.4) inset",
                padding: "18px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transform: showBalance ? "translateY(40px)" : "translateY(0)",
              }}
              onClick={() => setShowBalance(!showBalance)}
            >
              {/* Edge glow effect */}
              <div
                className="absolute bottom-2 left-2.5 right-2.5 h-1 rounded-full"
                style={{
                  background: "linear-gradient(90deg, transparent, rgba(0, 200, 255, 0.15))",
                  filter: "blur(4px)",
                  opacity: 0.8,
                }}
              />

              {/* Card content */}
              <div>
                {/* Brand section with eye toggle */}
                <div className="flex items-center justify-between gap-2.5 mb-3">
                  <div
                    className="w-[46px] h-[30px] rounded-2 flex justify-center items-center font-bold text-sm bg-gradient-to-r from-cyan-400 to-green-400 text-slate-900 font-asimov"
                    style={{
                      boxShadow: "inset 0 2px 5px rgba(0,0,0,0.4)",
                    }}
                  >
                    Sroute
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setShowCardDetails(!showCardDetails)
                    }}
                    className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
                    style={{ color: "rgba(255,255,255,0.7)" }}
                  >
                    {showCardDetails ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                </div>

                <div className="font-mono text-lg tracking-widest mb-4" style={{ color: "rgba(255,255,255,0.9)" }}>
                  {showCardDetails ? cardNumber : getMaskedCardNumber()}
                </div>

                <div className="flex justify-between items-center gap-2 text-xs">
                  <div className="flex flex-col gap-0.5">
                    <small style={{ color: "rgba(255,255,255,0.6)", fontSize: "10px" }}>Card Holder</small>
                    <div className="text-base font-semibold" style={{ color: "rgba(255,255,255,0.9)" }}>
                      {userData?.name || "James Green"}
                    </div>
                  </div>
                  <div className="flex flex-col gap-0.5 text-center">
                    <small style={{ color: "rgba(255,255,255,0.6)", fontSize: "10px" }}>VALID THRU</small>
                    <div className="text-base font-semibold" style={{ color: "rgba(255,255,255,0.9)" }}>
                      {expiryDate}
                    </div>
                  </div>
                  <div className="flex flex-col gap-0.5 text-right">
                    <small style={{ color: "rgba(255,255,255,0.6)", fontSize: "10px" }}>CVV</small>
                    <div className="text-base font-semibold" style={{ color: "rgba(255,255,255,0.9)" }}>
                      {showCardDetails ? cvv : getMaskedCVV()}
                    </div>
                  </div>
                </div>
              </div>

              {/* Virtual Debit Card */}
              <div className="text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>
                Virtual Debit Card
              </div>

              {/* Mastercard circles */}
              <div className="absolute bottom-3.5 right-3.5 flex items-center gap-1">
                <div
                  className="w-5 h-5 rounded-full"
                  style={{
                    background: "radial-gradient(circle at 30% 30%, #ff7a00, #ff3b00)",
                    transform: "translateX(4px)",
                  }}
                />
                <div
                  className="w-5 h-5 rounded-full"
                  style={{
                    background: "radial-gradient(circle at 70% 70%, #ffd400, #ffbf00)",
                    transform: "translateX(-4px)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-background dark:bg-card rounded-2xl p-4 flex items-center justify-between shadow-[0_2px_12px_rgba(0,217,255,0.1),0_4px_24px_rgba(16,185,129,0.05)] border border-border">
          <div className="flex items-center gap-3">
            <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1v-2a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1z"
              />
            </svg>
            <span className="text-base font-medium text-foreground">Default card for wallet</span>
          </div>
          <button
            onClick={() => setIsDefaultCard(!isDefaultCard)}
            className={`relative w-14 h-8 rounded-full transition-colors ${isDefaultCard ? "bg-primary" : "bg-muted"}`}
          >
            <div
              className={`absolute top-1 w-6 h-6 bg-card rounded-full transition-transform ${isDefaultCard ? "translate-x-7" : "translate-x-1"}`}
            />
          </button>
        </div>

        <div className="bg-background dark:bg-card rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(0,217,255,0.1),0_4px_24px_rgba(16,185,129,0.05)] border border-border">
          <button
            onClick={() => setManageCardExpanded(!manageCardExpanded)}
            className="w-full p-4 flex items-center justify-between hover:bg-accent/50 transition-colors"
          >
            <span className="text-lg font-semibold text-foreground">Manage card</span>
            {manageCardExpanded ? (
              <ChevronDown className="w-5 h-5 text-foreground" />
            ) : (
              <ChevronRight className="w-5 h-5 text-foreground" />
            )}
          </button>
          {manageCardExpanded && (
            <div className="border-t border-border">
              <div className="p-4 flex items-center justify-between border-b border-border hover:bg-accent/50 transition-colors">
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                  <span className="text-base font-medium text-foreground">Round-ups</span>
                </div>
                <button
                  onClick={() => setRoundUpsEnabled(!roundUpsEnabled)}
                  className={`relative w-14 h-8 rounded-full transition-colors ${roundUpsEnabled ? "bg-primary" : "bg-muted"}`}
                >
                  <div
                    className={`absolute top-1 w-6 h-6 bg-card rounded-full transition-transform ${roundUpsEnabled ? "translate-x-7" : "translate-x-1"}`}
                  />
                </button>
              </div>
              <div className="p-4 flex items-center justify-between border-b border-border hover:bg-accent/50 transition-colors">
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                  <span className="text-base font-medium text-foreground">Freeze card</span>
                </div>
                <button
                  onClick={() => setIsCardFrozen(!isCardFrozen)}
                  className={`relative w-14 h-8 rounded-full transition-colors ${isCardFrozen ? "bg-primary" : "bg-muted"}`}
                >
                  <div
                    className={`absolute top-1 w-6 h-6 bg-card rounded-full transition-transform ${isCardFrozen ? "translate-x-7" : "translate-x-1"}`}
                  />
                </button>
              </div>
              <button
                onClick={handleChangeCardPIN}
                className="w-full p-4 flex items-center justify-between hover:bg-accent/50 transition-colors border-b border-border"
              >
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                    />
                  </svg>
                  <span className="text-base font-medium text-foreground">Change card PIN</span>
                </div>
                <ChevronRight className="w-5 h-5 text-foreground" />
              </button>
              <button
                onClick={handleReplaceCard}
                className="w-full p-4 flex items-center justify-between hover:bg-accent/50 transition-colors border-b border-border"
              >
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                  <span className="text-base font-medium text-foreground">Replace card</span>
                </div>
                <ChevronRight className="w-5 h-5 text-foreground" />
              </button>
              <button
                onClick={handleActivateCard}
                className="w-full p-4 flex items-center justify-between hover:bg-accent/50 transition-colors border-b border-border"
              >
                <div className="flex items-center gap-3">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                    />
                  </svg>
                  <span className="text-base font-medium text-foreground">Activate debit card bought in store</span>
                </div>
                <ChevronRight className="w-5 h-5 text-foreground" />
              </button>
            </div>
          )}
        </div>

        <div className="mt-4">
          <button
            onClick={() => setIsScanModalOpen(true)}
            className="w-full bg-background dark:bg-card border border-border rounded-2xl p-4 flex items-center justify-center gap-3 hover:bg-accent/50 transition-colors shadow-[0_2px_12px_rgba(0,217,255,0.1),0_4px_24px_rgba(16,185,129,0.05)]"
          >
            <QrCode className="w-6 h-6 text-foreground" />
            <span className="text-lg font-medium text-foreground">Scan to pay</span>
          </button>
        </div>

        <div className="relative w-full bg-gradient-to-br from-cyan-900 via-teal-800 to-cyan-900 rounded-2xl p-6 shadow-lg overflow-hidden gradient-hover-cyan-green">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-600 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-teal-700 rounded-full blur-3xl" />
          </div>
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-cyan-100 mb-1">
                Earn points with
                <br />
                any linked card
              </h3>
              <button className="text-sm text-cyan-300 hover:text-cyan-200 transition-colors mt-2">Show details</button>
            </div>
            <div className="relative w-24 h-24">
              <div className="absolute inset-0 bg-cyan-500 rounded-full opacity-80 blur-md" />
              <div className="absolute inset-2 bg-cyan-400 rounded-full flex items-center justify-center">
                <span className="text-4xl font-bold text-cyan-900">{currencySymbol}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-background dark:bg-card rounded-2xl p-6 text-center shadow-[0_2px_12px_rgba(0,217,255,0.1),0_4px_24px_rgba(16,185,129,0.05)] border border-border">
          <h2 className="text-sm font-medium text-muted-foreground mb-2">Sroute Cash</h2>
          <h3 className="text-2xl font-bold text-foreground mb-3">Activate your card</h3>
          <p className="text-sm text-muted-foreground mb-6">Join the millions of customers banking through Sroute™.</p>
          <button className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity gradient-shadow-cyan-green">
            Activate now
          </button>
        </div>
      </div>

      <div className="mt-12">
        <AppFooter />
      </div>

      <ChangeCardPINModal isOpen={showChangePINModal} onClose={() => setShowChangePINModal(false)} />
      <ReplaceCardModal isOpen={showReplaceCardModal} onClose={() => setShowReplaceCardModal(false)} />
      <ActivateCardModal isOpen={showActivateCardModal} onClose={() => setShowActivateCardModal(false)} />

      <FloatingNavigation activeTab="wallet" />

      <ScanToPayModal isOpen={isScanModalOpen} onClose={() => setIsScanModalOpen(false)} />
    </div>
  )
}
