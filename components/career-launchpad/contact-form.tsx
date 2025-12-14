"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState, useEffect, useRef } from "react"
import { User, Mail, Phone, Target, CheckCircle2, Sparkles, ArrowRight } from "lucide-react"

const features = [
  "Free career counseling session",
  "Personalized learning path",
  "Flexible payment options",
  "24/7 mentor support",
]

export function ContactForm() {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
  })
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
  })
  const [focusedField, setFocusedField] = useState<string | null>(null)
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validatePhone = (phone: string) => {
    const phoneRegex = /^[0-9]{10}$/
    const digitsOnly = phone.replace(/[^0-9]/g, "")
    return phoneRegex.test(digitsOnly) && digitsOnly.length === 10
  }

  const validateForm = () => {
    const newErrors = { name: "", email: "", phone: "", interest: "" }
    let isValid = true

    if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters"
      isValid = false
    }

    if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email address"
      isValid = false
    }

    if (!validatePhone(formData.phone)) {
      newErrors.phone = "Please enter exactly 10 digits (numbers only)"
      isValid = false
    }

    if (formData.interest.trim().length < 3) {
      newErrors.interest = "Please enter your area of interest"
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      alert("Thank you for your interest! We'll contact you soon.")
      setFormData({ name: "", email: "", phone: "", interest: "" })
      setErrors({ name: "", email: "", phone: "", interest: "" })
    }
  }

  return (
    <section ref={sectionRef} className="py-8 sm:py-10 md:py-12 lg:py-16 px-2 sm:px-3 md:px-4 bg-white">
      <div className="w-full mx-auto">
        <div
          className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="inline-flex items-center gap-2 bg-[#0F203A]/10 text-[#0F203A] px-5 py-2 rounded-full text-sm font-bold mb-4">
            <Sparkles className="h-4 w-4" />
            Start Your Journey
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F203A] mb-3 sm:mb-4">Get Started Today</h2>
          <p className="text-[#0F203A]/60 max-w-2xl mx-auto text-base sm:text-lg px-2 sm:px-0">
            Fill out the form below and our team will reach out to you within 24 hours
          </p>
        </div>

        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Left - Info - Enhanced */}
          <div className="bg-gradient-to-br from-[#0F203A] via-[#162a48] to-[#1d3a5f] rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 text-white relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#BFA4F6]/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#78B9F5]/10 rounded-full blur-3xl" />

            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold mb-6">Why Choose Us?</h3>
              <p className="text-white/70 mb-8 leading-relaxed text-lg">
                Join our comprehensive program and transform your career with expert guidance, real-world projects, and
                guaranteed placement support.
              </p>

              <div className="space-y-4 mb-8">
                {features.map((feature, index) => {
                  const isHovered = hoveredFeature === index
                  return (
                    <div
                      key={index}
                      className={`flex items-center gap-4 p-3 rounded-xl transition-all duration-300 cursor-pointer ${
                        isHovered ? "bg-white/10 translate-x-2" : ""
                      }`}
                      onMouseEnter={() => setHoveredFeature(index)}
                      onMouseLeave={() => setHoveredFeature(null)}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                          isHovered ? "bg-[#BFA4F6] scale-110" : "bg-[#BFA4F6]/20"
                        }`}
                      >
                        <CheckCircle2 className="h-5 w-5 text-white" />
                      </div>
                      <span className="text-white/90 font-medium">{feature}</span>
                    </div>
                  )
                })}
              </div>

              {/* Stats - Enhanced */}
              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10">
                <div className="text-center p-4 bg-white/5 rounded-2xl">
                  <div className="text-4xl font-bold text-[#BFA4F6]">500+</div>
                  <div className="text-sm text-white/60 mt-1">Students Placed</div>
                </div>
                <div className="text-center p-4 bg-white/5 rounded-2xl">
                  <div className="text-4xl font-bold text-[#78B9F5]">95%</div>
                  <div className="text-sm text-white/60 mt-1">Success Rate</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Form - Enhanced */}
          <Card className="relative border-0 shadow-2xl shadow-[#BFA4F6]/20 rounded-3xl overflow-hidden group">
            {/* Gradient border effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#BFA4F6] via-[#78B9F5] to-[#BFA4F6] opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" style={{ padding: '2px' }}>
              <div className="absolute inset-[2px] bg-white rounded-3xl" />
            </div>
            <CardContent className="relative z-10 p-8 md:p-10 bg-white rounded-3xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[#0F203A] font-semibold flex items-center gap-2">
                    <User className="h-4 w-4 text-[#BFA4F6]" />
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value })
                      if (errors.name) setErrors({ ...errors, name: "" })
                    }}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`border-2 py-6 rounded-xl text-base transition-all duration-300 ${
                      errors.name
                        ? "border-red-500 ring-4 ring-red-500/20"
                        : focusedField === "name"
                        ? "border-[#BFA4F6] ring-4 ring-[#BFA4F6]/20 scale-[1.01]"
                        : "border-[#0F203A]/10"
                    }`}
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[#0F203A] font-semibold flex items-center gap-2">
                    <Mail className="h-4 w-4 text-[#BFA4F6]" />
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value })
                      if (errors.email) setErrors({ ...errors, email: "" })
                    }}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`border-2 py-6 rounded-xl text-base transition-all duration-300 ${
                      errors.email
                        ? "border-red-500 ring-4 ring-red-500/20"
                        : focusedField === "email"
                        ? "border-[#BFA4F6] ring-4 ring-[#BFA4F6]/20 scale-[1.01]"
                        : "border-[#0F203A]/10"
                    }`}
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-[#0F203A] font-semibold flex items-center gap-2">
                    <Phone className="h-4 w-4 text-[#BFA4F6]" />
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Enter 10-digit phone number"
                    value={formData.phone}
                    onChange={(e) => {
                      const value = e.target.value.replace(/[^0-9]/g, "").slice(0, 10)
                      setFormData({ ...formData, phone: value })
                      if (errors.phone) setErrors({ ...errors, phone: "" })
                    }}
                    onFocus={() => setFocusedField("phone")}
                    onBlur={() => setFocusedField(null)}
                    required
                    maxLength={10}
                    pattern="[0-9]{10}"
                    className={`border-2 py-6 rounded-xl text-base transition-all duration-300 ${
                      errors.phone
                        ? "border-red-500 ring-4 ring-red-500/20"
                        : focusedField === "phone"
                        ? "border-[#BFA4F6] ring-4 ring-[#BFA4F6]/20 scale-[1.01]"
                        : "border-[#0F203A]/10"
                    }`}
                  />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                  {formData.phone && formData.phone.length < 10 && !errors.phone && (
                    <p className="text-[#BFA4F6] text-sm mt-1">{formData.phone.length}/10 digits</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="interest" className="text-[#0F203A] font-semibold flex items-center gap-2">
                    <Target className="h-4 w-4 text-[#BFA4F6]" />
                    Area of Interest
                  </Label>
                  <Input
                    id="interest"
                    placeholder="e.g., Software Development, Data Science"
                    value={formData.interest}
                    onChange={(e) => {
                      setFormData({ ...formData, interest: e.target.value })
                      if (errors.interest) setErrors({ ...errors, interest: "" })
                    }}
                    onFocus={() => setFocusedField("interest")}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`border-2 py-6 rounded-xl text-base transition-all duration-300 ${
                      errors.interest
                        ? "border-red-500 ring-4 ring-red-500/20"
                        : focusedField === "interest"
                        ? "border-[#BFA4F6] ring-4 ring-[#BFA4F6]/20 scale-[1.01]"
                        : "border-[#0F203A]/10"
                    }`}
                  />
                  {errors.interest && <p className="text-red-500 text-sm mt-1">{errors.interest}</p>}
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#BFA4F6] via-[#a88be8] to-[#78B9F5] hover:from-[#ab8be3] hover:via-[#9678d4] hover:to-[#5a9fd8] hover:scale-[1.02] hover:shadow-2xl hover:shadow-[#BFA4F6]/40 text-white font-bold py-7 text-lg transition-all duration-300 rounded-xl group relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center">
                    Submit Application
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform" />
                  </span>
                  {/* Shine effect */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                </Button>

                <p className="text-center text-sm text-[#0F203A]/50">
                  By submitting, you agree to our Terms of Service and Privacy Policy
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
