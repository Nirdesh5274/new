"use client"

import { Button } from "@/components/ui/button"
import { PhoneCall, ArrowRight, Sparkles } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="bg-white py-8 md:py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Gradient container with rounded corners */}
        <div className="gradient-hero relative rounded-3xl overflow-hidden px-6 md:px-12 py-16 md:py-20">
          {/* Decorative elements */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-[#78B9F5]/20 rounded-full blur-2xl" />
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-[#BFA4F6]/30 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-white/40 rounded-full animate-pulse" />
          <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-[#78B9F5]/60 rounded-full animate-pulse delay-300" />

          <div
            className={`relative z-10 text-center transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <Sparkles className="h-4 w-4 text-[#BFA4F6]" />
              <span className="text-white/90 text-sm font-medium">Transform Your Career Journey</span>
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 text-balance leading-tight">
              Launch Your Dream Career with
              <span className="block mt-2 text-[#BFA4F6]">Expert Mentorship</span>
            </h1>

            <p className="text-base md:text-lg text-white/80 mb-8 max-w-2xl mx-auto text-pretty">
              Get personalized guidance from industry experts, work on real projects, and land your dream job with our
              comprehensive Career Launchpad program.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="bg-[#BFA4F6] hover:bg-[#ab8be3] hover:scale-105 hover:shadow-lg hover:shadow-[#BFA4F6]/30 text-[#0F203A] font-bold px-8 py-6 text-base transition-all duration-300 rounded-xl group"
              >
                Start Your Journey
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 backdrop-blur-sm border-2 border-white/40 text-white hover:bg-white hover:text-[#0F203A] hover:scale-105 hover:shadow-lg px-8 py-6 text-base transition-all duration-300 rounded-xl group"
              >
                <PhoneCall className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                Talk to Expert
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="mt-10 flex flex-wrap justify-center gap-6 text-white/60 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span>500+ Students Placed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span>95% Placement Rate</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span>Expert Mentors</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
