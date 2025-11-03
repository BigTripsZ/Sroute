"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Camera } from "lucide-react"
import { useRouter } from "next/navigation"

export default function EditProfilePage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: "Mosarof Hossain",
    email: "mosarof@graphic.com",
    dateOfBirth: "22 March 1999",
    phone: "+8801765l-21406",
    location: "Chandpur, Chittagong, Bangladesh",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSave = () => {
    alert("Profile updated successfully!")
    router.back()
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      <div className="px-4 pt-6 pb-6 max-w-[430px] mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <h1 className="text-2xl font-bold text-foreground">Edit Profile</h1>
        </div>

        {/* Photo Upload */}
        <Card className="bg-background dark:bg-card border border-border rounded-[14px] mb-6 shadow-[0_2px_12px_rgba(0,217,255,0.1),0_4px_24px_rgba(16,185,129,0.05)]">
          <CardContent className="p-6">
            <div className="flex flex-col items-center">
              <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center mb-4 relative">
                <Camera className="w-8 h-8 text-primary" />
                <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center hover:bg-primary/80 transition-colors">
                  <span className="text-white text-lg">+</span>
                </button>
              </div>
              <p className="text-sm font-semibold text-foreground">Photo Upload+</p>
            </div>
          </CardContent>
        </Card>

        {/* Form Fields */}
        <div className="space-y-4 mb-8">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Full Name</label>
            <Input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="h-12 rounded-lg bg-card border-border"
              icon="👤"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="h-12 rounded-lg bg-card border-border"
              icon="✉️"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Date of Birth</label>
            <Input
              type="text"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleInputChange}
              className="h-12 rounded-lg bg-card border-border"
              icon="📅"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Phone Number</label>
            <Input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="h-12 rounded-lg bg-card border-border"
              icon="☎️"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Location</label>
            <Input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              className="h-12 rounded-lg bg-card border-border"
              icon="📍"
            />
          </div>
        </div>

        {/* Save Button */}
        <Button
          onClick={handleSave}
          className="w-full h-14 rounded-lg bg-primary text-primary-foreground font-semibold text-lg hover:shadow-[0_8px_20px_rgba(6,182,212,0.3)] transition-all"
        >
          Save Now
        </Button>
      </div>
    </div>
  )
}
