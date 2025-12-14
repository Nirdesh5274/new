"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronDown, BookOpen, Code, Briefcase, Users, CheckCircle2, Clock, Layers } from "lucide-react"

const modules = [
  {
    icon: BookOpen,
    title: "Fundamentals & Core Concepts",
    duration: "4 Weeks",
    totalHours: "40+ Hours",
    topics: [
      "Industry overview and career paths",
      "Essential technical skills foundation",
      "Problem-solving methodologies",
      "Version control and collaboration tools",
    ],
    color: "#BFA4F6",
  },
  {
    icon: Code,
    title: "Advanced Skills & Specialization",
    duration: "4 Weeks",
    totalHours: "50+ Hours",
    topics: [
      "Domain-specific advanced concepts",
      "Industry best practices and standards",
      "Architectural patterns and design",
      "Performance optimization techniques",
    ],
    color: "#78B9F5",
  },
  {
    icon: Briefcase,
    title: "Project Development & Portfolio",
    duration: "3 Weeks",
    totalHours: "35+ Hours",
    topics: [
      "Real-world project implementation",
      "Agile development practices",
      "Code quality and testing",
      "Deployment and DevOps basics",
    ],
    color: "#0F203A",
  },
  {
    icon: Users,
    title: "Career Preparation & Soft Skills",
    duration: "2 Weeks",
    totalHours: "20+ Hours",
    topics: [
      "Resume building and optimization",
      "Interview preparation strategies",
      "Communication and presentation skills",
      "Professional networking and personal branding",
    ],
    color: "#BFA4F6",
  },
]

export function Curriculum() {
  const [isVisible, setIsVisible] = useState(false)
  const [openIndex, setOpenIndex] = useState<number | null>(0)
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
    <section ref={sectionRef} className="py-8 sm:py-10 md:py-12 lg:py-16 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-[#f8f9ff] to-white">
      <div className="w-full max-w-[1200px] mx-auto">
        <div
          className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="inline-block bg-[#0F203A]/10 text-[#0F203A] px-5 py-2 rounded-full text-sm font-bold mb-4">
            Learning Path
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F203A] mb-3 sm:mb-4">Curriculum Overview</h2>
          <p className="text-[#0F203A]/60 max-w-2xl mx-auto text-base sm:text-lg px-2 sm:px-0">
            A comprehensive 13-week curriculum designed by industry experts
          </p>
        </div>

        {/* Enhanced timeline indicator */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8 sm:mb-10">
          <div className="flex items-center gap-2 bg-[#0F203A] text-white px-5 py-2.5 rounded-full text-sm font-semibold">
            <Clock className="h-4 w-4" />
            Total Duration: 13 Weeks
          </div>
          <div className="flex items-center gap-2 bg-[#BFA4F6] text-white px-5 py-2.5 rounded-full text-sm font-semibold">
            <Layers className="h-4 w-4" />
            145+ Hours of Learning
          </div>
        </div>

        <div className="space-y-4">
          {modules.map((module, index) => {
            const Icon = module.icon
            const isOpen = openIndex === index
            const isHovered = hoveredIndex === index
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl border-2 overflow-hidden transition-all duration-500 ${
                  isOpen
                    ? "shadow-xl shadow-[#BFA4F6]/15 border-[#BFA4F6]"
                    : "border-[#0F203A]/10 hover:border-[#BFA4F6]/50 hover:shadow-lg"
                } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center gap-4 p-6 text-left"
                >
                  {/* Module number */}
                  <div
                    className={`text-4xl font-bold transition-colors duration-300 ${
                      isOpen || isHovered ? "text-[#BFA4F6]" : "text-[#0F203A]/10"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div
                    className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      isOpen ? "scale-110" : ""
                    }`}
                    style={{ backgroundColor: `${module.color}15` }}
                  >
                    <Icon className="h-7 w-7" style={{ color: module.color }} />
                  </div>

                  <div className="flex-1">
                    <h3
                      className={`text-lg font-bold mb-1 transition-colors ${isOpen ? "text-[#BFA4F6]" : "text-[#0F203A]"}`}
                    >
                      {module.title}
                    </h3>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-medium" style={{ color: module.color }}>
                        {module.duration}
                      </span>
                      <span className="text-sm text-[#0F203A]/50">{module.totalHours}</span>
                    </div>
                  </div>

                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen ? "rotate-180 bg-[#BFA4F6]" : "bg-[#0F203A]/5"
                    }`}
                  >
                    <ChevronDown className={`h-5 w-5 transition-colors ${isOpen ? "text-white" : "text-[#0F203A]"}`} />
                  </div>
                </button>

                {/* Content with grid animation */}
                <div className={`grid transition-all duration-500 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 pt-2 border-t border-[#0F203A]/5 ml-[76px]">
                      <div className="grid sm:grid-cols-2 gap-3">
                        {module.topics.map((topic, tIndex) => (
                          <div
                            key={tIndex}
                            className="flex items-center gap-3 p-4 bg-gradient-to-r from-[#f8f9ff] to-white rounded-xl border border-[#0F203A]/5 hover:border-[#BFA4F6]/30 hover:shadow-md transition-all duration-300"
                          >
                            <CheckCircle2 className="h-5 w-5 flex-shrink-0" style={{ color: module.color }} />
                            <span className="text-sm text-[#0F203A]/70">{topic}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
