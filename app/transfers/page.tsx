"use client"

import { useState } from "react"
import { ArrowLeft, Globe, Building2, Zap, X } from "lucide-react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FloatingNavigation } from "@/components/floating-navigation"
import { AppFooter } from "@/components/app-footer"
import { ErrorModal } from "@/components/error-modal"

export default function TransfersPage() {
  const router = useRouter()
  const [amount, setAmount] = useState("")
  const [showServices, setShowServices] = useState(false)
  const [selectedService, setSelectedService] = useState<string | null>(null)
  const [showError, setShowError] = useState(false)

  const transferServices = [
    {
      id: "international",
      title: "International Transfer",
      description: "Fast, secure, and affordable global transfers.",
      icon: Globe,
    },
    {
      id: "bank",
      title: "Bank Transfer",
      description: "Seamless transfers to local banks.",
      icon: Building2,
    },
    {
      id: "instant",
      title: "Instant Sroute Transfer",
      description: "Convenient payments via Sroute ID or phone.",
      icon: Zap,
    },
  ]

  const handleContinue = () => {
    if (!selectedService || !amount) {
      setShowServices(true)
      return
    }
    setShowError(true)
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 bg-background z-10 flex items-center p-4 border-b border-border/50">
        <button onClick={() => router.back()} className="mr-4">
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <h1 className="text-xl font-bold text-foreground">Transfer Money</h1>
      </div>

      <div className="px-4 max-w-md mx-auto mt-6 space-y-6">
        {/* Amount Input */}
        <Card className="bg-card dark:bg-card shadow-[0_4px_12px_rgba(0,217,255,0.1),0_4px_24px_rgba(16,185,129,0.05)] border-0">
          <CardContent className="p-6">
            <label className="text-sm text-muted-foreground mb-2 block">Amount</label>
            <div className="flex items-center gap-2">
              <span className="text-4xl font-bold text-foreground">$</span>
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="text-4xl font-bold border-0 p-0 h-auto focus-visible:ring-0"
              />
            </div>
          </CardContent>
        </Card>

        {/* Service Selection */}
        <div>
          <h3 className="text-sm font-semibold text-muted-foreground mb-3">Transfer Service</h3>
          <Card
            onClick={() => setShowServices(true)}
            className="bg-card dark:bg-card shadow-[0_4px_12px_rgba(0,217,255,0.1),0_4px_24px_rgba(16,185,129,0.05)] border-0 cursor-pointer hover:shadow-[0_8px_20px_rgba(6,182,212,0.2),0_4px_12px_rgba(16,185,129,0.1)] transition-all"
          >
            <CardContent className="p-4">
              {selectedService ? (
                <div className="flex items-center gap-3">
                  {transferServices.find((s) => s.id === selectedService)?.icon &&
                    (() => {
                      const Icon = transferServices.find((s) => s.id === selectedService)!.icon
                      return <Icon className="w-5 h-5 text-primary" />
                    })()}
                  <div className="flex-1">
                    <p className="font-medium text-foreground">
                      {transferServices.find((s) => s.id === selectedService)?.title}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-muted-foreground">Select a transfer service</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Continue Button */}
        <Button
          onClick={handleContinue}
          disabled={!amount || !selectedService}
          className="w-full h-14 text-lg font-semibold bg-primary hover:bg-primary/90 hover:shadow-[0_8px_20px_rgba(6,182,212,0.2),0_4px_12px_rgba(16,185,129,0.1)] transition-all"
        >
          Continue
        </Button>
      </div>

      {/* Services Modal */}
      {showServices && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm">
          <div className="absolute inset-0" onClick={() => setShowServices(false)} />
          <div className="absolute bottom-0 left-0 right-0 bg-background rounded-t-3xl p-6 animate-slide-up max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-foreground">Services</h2>
              <button
                onClick={() => setShowServices(false)}
                className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center hover:bg-muted transition-colors"
              >
                <X className="w-5 h-5 text-foreground" />
              </button>
            </div>

            {/* Services List */}
            <div className="space-y-3">
              {transferServices.map((service) => {
                const Icon = service.icon
                return (
                  <Card
                    key={service.id}
                    onClick={() => {
                      setSelectedService(service.id)
                      setShowServices(false)
                    }}
                    className="bg-card dark:bg-card shadow-[0_4px_12px_rgba(0,217,255,0.1),0_4px_24px_rgba(16,185,129,0.05)] border-0 cursor-pointer hover:shadow-[0_8px_20px_rgba(6,182,212,0.2),0_4px_12px_rgba(16,185,129,0.1)] transition-all"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground mb-1">{service.title}</h3>
                          <p className="text-sm text-muted-foreground">{service.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      )}

      <ErrorModal
        isOpen={showError}
        onClose={() => {
          setShowError(false)
          router.push("/wallet")
        }}
      />

      <AppFooter />
      <FloatingNavigation activeTab="wallet" />
    </div>
  )
}
