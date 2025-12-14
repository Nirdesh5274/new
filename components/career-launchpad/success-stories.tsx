"use client"

import { useEffect, useRef, useState } from "react"
import { TrendingUp, Users, Award, DollarSign, Sparkles } from "lucide-react"

const stats = [
  {
    number: 500,
    suffix: "+",
    label: "Students Placed",
    icon: Users,
    description: "Successfully employed graduates",
    color: "#BFA4F6",
  },
  {
    number: 95,
    suffix: "%",
    label: "Placement Rate",
    icon: TrendingUp,
    description: "Industry-leading success rate",
    color: "#78B9F5",
  },
  {
    number: 8,
    suffix: " LPA",
    label: "Average Package",
    icon: DollarSign,
    description: "Mean salary of placed students",
    color: "#BFA4F6",
  },
  {
    number: 15,
    suffix: " LPA",
    label: "Highest Package",
    icon: Award,
    description: "Top offer received",
    color: "#78B9F5",
  },
]

function AnimatedCounter({ target, suffix, isVisible }: { target: number; suffix: string; isVisible: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isVisible) return

    const duration = 2500 // 2.5 seconds
    const steps = 80
    let step = 0

    const timer = setInterval(() => {
      step++
      // Easing function for smooth animation
      const progress = step / steps
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const current = Math.floor(target * easeOutQuart)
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
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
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
    <section
      ref={sectionRef}
      className="py-8 sm:py-10 md:py-12 lg:py-16 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-[#0F203A] via-[#162a48] to-[#0F203A] relative overflow-hidden"
    >
      {/* Enhanced background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#BFA4F6]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#78B9F5]/5 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="w-full max-w-[1400px] mx-auto relative z-10">
        <div
          className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="inline-flex items-center gap-2 bg-[#BFA4F6]/20 text-[#BFA4F6] px-5 py-2 rounded-full text-sm font-bold mb-4 backdrop-blur-sm">
            <Sparkles className="h-4 w-4" />
            Proven Track Record
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">Our Success Stories</h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Numbers that speak for themselves - join our community of successful professionals
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            const isHovered = hoveredIndex === index
            return (
              <div
                key={index}
                className={`group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 text-center transition-all duration-500 cursor-pointer overflow-hidden ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                } ${isHovered ? "bg-white/10 border-[#BFA4F6]/50 scale-105 -translate-y-2" : "hover:bg-white/8"}`}
                style={{ transitionDelay: `${index * 150}ms` }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Glow effect on hover */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${isHovered ? "opacity-100" : "opacity-0"}`}
                  style={{
                    background: `radial-gradient(circle at center, ${stat.color}20 0%, transparent 70%)`,
                  }}
                />

                <div className="relative z-10">
                  {/* Icon with enhanced animation */}
                  <div
                    className={`w-16 h-16 mx-auto mb-5 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                      isHovered ? "scale-110 rotate-12" : ""
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${stat.color}, ${stat.color}CC)`,
                      boxShadow: isHovered ? `0 15px 40px ${stat.color}40` : "none",
                    }}
                  >
                    <Icon className="h-8 w-8 text-white" />
                  </div>

                  {/* Animated number - larger and bolder */}
                  <div
                    className={`text-5xl md:text-6xl font-bold mb-3 transition-all duration-500 ${
                      isHovered ? "scale-110" : ""
                    }`}
                    style={{ color: stat.color }}
                  >
                    <AnimatedCounter target={stat.number} suffix={stat.suffix} isVisible={isVisible} />
                  </div>

                  <div className="text-white font-bold text-xl mb-2">{stat.label}</div>
                  <div className="text-white/50 text-sm">{stat.description}</div>

                  {/* Bottom animated line */}
                  <div
                    className={`mt-6 h-1 mx-auto rounded-full transition-all duration-500 ${
                      isHovered ? "w-full" : "w-0"
                    }`}
                    style={{ backgroundColor: stat.color }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
