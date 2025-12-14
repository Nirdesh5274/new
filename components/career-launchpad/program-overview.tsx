"use client"

import { BookOpen, Target, Zap, Award } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const features = [
  {
    icon: BookOpen,
    title: "Industry-Relevant Skills",
    description: "Master the skills that employers are actively seeking in today's job market.",
  },
  {
    icon: Target,
    title: "Real-World Projects",
    description: "Build an impressive portfolio with hands-on project experience.",
  },
  {
    icon: Zap,
    title: "Personalized Guidance",
    description: "Get one-on-one mentorship tailored to your career goals.",
  },
  {
    icon: Award,
    title: "Placement Support",
    description: "Dedicated assistance to help you land your dream job.",
  },
]

export function ProgramOverview() {
  const [isVisible, setIsVisible] = useState(false)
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
    <section ref={sectionRef} className="py-16 md:py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        {/* Main container with subtle border and shadow */}
        <div className="bg-gradient-to-br from-[#f8f9ff] to-white border border-[#0F203A]/10 rounded-3xl p-8 md:p-12 relative overflow-hidden">
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-[#BFA4F6]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#78B9F5]/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            {/* Header */}
            <div
              className={`text-center mb-12 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <span className="inline-block bg-[#BFA4F6]/10 text-[#BFA4F6] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
                About The Program
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0F203A] mb-6">What is Career Launchpad?</h2>
              <p className="text-lg text-[#0F203A]/70 max-w-3xl mx-auto text-pretty leading-relaxed">
                Career Launchpad is a comprehensive mentorship program designed to bridge the gap between education and
                employment. We combine live classes, hands-on projects, and personalized guidance to ensure you're
                career-ready.
              </p>
            </div>

            {/* Feature grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <div
                    key={index}
                    className={`group bg-white rounded-2xl p-6 border border-[#0F203A]/5 hover:border-[#BFA4F6]/30 hover:shadow-xl hover:shadow-[#BFA4F6]/10 transition-all duration-500 hover:-translate-y-2 ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-[#BFA4F6] to-[#78B9F5] rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0F203A] mb-2 group-hover:text-[#BFA4F6] transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-[#0F203A]/60 text-sm leading-relaxed">{feature.description}</p>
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
