"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Phone, Sparkles, Play, CheckCircle2 } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const highlights = ["Industry Expert Mentors", "Live Project Experience", "Guaranteed Placement Support"]

  return (
    <section className="bg-white py-4 md:py-8 lg:py-12 px-2 sm:px-3 md:px-4">
      <div className="w-full mx-auto">
        <div className="bg-gradient-to-br from-[#0F203A] via-[#162a48] to-[#1a2f4a] rounded-none md:rounded-[2rem] overflow-hidden relative">
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden">
            {/* Glowing orbs */}
            <div className="absolute top-20 right-20 w-72 h-72 bg-[#BFA4F6]/20 rounded-full blur-3xl animate-pulse" />
            <div
              className="absolute bottom-20 left-20 w-64 h-64 bg-[#78B9F5]/15 rounded-full blur-3xl animate-pulse"
              style={{ animationDelay: "1s" }}
            />

            {/* Dot grid pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-1/4 left-1/4 grid grid-cols-6 gap-4">
                {Array.from({ length: 24 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 bg-white rounded-full" />
                ))}
              </div>
              <div className="absolute bottom-1/4 right-1/4 grid grid-cols-6 gap-4">
                {Array.from({ length: 24 }).map((_, i) => (
                  <div key={i} className="w-1.5 h-1.5 bg-white rounded-full" />
                ))}
              </div>
            </div>

            {/* Floating shapes */}
            <div
              className="absolute top-1/3 right-1/3 w-3 h-3 bg-[#BFA4F6] rounded-full animate-bounce"
              style={{ animationDuration: "3s" }}
            />
            <div
              className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-[#78B9F5] rounded-full animate-bounce"
              style={{ animationDuration: "4s", animationDelay: "0.5s" }}
            />
          </div>

          <div className="relative z-10 px-4 sm:px-6 md:px-12 lg:px-20 py-8 sm:py-10 md:py-16 lg:py-20">
            <div className="text-center max-w-4xl mx-auto">
              {/* Badge */}
              <div
                className={`inline-flex items-center gap-2 bg-gradient-to-r from-[#BFA4F6] to-[#9b7ed9] rounded-full px-5 py-2.5 mb-8 shadow-lg shadow-[#BFA4F6]/30 transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
                }`}
              >
                <Sparkles className="h-4 w-4 text-white animate-pulse" />
                <span className="text-white text-sm font-bold tracking-wide">Transform Your Career Journey</span>
              </div>

              {/* Main Heading - Strong headline focus */}
              <h1
                className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold mb-4 sm:mb-6 leading-[1.15] sm:leading-[1.1] transition-all duration-700 delay-100 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                <span className="text-white">Launch Your</span>
                <br />
                <span className="bg-gradient-to-r from-[#BFA4F6] via-[#c8b1f8] to-[#78B9F5] bg-clip-text text-transparent">
                  Dream Career
                </span>
                <br />
                <span className="text-white">with Expert Mentorship</span>
              </h1>

              {/* Subtitle */}
              <p
                className={`text-base sm:text-lg md:text-xl text-white/70 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-2 sm:px-0 transition-all duration-700 delay-200 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                Get personalized guidance from industry experts, work on real projects, and land your dream job with our
                comprehensive Career Launchpad program.
              </p>

              {/* Highlight points */}
              <div
                className={`flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8 md:mb-10 px-2 sm:px-0 transition-all duration-700 delay-300 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                {highlights.map((item, index) => (
                  <div key={index} className="flex items-center gap-2 text-white/80">
                    <CheckCircle2 className="h-5 w-5 text-[#BFA4F6]" />
                    <span className="text-sm md:text-base font-medium">{item}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons - Apply Now / Talk to Expert */}
              <div
                className={`flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8 md:mb-10 px-4 sm:px-0 transition-all duration-700 delay-400 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-gradient-to-r from-[#BFA4F6] to-[#a88be8] hover:from-[#ab8be3] hover:to-[#9678d4] text-white font-bold px-6 sm:px-10 py-6 sm:py-7 text-base sm:text-lg transition-all duration-300 rounded-xl group shadow-xl shadow-[#BFA4F6]/30 hover:shadow-2xl hover:shadow-[#BFA4F6]/40 hover:scale-105"
                >
                  <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  Apply Now
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-2 border-white/30 bg-white/5 backdrop-blur-sm text-white hover:bg-white hover:text-[#0F203A] font-bold px-6 sm:px-10 py-6 sm:py-7 text-base sm:text-lg transition-all duration-300 rounded-xl group hover:scale-105 hover:shadow-xl"
                >
                  <Phone className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                  Talk to Expert
                </Button>
              </div>

              {/* Trust indicators */}
              <div
                className={`flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-6 lg:gap-10 px-2 sm:px-0 transition-all duration-700 delay-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50" />
                  <span className="text-white/70 text-sm font-medium">500+ Students Placed</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#BFA4F6] rounded-full animate-pulse shadow-lg shadow-[#BFA4F6]/50" />
                  <span className="text-white/70 text-sm font-medium">95% Placement Rate</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-[#78B9F5] rounded-full animate-pulse shadow-lg shadow-[#78B9F5]/50" />
                  <span className="text-white/70 text-sm font-medium">50+ Expert Mentors</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
