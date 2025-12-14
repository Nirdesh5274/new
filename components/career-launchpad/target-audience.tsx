"use client"

import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Briefcase, Users, ArrowUpRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const audiences = [
  {
    icon: GraduationCap,
    title: "Students",
    subtitle: "Final Year & Pre-Final Year",
    description: "Kickstart your career journey with the right skills and industry connections.",
    highlights: ["Internship Opportunities", "Skill Development", "Campus Placement Prep"],
    color: "#78B9F5",
  },
  {
    icon: Users,
    title: "Freshers",
    subtitle: "0-1 Year Experience",
    description: "Transform your academic knowledge into job-ready expertise.",
    highlights: ["Job-Ready Training", "Portfolio Building", "Interview Preparation"],
    color: "#BFA4F6",
  },
  {
    icon: Briefcase,
    title: "Working Professionals",
    subtitle: "Career Switchers & Upskill",
    description: "Advance your career or switch to a new domain with expert guidance.",
    highlights: ["Career Transition", "Upskilling Programs", "Leadership Development"],
    color: "#78B9F5",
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
    <section ref={sectionRef} className="py-16 md:py-20 px-4 bg-[#0F203A] relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-64 h-64 border border-white rounded-full" />
        <div className="absolute bottom-20 right-20 w-48 h-48 border border-white rounded-full" />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div
          className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="inline-block bg-[#BFA4F6]/20 text-[#BFA4F6] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Target Audience
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Who Is This For?</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Our program is designed for individuals at every stage of their career journey
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {audiences.map((audience, index) => {
            const Icon = audience.icon
            const isHovered = hoveredIndex === index
            return (
              <Card
                key={index}
                className={`bg-white border-0 rounded-2xl overflow-hidden transition-all duration-500 cursor-pointer ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                } ${isHovered ? "scale-105 shadow-2xl shadow-black/20" : "hover:scale-102"}`}
                style={{ transitionDelay: `${index * 150}ms` }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Colored top bar */}
                <div className="h-2 w-full" style={{ backgroundColor: audience.color }} />

                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                        isHovered ? "scale-110 rotate-3" : ""
                      }`}
                      style={{ backgroundColor: `${audience.color}20` }}
                    >
                      <Icon className="h-7 w-7" style={{ color: audience.color }} />
                    </div>
                    <ArrowUpRight
                      className={`h-5 w-5 text-[#0F203A]/30 transition-all duration-300 ${
                        isHovered ? "text-[#BFA4F6] translate-x-1 -translate-y-1" : ""
                      }`}
                    />
                  </div>

                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-[#0F203A] mb-1">{audience.title}</h3>
                    <p className="text-sm font-medium" style={{ color: audience.color }}>
                      {audience.subtitle}
                    </p>
                  </div>

                  <p className="text-[#0F203A]/70 text-sm mb-4 leading-relaxed">{audience.description}</p>

                  {/* Highlights */}
                  <div className="space-y-2">
                    {audience.highlights.map((highlight, hIndex) => (
                      <div key={hIndex} className="flex items-center gap-2 text-sm text-[#0F203A]/60">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: audience.color }} />
                        {highlight}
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
