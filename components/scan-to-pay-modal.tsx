"use client"

import { useState, useRef, useEffect } from "react"
import { X, QrCode, ShoppingBag, Calendar, Download } from "lucide-react"

interface ScanToPayModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ScanToPayModal({ isOpen, onClose }: ScanToPayModalProps) {
  const [isScanning, setIsScanning] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        streamRef.current = stream
      }
      setIsScanning(true)
    } catch (error) {
      console.error("[v0] Error accessing camera:", error)
      alert("Unable to access camera. Please check permissions.")
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    setIsScanning(false)
  }

  useEffect(() => {
    if (!isOpen) {
      stopCamera()
    }
  }, [isOpen])

  if (!isOpen) return null

  if (isScanning) {
    return (
      <div className="fixed inset-0 z-50 bg-black">
        <div className="relative w-full h-full">
          <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />

          {/* Scanning overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-64 h-64">
              <div className="absolute inset-0 border-2 border-primary rounded-2xl" />
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-2xl" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-2xl" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-2xl" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-2xl" />
            </div>
          </div>

          {/* Close button */}
          <button
            onClick={() => {
              stopCamera()
              onClose()
            }}
            className="absolute top-4 right-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Instructions */}
          <div className="absolute bottom-8 left-0 right-0 text-center">
            <p className="text-white text-lg font-medium">Position QR code or barcode within frame</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Modal content */}
      <div className="relative w-full max-w-md mx-auto bg-card rounded-t-3xl shadow-2xl animate-slide-up">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-foreground">$1 cash back on $75+</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-accent transition-colors"
            >
              <X className="w-5 h-5 text-foreground" />
            </button>
          </div>

          {/* Deal details */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                <ShoppingBag className="w-5 h-5 text-foreground" />
              </div>
              <p className="text-foreground pt-2">Check out with your One Pay wallet at Walmart</p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                <Calendar className="w-5 h-5 text-foreground" />
              </div>
              <p className="text-foreground pt-2">Ends Jan 4 at 2:59 AM</p>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                <Download className="w-5 h-5 text-foreground" />
              </div>
              <p className="text-foreground pt-2">Cash back instantly added to Savings</p>
            </div>
          </div>

          {/* Scan to pay button */}
          <button
            onClick={startCamera}
            className="w-full bg-foreground text-background rounded-2xl p-4 flex items-center justify-center gap-3 hover:opacity-90 transition-opacity font-medium text-lg"
          >
            <QrCode className="w-6 h-6" />
            <span>Scan to pay</span>
          </button>

          {/* Disclaimer */}
          <p className="text-xs text-muted-foreground text-center leading-relaxed">
            Cash back can be redeemed into a One Cash account only. Banking services provided by Coastal Community Bank,
            Member FDIC. <button className="underline hover:text-foreground transition-colors">See terms</button>
          </p>
        </div>
      </div>
    </div>
  )
}
