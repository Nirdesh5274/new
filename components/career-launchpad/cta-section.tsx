"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const benefits = [
  "No prior experience required",
  "Flexible learning schedule",
  "100% placement assistance",
  "Lifetime community access",
]

export function CTASection() {
  const [isVisible, setIsVisible] = useState(false)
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

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-20 px-4 bg-gradient-to-br from-[#BFA4F6] to-[#78B9F5] relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-[#0F203A]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-white/40 rounded-full animate-pulse" />
        <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-white/30 rounded-full animate-pulse delay-300" />
      </div>

      <div className="container mx-auto max-w-5xl relative z-10">
        <div
          className={`bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 md:p-12 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 mb-6">
                <Sparkles className="h-4 w-4 text-white" />
                <span className="text-white text-sm font-medium">Limited Seats Available</span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-balance">
                Ready to Launch Your Career?
              </h2>
              <p className="text-lg text-white/80 mb-6 text-pretty">
                Join thousands of successful professionals who started their journey with Career Launchpad. Take the
                first step today!
              </p>

              <Button
                size="lg"
                className="bg-[#0F203A] hover:bg-[#1a2f52] hover:scale-105 hover:shadow-xl text-white font-bold px-8 py-6 text-lg transition-all duration-300 rounded-xl group"
              >
                Apply for Career Launchpad
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <h3 className="text-white font-bold text-lg mb-4">What's Included:</h3>
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3 text-white/90">
                    <CheckCircle2 className="h-5 w-5 text-white flex-shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
