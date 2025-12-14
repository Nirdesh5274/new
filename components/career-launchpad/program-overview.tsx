"use client"

import { BookOpen, Target, Zap, Award, Rocket, Users } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const features = [
  {
    icon: BookOpen,
    title: "Industry-Relevant Skills",
    description: "Master the skills that employers are actively seeking in today's competitive job market.",
    color: "#BFA4F6",
  },
  {
    icon: Target,
    title: "Real-World Projects",
    description: "Build an impressive portfolio with hands-on project experience from industry experts.",
    color: "#78B9F5",
  },
  {
    icon: Zap,
    title: "Personalized Guidance",
    description: "Get one-on-one mentorship tailored specifically to your unique career goals.",
    color: "#BFA4F6",
  },
  {
    icon: Award,
    title: "Placement Support",
    description: "Dedicated assistance to help you land your dream job at top companies.",
    color: "#78B9F5",
  },
  {
    icon: Rocket,
    title: "Career Acceleration",
    description: "Fast-track your career growth with structured learning and mentorship.",
    color: "#BFA4F6",
  },
  {
    icon: Users,
    title: "Community Network",
    description: "Join a thriving community of learners and industry professionals.",
    color: "#78B9F5",
  },
]

export function ProgramOverview() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-8 sm:py-10 md:py-12 lg:py-16 bg-white px-2 sm:px-3 md:px-4">
      <div className="w-full mx-auto">
        <div className="bg-gradient-to-br from-[#BFA4F6] via-[#c4abf7] to-[#d4c6f8] rounded-none md:rounded-[2rem] p-6 sm:p-8 md:p-12 lg:p-16 relative overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-10 left-10 w-32 h-32 bg-[#0F203A]/5 rounded-full blur-3xl" />
            <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-white/20 rounded-full blur-2xl" />
          </div>

          <div className="relative z-10">
            {/* Header */}
            <div
              className={`text-center mb-8 sm:mb-10 md:mb-12 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <span className="inline-block bg-white/30 backdrop-blur-sm text-[#0F203A] px-5 py-2 rounded-full text-sm font-bold mb-4">
                About The Program
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F203A] mb-4 sm:mb-5 md:mb-6 px-4 sm:px-0">
                What is Career Launchpad?
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-[#0F203A]/80 max-w-3xl mx-auto leading-relaxed px-4 sm:px-6 md:px-0">
                Career Launchpad is a comprehensive mentorship program designed to bridge the gap between education and
                employment. We combine live classes, hands-on projects, and personalized guidance to ensure you're
                career-ready.
              </p>
            </div>

            {/* Feature grid - 6 cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {features.map((feature, index) => {
                const Icon = feature.icon
                const isHovered = hoveredIndex === index
                return (
                  <div
                    key={index}
                    className={`group bg-white rounded-2xl p-6 transition-all duration-500 cursor-pointer ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    } ${isHovered ? "scale-105 shadow-2xl shadow-[#0F203A]/20" : "shadow-lg hover:shadow-xl"}`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 ${
                        isHovered ? "scale-110" : ""
                      }`}
                      style={{ backgroundColor: `${feature.color}20` }}
                    >
                      <Icon className="h-7 w-7" style={{ color: feature.color }} />
                    </div>
                    <h3
                      className={`text-lg font-bold mb-2 transition-colors duration-300 ${
                        isHovered ? "text-[#BFA4F6]" : "text-[#0F203A]"
                      }`}
                    >
                      {feature.title}
                    </h3>
                    <p className="text-[#0F203A]/60 text-sm leading-relaxed">{feature.description}</p>

                    {/* Animated underline */}
                    <div
                      className={`mt-4 h-1 rounded-full transition-all duration-500 ${
                        isHovered ? "w-full bg-gradient-to-r from-[#BFA4F6] to-[#78B9F5]" : "w-0 bg-transparent"
                      }`}
                    />
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
