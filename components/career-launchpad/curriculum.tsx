"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronDown, BookOpen, Code, Briefcase, Users, CheckCircle2 } from "lucide-react"

const modules = [
  {
    icon: BookOpen,
    title: "Fundamentals & Core Concepts",
    duration: "4 Weeks",
    topics: [
      "Industry overview and career paths",
      "Essential technical skills foundation",
      "Problem-solving methodologies",
      "Version control and collaboration tools",
    ],
  },
  {
    icon: Code,
    title: "Advanced Skills & Specialization",
    duration: "4 Weeks",
    topics: [
      "Domain-specific advanced concepts",
      "Industry best practices and standards",
      "Architectural patterns and design",
      "Performance optimization techniques",
    ],
  },
  {
    icon: Briefcase,
    title: "Project Development & Portfolio",
    duration: "3 Weeks",
    topics: [
      "Real-world project implementation",
      "Agile development practices",
      "Code quality and testing",
      "Deployment and DevOps basics",
    ],
  },
  {
    icon: Users,
    title: "Career Preparation & Soft Skills",
    duration: "2 Weeks",
    topics: [
      "Resume building and optimization",
      "Interview preparation strategies",
      "Communication and presentation skills",
      "Professional networking and personal branding",
    ],
  },
]

export function Curriculum() {
  const [isVisible, setIsVisible] = useState(false)
  const [openIndex, setOpenIndex] = useState<number | null>(0)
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
    <section ref={sectionRef} className="py-16 md:py-20 px-4 bg-gradient-to-br from-white to-[#f8f9ff]">
      <div className="container mx-auto max-w-5xl">
        <div
          className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="inline-block bg-[#0F203A]/10 text-[#0F203A] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Learning Path
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F203A] mb-4">Curriculum Overview</h2>
          <p className="text-[#0F203A]/60 max-w-2xl mx-auto">
            A comprehensive 13-week curriculum designed by industry experts
          </p>
        </div>

        {/* Timeline indicator */}
        <div className="flex justify-center mb-8">
          <div className="bg-[#0F203A] text-white px-6 py-2 rounded-full text-sm font-medium">
            Total Duration: 13 Weeks
          </div>
        </div>

        <div className="space-y-4">
          {modules.map((module, index) => {
            const Icon = module.icon
            const isOpen = openIndex === index
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl border border-[#0F203A]/10 overflow-hidden transition-all duration-500 ${
                  isOpen ? "shadow-xl shadow-[#BFA4F6]/10" : "hover:shadow-lg"
                } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center gap-4 p-6 text-left"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-gradient-to-br from-[#BFA4F6] to-[#78B9F5] rotate-3" : "bg-[#0F203A]/5"}`}
                  >
                    <Icon className={`h-6 w-6 transition-colors ${isOpen ? "text-white" : "text-[#0F203A]"}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-[#0F203A] mb-1">{module.title}</h3>
                    <span className="text-sm font-medium text-[#BFA4F6]">{module.duration}</span>
                  </div>
                  <div
                    className={`w-10 h-10 rounded-full bg-[#0F203A]/5 flex items-center justify-center transition-all duration-300 ${isOpen ? "rotate-180 bg-[#BFA4F6]" : ""}`}
                  >
                    <ChevronDown className={`h-5 w-5 transition-colors ${isOpen ? "text-white" : "text-[#0F203A]"}`} />
                  </div>
                </button>

                {/* Content */}
                <div className={`grid transition-all duration-500 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 pt-2 border-t border-[#0F203A]/5">
                      <div className="grid sm:grid-cols-2 gap-3">
                        {module.topics.map((topic, tIndex) => (
                          <div key={tIndex} className="flex items-center gap-3 p-3 bg-[#f8f9ff] rounded-xl">
                            <CheckCircle2 className="h-5 w-5 text-[#BFA4F6] flex-shrink-0" />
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
