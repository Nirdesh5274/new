"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Rocket, Users, Award, Clock } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const benefits = [
  { icon: Users, text: "No prior experience required" },
  { icon: Clock, text: "Flexible learning schedule" },
  { icon: Award, text: "100% placement assistance" },
  { icon: Rocket, text: "Lifetime community access" },
]

export function CTASection() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredBenefit, setHoveredBenefit] = useState<number | null>(null)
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
      className="py-8 sm:py-10 md:py-12 lg:py-16 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-[#0F203A] via-[#162a48] to-[#0F203A] relative overflow-hidden"
    >
      {/* Enhanced background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-40 h-40 bg-[#BFA4F6]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-56 h-56 bg-[#78B9F5]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#BFA4F6]/5 rounded-full blur-3xl" />
        {/* Floating particles */}
        <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-[#BFA4F6]/40 rounded-full animate-pulse" />
        <div className="absolute top-1/3 right-1/3 w-4 h-4 bg-[#78B9F5]/30 rounded-full animate-pulse delay-300" />
        <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-white/50 rounded-full animate-pulse delay-500" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="w-full max-w-[1200px] mx-auto relative z-10">
        <div
          className={`bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 lg:p-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#BFA4F6]/20 backdrop-blur-sm rounded-full px-5 py-2.5 mb-6">
                <Sparkles className="h-5 w-5 text-[#BFA4F6]" />
                <span className="text-white text-sm font-bold">Limited Seats Available</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-5 leading-tight">
                Ready to Launch
                <br />
                <span className="bg-gradient-to-r from-[#BFA4F6] to-[#78B9F5] bg-clip-text text-transparent">Your Career?</span>
              </h2>
              <p className="text-base sm:text-lg text-white/85 mb-6 sm:mb-8 leading-relaxed">
                Join thousands of successful professionals who started their journey with Career Launchpad. Take the
                first step today and transform your future!
              </p>

              <Button
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-[#BFA4F6] to-[#78B9F5] hover:opacity-90 hover:scale-105 hover:shadow-2xl text-white font-bold px-8 sm:px-10 py-6 sm:py-7 text-base sm:text-lg transition-all duration-300 rounded-xl group"
              >
                Apply for Career Launchpad
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform" />
              </Button>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
              <h3 className="text-white font-bold text-xl mb-6">What's Included:</h3>
              <div className="space-y-4">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon
                  const isHovered = hoveredBenefit === index
                  return (
                    <div
                      key={index}
                      className={`flex items-center gap-4 text-white/95 p-3 rounded-xl transition-all duration-300 cursor-pointer ${
                        isHovered ? "bg-white/15 translate-x-2" : ""
                      }`}
                      onMouseEnter={() => setHoveredBenefit(index)}
                      onMouseLeave={() => setHoveredBenefit(null)}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                          isHovered ? "bg-white text-[#BFA4F6] scale-110" : "bg-white/20"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-medium">{benefit.text}</span>
                    </div>
                  )
                })}
              </div>

              {/* Urgency indicator */}
              <div className="mt-6 pt-6 border-t border-white/20">
                <div className="flex items-center justify-between text-white/80 text-sm">
                  <span>Next Batch Starts:</span>
                  <span className="font-bold text-white">January 15, 2025</span>
                </div>
                <div className="mt-2 w-full bg-white/20 rounded-full h-2">
                  <div className="bg-white rounded-full h-2 w-3/4 transition-all duration-1000" />
                </div>
                <p className="text-xs text-white/60 mt-2">75% seats filled - Only 25 spots left!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
