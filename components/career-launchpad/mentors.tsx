"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Linkedin, Twitter, Award, Star, ExternalLink } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const mentors = [
  {
    name: "Rajesh Kumar",
    role: "Senior Software Architect",
    company: "Tech Giant Inc.",
    initials: "RK",
    experience: "12+ Years",
    specialty: "System Design",
    rating: 4.9,
    students: "200+",
    color: "#BFA4F6",
  },
  {
    name: "Priya Sharma",
    role: "Product Manager",
    company: "Innovation Labs",
    initials: "PS",
    experience: "10+ Years",
    specialty: "Product Strategy",
    rating: 4.8,
    students: "180+",
    color: "#78B9F5",
  },
  {
    name: "Amit Patel",
    role: "Data Science Lead",
    company: "AI Solutions",
    initials: "AP",
    experience: "8+ Years",
    specialty: "ML/AI",
    rating: 4.9,
    students: "150+",
    color: "#0F203A",
  },
  {
    name: "Sneha Reddy",
    role: "UX Design Director",
    company: "Creative Studio",
    initials: "SR",
    experience: "10+ Years",
    specialty: "UX Strategy",
    rating: 4.7,
    students: "170+",
    color: "#BFA4F6",
  },
]

export function Mentors() {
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
    <section ref={sectionRef} className="py-8 sm:py-10 md:py-12 lg:py-16 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-[#0F203A] via-[#162a48] to-[#0F203A] relative overflow-hidden">
      {/* Enhanced background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-20 w-72 h-72 bg-[#BFA4F6]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-56 h-56 bg-[#78B9F5]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-[#BFA4F6]/5 to-transparent rounded-full" />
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
          <span className="inline-block bg-[#78B9F5]/20 text-[#78B9F5] px-5 py-2 rounded-full text-sm font-bold mb-4 backdrop-blur-sm">
            Expert Mentors
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4">Learn From Industry Experts</h2>
          <p className="text-white/60 max-w-2xl mx-auto text-base sm:text-lg px-2 sm:px-0">
            Our mentors bring decades of combined experience from top companies worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {mentors.map((mentor, index) => {
            const isHovered = hoveredIndex === index
            return (
              <Card
                key={index}
                className={`bg-white border-0 rounded-2xl overflow-hidden transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                } ${isHovered ? "scale-105 shadow-2xl shadow-black/30 -translate-y-3" : "hover:shadow-xl"}`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <CardContent className="p-0">
                  {/* Top section with gradient - enhanced */}
                  <div
                    className="p-6 text-center relative overflow-hidden"
                    style={{ background: `linear-gradient(135deg, ${mentor.color}, ${mentor.color}CC)` }}
                  >
                    {/* Decorative circles */}
                    <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

                    <div
                      className={`relative w-20 h-20 mx-auto bg-white rounded-2xl flex items-center justify-center transition-all duration-500 ${
                        isHovered ? "scale-110 shadow-xl" : ""
                      }`}
                    >
                      <span className="text-2xl font-bold" style={{ color: mentor.color }}>
                        {mentor.initials}
                      </span>
                    </div>

                    {/* Rating badge */}
                    <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-full px-2.5 py-1 flex items-center gap-1 shadow-lg">
                      <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                      <span className="text-xs font-bold text-[#0F203A]">{mentor.rating}</span>
                    </div>
                  </div>

                  {/* Info section - enhanced */}
                  <div className="p-6 text-center">
                    <h3 className="text-lg font-bold text-[#0F203A] mb-1">{mentor.name}</h3>
                    <p className="text-sm font-semibold mb-1" style={{ color: mentor.color }}>
                      {mentor.role}
                    </p>
                    <p className="text-sm text-[#0F203A]/50 mb-4">{mentor.company}</p>

                    {/* Tags - enhanced */}
                    <div className="flex flex-wrap gap-2 justify-center mb-4">
                      <span className="text-xs bg-[#0F203A]/5 text-[#0F203A]/70 px-3 py-1.5 rounded-full flex items-center gap-1.5 font-medium">
                        <Award className="h-3.5 w-3.5" />
                        {mentor.experience}
                      </span>
                      <span
                        className="text-xs px-3 py-1.5 rounded-full font-medium"
                        style={{ backgroundColor: `${mentor.color}15`, color: mentor.color }}
                      >
                        {mentor.specialty}
                      </span>
                    </div>

                    {/* Students mentored */}
                    <p className="text-xs text-[#0F203A]/50 mb-4">{mentor.students} Students Mentored</p>

                    {/* Social links - enhanced hover */}
                    <div
                      className={`flex justify-center gap-3 transition-all duration-300 ${isHovered ? "opacity-100" : "opacity-60"}`}
                    >
                      <button
                        className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                        style={{
                          backgroundColor: isHovered ? mentor.color : `${mentor.color}10`,
                          color: isHovered ? "white" : mentor.color,
                        }}
                      >
                        <Linkedin className="h-4 w-4" />
                      </button>
                      <button
                        className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                        style={{
                          backgroundColor: isHovered ? mentor.color : `${mentor.color}10`,
                          color: isHovered ? "white" : mentor.color,
                        }}
                      >
                        <Twitter className="h-4 w-4" />
                      </button>
                      <button
                        className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                        style={{
                          backgroundColor: isHovered ? mentor.color : `${mentor.color}10`,
                          color: isHovered ? "white" : mentor.color,
                        }}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </button>
                    </div>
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
