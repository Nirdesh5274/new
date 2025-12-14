"use client"

import { useEffect, useRef, useState } from "react"
import { TrendingUp, Users, Award, DollarSign } from "lucide-react"

const stats = [
  { number: 500, suffix: "+", label: "Students Placed", icon: Users, description: "Successfully employed graduates" },
  { number: 95, suffix: "%", label: "Placement Rate", icon: TrendingUp, description: "Industry-leading success rate" },
  {
    number: 8,
    suffix: " LPA",
    label: "Average Package",
    icon: DollarSign,
    description: "Mean salary of placed students",
  },
  { number: 15, suffix: " LPA", label: "Highest Package", icon: Award, description: "Top offer received" },
]

function AnimatedCounter({ target, suffix, isVisible }: { target: number; suffix: string; isVisible: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isVisible) return

    const duration = 2000 // 2 seconds
    const steps = 60
    const increment = target / steps
    let current = 0
    let step = 0

    const timer = setInterval(() => {
      step++
      current = Math.min(Math.floor(increment * step), target)
      setCount(current)

      if (step >= steps) {
        clearInterval(timer)
        setCount(target)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [target, isVisible])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

export function SuccessStories() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-16 md:py-20 px-4 bg-[#0F203A] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#BFA4F6]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#78B9F5]/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div
          className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="inline-block bg-[#BFA4F6]/20 text-[#BFA4F6] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Proven Track Record
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Success Stories</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Numbers that speak for themselves - join our community of successful professionals
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className={`group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 hover:border-[#BFA4F6]/30 transition-all duration-500 cursor-pointer ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Icon */}
                <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-[#BFA4F6] to-[#78B9F5] rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg shadow-[#BFA4F6]/20">
                  <Icon className="h-7 w-7 text-white" />
                </div>

                {/* Animated number */}
                <div className="text-4xl md:text-5xl font-bold text-[#BFA4F6] mb-2 group-hover:scale-110 transition-transform">
                  <AnimatedCounter target={stat.number} suffix={stat.suffix} isVisible={isVisible} />
                </div>

                <div className="text-white font-semibold text-lg mb-1">{stat.label}</div>
                <div className="text-white/50 text-sm">{stat.description}</div>

                {/* Bottom line */}
                <div className="mt-4 h-1 w-0 group-hover:w-full mx-auto bg-gradient-to-r from-[#BFA4F6] to-[#78B9F5] rounded-full transition-all duration-500" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
