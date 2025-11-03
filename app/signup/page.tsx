"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, CreditCard, AlertTriangle, ChevronRight } from "lucide-react"
import Link from "next/link"
import { saveUserData } from "@/lib/auth"
import { useRouter } from "next/navigation"

type SignupStep = "personal" | "card" | "complete"

export default function SignupPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState<SignupStep>("personal")
  const [isLoading, setIsLoading] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  // Form data for all steps
  const [personalInfo, setPersonalInfo] = useState({
    nationality: "United Kingdom",
    firstName: "",
    lastName: "",
    dateOfBirth: "",
  })

  const [cardInfo, setCardInfo] = useState({
    cardNumber: "",
    cardType: "",
    expirationDate: "",
    securityCode: "",
    billingAddress: "",
  })

  const [selectedOption, setSelectedOption] = useState<"shop" | "send">("send")

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  // Step 1: Personal Info
  const handlePersonalInfoNext = async () => {
    if (!personalInfo.firstName) {
      return
    }
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))

    saveUserData({
      name: `${personalInfo.firstName} ${personalInfo.lastName}`,
      email: "user@sroute.com",
    })

    setIsLoading(false)
    router.push("/verify-contact?from=signup")
  }

  // Step 2: Card (optional)
  const handleCardNext = () => {
    setCurrentStep("complete")
  }

  const handleSkipCard = () => {
    setCurrentStep("complete")
  }

  // Step 3: Complete
  const handleComplete = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    saveUserData({
      name: `${personalInfo.firstName} ${personalInfo.lastName}`,
      email: "user@sroute.com",
    })

    window.location.href = "/dashboard"
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="p-6 flex items-center border-b border-border bg-background">
        <Link href="/landing" className="p-2 hover:bg-muted rounded-full transition-all duration-200">
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </Link>
        <div className="ml-4">
          <h1 className="text-lg font-bold text-foreground">
            <span className="font-bold">Sroute</span>
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-start justify-center px-6 pt-8 pb-32">
        <div className="w-full max-w-2xl">
          {/* Step 1: Personal Info */}
          {currentStep === "personal" && (
            <div className={`transition-all duration-500 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
              <div className="text-center mb-8">
                <h2 className="text-4xl font-bold mb-2 text-foreground">Personal info</h2>
                <p className="text-lg text-muted-foreground">Make sure this matches your official ID.</p>
              </div>

              <div className="space-y-4">
                {/* Nationality */}
                <div>
                  <Label className="text-sm text-muted-foreground mb-2 block">Nationality</Label>
                  <Select
                    value={personalInfo.nationality}
                    onValueChange={(value) => setPersonalInfo({ ...personalInfo, nationality: value })}
                  >
                    <SelectTrigger className="h-14 text-lg border-border rounded-xl bg-card text-foreground">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="United Kingdom">United Kingdom</SelectItem>
                      <SelectItem value="Germany">Germany</SelectItem>
                      <SelectItem value="France">France</SelectItem>
                      <SelectItem value="Italy">Italy</SelectItem>
                      <SelectItem value="Spain">Spain</SelectItem>
                      <SelectItem value="Netherlands">Netherlands</SelectItem>
                      <SelectItem value="Belgium">Belgium</SelectItem>
                      <SelectItem value="Switzerland">Switzerland</SelectItem>
                      <SelectItem value="Austria">Austria</SelectItem>
                      <SelectItem value="Sweden">Sweden</SelectItem>
                      <SelectItem value="Norway">Norway</SelectItem>
                      <SelectItem value="Denmark">Denmark</SelectItem>
                      <SelectItem value="Finland">Finland</SelectItem>
                      <SelectItem value="Ireland">Ireland</SelectItem>
                      <SelectItem value="Portugal">Portugal</SelectItem>
                      <SelectItem value="USA">United States</SelectItem>
                      <SelectItem value="Canada">Canada</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* First Name */}
                <div>
                  <Label className="text-sm text-muted-foreground mb-2 block">First name</Label>
                  <Input
                    value={personalInfo.firstName}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, firstName: e.target.value })}
                    className={`h-14 text-lg rounded-xl bg-card text-foreground ${!personalInfo.firstName && personalInfo.firstName !== "" ? "border-red-500" : "border-border"}`}
                    placeholder="First name"
                  />
                  {!personalInfo.firstName && personalInfo.firstName !== "" && (
                    <div className="flex items-center gap-2 mt-2 text-red-500">
                      <AlertTriangle className="w-4 h-4" />
                      <span className="text-sm">First name is required.</span>
                    </div>
                  )}
                </div>

                {/* Last Name */}
                <div>
                  <Label className="text-sm text-muted-foreground mb-2 block">Last name</Label>
                  <Input
                    value={personalInfo.lastName}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, lastName: e.target.value })}
                    className="h-14 text-lg border-border rounded-xl bg-card text-foreground"
                    placeholder="Last name"
                  />
                </div>

                {/* Date of Birth */}
                <div>
                  <Label className="text-sm text-muted-foreground mb-2 block">Date of birth</Label>
                  <Input
                    type="date"
                    value={personalInfo.dateOfBirth}
                    onChange={(e) => setPersonalInfo({ ...personalInfo, dateOfBirth: e.target.value })}
                    className="h-14 text-lg border-border rounded-xl bg-card text-foreground"
                  />
                </div>

                <Button
                  onClick={handlePersonalInfoNext}
                  disabled={!personalInfo.firstName || isLoading}
                  className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-semibold rounded-full mt-8"
                >
                  {isLoading ? "Creating Account..." : "Next"}
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Link Card */}
          {currentStep === "card" && (
            <div className="transition-all duration-500">
              <div className="text-center mb-8">
                <h2 className="text-4xl font-bold mb-2 text-foreground">Link a card</h2>
              </div>

              <div className="flex justify-center mb-8">
                <div className="w-32 h-32 bg-muted rounded-2xl flex items-center justify-center">
                  <CreditCard className="w-16 h-16 text-muted-foreground" />
                </div>
              </div>

              <div className="space-y-4">
                {/* Card Number */}
                <Input
                  value={cardInfo.cardNumber}
                  onChange={(e) => setCardInfo({ ...cardInfo, cardNumber: e.target.value })}
                  className="h-14 text-lg border-border rounded-xl bg-card text-foreground"
                  placeholder="Debit or credit card number"
                />

                {/* Card Type */}
                <Select
                  value={cardInfo.cardType}
                  onValueChange={(value) => setCardInfo({ ...cardInfo, cardType: value })}
                >
                  <SelectTrigger className="h-14 text-lg border-border rounded-xl bg-card text-foreground">
                    <SelectValue placeholder="Select your card type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="visa">Visa</SelectItem>
                    <SelectItem value="mastercard">Mastercard</SelectItem>
                    <SelectItem value="amex">American Express</SelectItem>
                  </SelectContent>
                </Select>

                {/* Expiration Date */}
                <Input
                  value={cardInfo.expirationDate}
                  onChange={(e) => setCardInfo({ ...cardInfo, expirationDate: e.target.value })}
                  className="h-14 text-lg border-border rounded-xl bg-card text-foreground"
                  placeholder="Expiration date"
                />

                {/* Security Code */}
                <div className="flex gap-4">
                  <Input
                    value={cardInfo.securityCode}
                    onChange={(e) => setCardInfo({ ...cardInfo, securityCode: e.target.value })}
                    className="h-14 text-lg border-border rounded-xl flex-1 bg-card text-foreground"
                    placeholder="Security code"
                    maxLength={4}
                  />
                  <div className="w-16 h-14 bg-muted rounded-xl"></div>
                </div>

                {/* Billing Address */}
                <Select
                  value={cardInfo.billingAddress}
                  onValueChange={(value) => setCardInfo({ ...cardInfo, billingAddress: value })}
                >
                  <SelectTrigger className="h-14 text-lg border-border rounded-xl bg-card text-foreground">
                    <SelectValue placeholder="Billing address" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="address1">
                      {personalInfo.firstName} {personalInfo.lastName}
                    </SelectItem>
                  </SelectContent>
                </Select>

                <Button
                  onClick={handleCardNext}
                  className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-semibold rounded-full mt-8"
                >
                  Link Card
                </Button>

                <button onClick={handleSkipCard} className="w-full text-primary text-lg font-medium mt-4">
                  Not now
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Complete */}
          {currentStep === "complete" && (
            <div className="transition-all duration-500 text-center">
              <h2 className="text-4xl font-bold mb-2 text-foreground">You are in! What's next?</h2>
              <p className="text-lg text-muted-foreground mb-12">
                Send payments and shop with ease with your new account
              </p>

              <div className="space-y-4 max-w-xl mx-auto">
                {/* Shop Option */}
                <button
                  onClick={() => setSelectedOption("shop")}
                  className={`w-full p-6 rounded-2xl border-2 transition-all ${
                    selectedOption === "shop" ? "border-primary bg-primary/10" : "border-border bg-card"
                  } flex items-center justify-between hover:border-primary`}
                >
                  <div className="text-left">
                    <h3 className="text-xl font-bold mb-1 text-foreground">
                      Shop with <span className="font-bold">Sroute</span>
                    </h3>
                    <p className="text-muted-foreground">Speed through checkout at millions of online shops.</p>
                  </div>
                  <ChevronRight className="w-6 h-6 text-muted-foreground" />
                </button>

                {/* Send Payments Option */}
                <button
                  onClick={() => setSelectedOption("send")}
                  className={`w-full p-6 rounded-2xl border-2 transition-all ${
                    selectedOption === "send" ? "border-primary bg-primary/10" : "border-border bg-card"
                  } flex items-center justify-between hover:border-primary`}
                >
                  <div className="text-left">
                    <h3 className="text-xl font-bold mb-1 text-foreground">Send Payments</h3>
                    <p className="text-muted-foreground">Send payments for goods and services.</p>
                  </div>
                  <ChevronRight className="w-6 h-6 text-muted-foreground" />
                </button>

                <Button
                  onClick={handleComplete}
                  disabled={isLoading}
                  className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-semibold rounded-full mt-8"
                >
                  {isLoading ? "Setting up..." : "Continue to Dashboard"}
                </Button>

                <button className="w-full text-primary text-lg font-medium mt-4">
                  Not Sure? Add card to use later.
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-background text-muted-foreground px-6 py-8 text-center text-sm leading-relaxed">
        <p>
          <span className="font-bold text-foreground">Sroute</span> is a financial technology company, not a bank.
          Banking services are provided by Coastal Community Bank or Lead Bank, Members FDIC.{" "}
          <span className="font-bold">Sroute</span> Later loans are powered by Klarna and issued by their lending
          partners. <span className="font-bold">Sroute</span> CashRewards Mastercard is issued by Synchrony Bank
          pursuant to a license by Mastercard International Incorporated. The <span className="font-bold">Sroute</span>{" "}
          Walmart Spend Card is issued by Synchrony Bank.
        </p>
      </div>
    </div>
  )
}
