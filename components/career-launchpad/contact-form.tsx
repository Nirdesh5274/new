"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState, useEffect, useRef } from "react"
import { Send, User, Mail, Phone, Target, CheckCircle2 } from "lucide-react"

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
  const [focusedField, setFocusedField] = useState<string | null>(null)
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Thank you for your interest! We'll contact you soon.")
    setFormData({ name: "", email: "", phone: "", interest: "" })
  }

  return (
    <section ref={sectionRef} className="py-16 md:py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div
          className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="inline-block bg-[#0F203A]/10 text-[#0F203A] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Start Your Journey
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F203A] mb-4">Get Started Today</h2>
          <p className="text-[#0F203A]/60 max-w-2xl mx-auto">
            Fill out the form below and our team will reach out to you within 24 hours
          </p>
        </div>

        <div
          className={`grid md:grid-cols-2 gap-8 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Left - Info */}
          <div className="bg-gradient-to-br from-[#0F203A] to-[#1a2f52] rounded-3xl p-8 md:p-10 text-white">
            <h3 className="text-2xl font-bold mb-6">Why Choose Us?</h3>
            <p className="text-white/70 mb-8 leading-relaxed">
              Join our comprehensive program and transform your career with expert guidance, real-world projects, and
              guaranteed placement support.
            </p>

            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#BFA4F6]/20 rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="h-4 w-4 text-[#BFA4F6]" />
                  </div>
                  <span className="text-white/90">{feature}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
              <div>
                <div className="text-3xl font-bold text-[#BFA4F6]">500+</div>
                <div className="text-sm text-white/60">Students Placed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-[#78B9F5]">95%</div>
                <div className="text-sm text-white/60">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <Card className="border-0 shadow-xl shadow-[#BFA4F6]/10 rounded-3xl overflow-hidden">
            <CardContent className="p-8 md:p-10">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[#0F203A] font-medium flex items-center gap-2">
                    <User className="h-4 w-4 text-[#BFA4F6]" />
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`border-2 py-6 rounded-xl transition-all duration-300 ${
                      focusedField === "name" ? "border-[#BFA4F6] ring-2 ring-[#BFA4F6]/20" : "border-[#0F203A]/10"
                    }`}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[#0F203A] font-medium flex items-center gap-2">
                    <Mail className="h-4 w-4 text-[#BFA4F6]" />
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`border-2 py-6 rounded-xl transition-all duration-300 ${
                      focusedField === "email" ? "border-[#BFA4F6] ring-2 ring-[#BFA4F6]/20" : "border-[#0F203A]/10"
                    }`}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-[#0F203A] font-medium flex items-center gap-2">
                    <Phone className="h-4 w-4 text-[#BFA4F6]" />
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    onFocus={() => setFocusedField("phone")}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`border-2 py-6 rounded-xl transition-all duration-300 ${
                      focusedField === "phone" ? "border-[#BFA4F6] ring-2 ring-[#BFA4F6]/20" : "border-[#0F203A]/10"
                    }`}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="interest" className="text-[#0F203A] font-medium flex items-center gap-2">
                    <Target className="h-4 w-4 text-[#BFA4F6]" />
                    Area of Interest
                  </Label>
                  <Input
                    id="interest"
                    placeholder="e.g., Software Development, Data Science"
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    onFocus={() => setFocusedField("interest")}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={`border-2 py-6 rounded-xl transition-all duration-300 ${
                      focusedField === "interest" ? "border-[#BFA4F6] ring-2 ring-[#BFA4F6]/20" : "border-[#0F203A]/10"
                    }`}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#BFA4F6] to-[#78B9F5] hover:opacity-90 hover:scale-[1.02] hover:shadow-lg hover:shadow-[#BFA4F6]/30 text-white font-bold py-6 text-lg transition-all duration-300 rounded-xl group"
                >
                  Submit Application
                  <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
