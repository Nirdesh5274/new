"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Linkedin, Twitter, Award, Star } from "lucide-react"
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
  },
  {
    name: "Priya Sharma",
    role: "Product Manager",
    company: "Innovation Labs",
    initials: "PS",
    experience: "10+ Years",
    specialty: "Product Strategy",
    rating: 4.8,
  },
  {
    name: "Amit Patel",
    role: "Data Science Lead",
    company: "AI Solutions",
    initials: "AP",
    experience: "8+ Years",
    specialty: "ML/AI",
    rating: 4.9,
  },
  {
    name: "Sneha Reddy",
    role: "UX Design Director",
    company: "Creative Studio",
    initials: "SR",
    experience: "10+ Years",
    specialty: "UX Strategy",
    rating: 4.7,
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
    <section ref={sectionRef} className="py-16 md:py-20 px-4 bg-[#0F203A] relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-64 h-64 bg-[#BFA4F6]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-48 h-48 bg-[#78B9F5]/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div
          className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="inline-block bg-[#78B9F5]/20 text-[#78B9F5] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Expert Mentors
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Learn From Industry Experts</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Our mentors bring decades of combined experience from top companies
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {mentors.map((mentor, index) => {
            const isHovered = hoveredIndex === index
            return (
              <Card
                key={index}
                className={`bg-white border-0 rounded-2xl overflow-hidden transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                } ${isHovered ? "scale-105 shadow-2xl shadow-black/20" : ""}`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <CardContent className="p-0">
                  {/* Top section with gradient */}
                  <div className="bg-gradient-to-br from-[#BFA4F6] to-[#78B9F5] p-6 text-center relative">
                    <div
                      className={`w-20 h-20 mx-auto bg-white rounded-2xl flex items-center justify-center transition-all duration-300 ${isHovered ? "scale-110 rotate-3" : ""}`}
                    >
                      <span className="text-2xl font-bold bg-gradient-to-br from-[#BFA4F6] to-[#78B9F5] bg-clip-text text-transparent">
                        {mentor.initials}
                      </span>
                    </div>
                    {/* Rating badge */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                      <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                      <span className="text-xs font-bold text-[#0F203A]">{mentor.rating}</span>
                    </div>
                  </div>

                  {/* Info section */}
                  <div className="p-6 text-center">
                    <h3 className="text-lg font-bold text-[#0F203A] mb-1">{mentor.name}</h3>
                    <p className="text-sm text-[#BFA4F6] font-semibold mb-1">{mentor.role}</p>
                    <p className="text-sm text-[#0F203A]/50 mb-4">{mentor.company}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 justify-center mb-4">
                      <span className="text-xs bg-[#0F203A]/5 text-[#0F203A]/70 px-2 py-1 rounded-full flex items-center gap-1">
                        <Award className="h-3 w-3" />
                        {mentor.experience}
                      </span>
                      <span className="text-xs bg-[#BFA4F6]/10 text-[#BFA4F6] px-2 py-1 rounded-full">
                        {mentor.specialty}
                      </span>
                    </div>

                    {/* Social links */}
                    <div
                      className={`flex justify-center gap-3 transition-all duration-300 ${isHovered ? "opacity-100" : "opacity-50"}`}
                    >
                      <button className="w-8 h-8 rounded-full bg-[#0F203A]/5 flex items-center justify-center hover:bg-[#BFA4F6] hover:text-white transition-all">
                        <Linkedin className="h-4 w-4" />
                      </button>
                      <button className="w-8 h-8 rounded-full bg-[#0F203A]/5 flex items-center justify-center hover:bg-[#BFA4F6] hover:text-white transition-all">
                        <Twitter className="h-4 w-4" />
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
