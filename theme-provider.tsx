"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

interface ApplicationFormProps {
  onSuccess: () => void
}

export function ApplicationForm({ onSuccess }: ApplicationFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    companyRole: "",
    referral: "",
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsLoading(false)
    onSuccess()
  }

  const isFormValid =
    formData.fullName.trim() &&
    formData.phoneNumber.trim() &&
    formData.companyRole.trim() &&
    formData.referral.trim()

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md space-y-6">
      <div className="space-y-2">
        <Label htmlFor="fullName" className="text-xs tracking-wider uppercase text-muted-foreground">
          Full Name
        </Label>
        <Input
          id="fullName"
          name="fullName"
          type="text"
          value={formData.fullName}
          onChange={handleChange}
          required
          autoComplete="name"
          className="h-12 bg-input border-border rounded-none focus:border-accent focus:ring-accent text-foreground placeholder:text-muted-foreground/50"
          placeholder="Enter your full name"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phoneNumber" className="text-xs tracking-wider uppercase text-muted-foreground">
          Phone Number
        </Label>
        <Input
          id="phoneNumber"
          name="phoneNumber"
          type="tel"
          value={formData.phoneNumber}
          onChange={handleChange}
          required
          autoComplete="tel"
          className="h-12 bg-input border-border rounded-none focus:border-accent focus:ring-accent text-foreground placeholder:text-muted-foreground/50"
          placeholder="+1 (555) 000-0000"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="companyRole" className="text-xs tracking-wider uppercase text-muted-foreground">
          Company & Role
        </Label>
        <Input
          id="companyRole"
          name="companyRole"
          type="text"
          value={formData.companyRole}
          onChange={handleChange}
          required
          autoComplete="organization-title"
          className="h-12 bg-input border-border rounded-none focus:border-accent focus:ring-accent text-foreground placeholder:text-muted-foreground/50"
          placeholder="Company, Position"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="referral" className="text-xs tracking-wider uppercase text-muted-foreground">
          Who referred you? <span className="text-accent">*</span>
        </Label>
        <Textarea
          id="referral"
          name="referral"
          value={formData.referral}
          onChange={handleChange}
          required
          rows={3}
          className="bg-input border-border rounded-none focus:border-accent focus:ring-accent text-foreground placeholder:text-muted-foreground/50 resize-none"
          placeholder="Please provide the full name of the member who referred you"
        />
      </div>

      <Button
        type="submit"
        disabled={!isFormValid || isLoading}
        className="w-full h-12 mt-8 bg-foreground text-background hover:bg-accent rounded-none text-sm tracking-widest uppercase font-normal transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {isLoading ? "Submitting..." : "Apply for Membership"}
      </Button>
    </form>
  )
}
