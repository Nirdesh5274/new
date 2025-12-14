"use client"

import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Briefcase, Users, ArrowUpRight, CheckCircle2 } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const audiences = [
  {
    icon: GraduationCap,
    title: "Students",
    subtitle: "Final Year & Pre-Final Year",
    description: "Kickstart your career journey with the right skills and industry connections before you graduate.",
    highlights: ["Internship Opportunities", "Skill Development", "Campus Placement Prep", "Industry Exposure"],
    color: "#78B9F5",
    bgGradient: "from-[#78B9F5]/10 to-[#78B9F5]/5",
  },
  {
    icon: Users,
    title: "Freshers",
    subtitle: "0-1 Year Experience",
    description: "Transform your academic knowledge into job-ready expertise and land your first dream role.",
    highlights: ["Job-Ready Training", "Portfolio Building", "Interview Preparation", "Resume Enhancement"],
    color: "#BFA4F6",
    bgGradient: "from-[#BFA4F6]/10 to-[#BFA4F6]/5",
  },
  {
    icon: Briefcase,
    title: "Working Professionals",
    subtitle: "Career Switchers & Upskill",
    description: "Advance your career or switch to a new domain with expert guidance and structured learning.",
    highlights: ["Career Transition", "Upskilling Programs", "Leadership Development", "Networking Access"],
    color: "#0F203A",
    bgGradient: "from-[#0F203A]/10 to-[#0F203A]/5",
  },
]

export function TargetAudience() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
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
    <section ref={sectionRef} className="py-8 sm:py-10 md:py-12 lg:py-16 px-4 sm:px-6 md:px-8 bg-[#0F203A] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 border border-white/5 rounded-full" />
        <div className="absolute bottom-20 right-20 w-48 h-48 border border-white/5 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#BFA4F6]/5 rounded-full blur-3xl" />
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
          <span className="inline-block bg-[#BFA4F6]/20 text-[#BFA4F6] px-5 py-2 rounded-full text-sm font-bold mb-4 backdrop-blur-sm">
            Target Audience
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4">Who Is This For?</h2>
          <p className="text-white/60 max-w-2xl mx-auto text-base sm:text-lg px-2 sm:px-0">
            Our program is designed for individuals at every stage of their career journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {audiences.map((audience, index) => {
            const Icon = audience.icon
            const isHovered = hoveredIndex === index
            return (
              <Card
                key={index}
                className={`bg-white border-0 rounded-2xl overflow-hidden transition-all duration-500 cursor-pointer ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                } ${isHovered ? "scale-[1.03] shadow-2xl shadow-black/30 -translate-y-2" : "hover:shadow-xl"}`}
                style={{ transitionDelay: `${index * 150}ms` }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Colored top bar - expands on hover */}
                <div
                  className={`h-2 w-full transition-all duration-300 ${isHovered ? "h-3" : ""}`}
                  style={{ backgroundColor: audience.color }}
                />

                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                        isHovered ? "scale-110 shadow-lg" : ""
                      }`}
                      style={{ backgroundColor: `${audience.color}15` }}
                    >
                      <Icon className="h-8 w-8" style={{ color: audience.color }} />
                    </div>
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isHovered ? "bg-[#BFA4F6] rotate-45" : "bg-[#0F203A]/5"
                      }`}
                    >
                      <ArrowUpRight
                        className={`h-5 w-5 transition-colors ${isHovered ? "text-white" : "text-[#0F203A]/30"}`}
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-[#0F203A] mb-1">{audience.title}</h3>
                    <p className="text-sm font-semibold" style={{ color: audience.color }}>
                      {audience.subtitle}
                    </p>
                  </div>

                  <p className="text-[#0F203A]/70 text-sm mb-5 leading-relaxed">{audience.description}</p>

                  {/* Highlights with icons */}
                  <div className="space-y-2.5">
                    {audience.highlights.map((highlight, hIndex) => (
                      <div
                        key={hIndex}
                        className={`flex items-center gap-2.5 text-sm transition-all duration-300 ${
                          isHovered ? "translate-x-1" : ""
                        }`}
                        style={{ transitionDelay: `${hIndex * 50}ms` }}
                      >
                        <CheckCircle2 className="h-4 w-4 flex-shrink-0" style={{ color: audience.color }} />
                        <span className="text-[#0F203A]/70">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
