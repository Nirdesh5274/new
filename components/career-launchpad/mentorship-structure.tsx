"use client"

import { useEffect, useRef, useState } from "react"
import { Compass, BookOpen, Rocket, Trophy, CheckCircle2 } from "lucide-react"

const steps = [
  {
    step: "01",
    icon: Compass,
    title: "Orientation",
    subtitle: "Week 1",
    description: "Get introduced to the program, meet your mentors, and set your career goals.",
    highlights: ["Mentor Assignment", "Goal Setting", "Roadmap Creation"],
  },
  {
    step: "02",
    icon: BookOpen,
    title: "Learning Phase",
    subtitle: "Week 2-8",
    description: "Attend live classes, complete assignments, and master industry-relevant skills.",
    highlights: ["Live Sessions", "Hands-on Labs", "Weekly Assessments"],
  },
  {
    step: "03",
    icon: Rocket,
    title: "Project Work",
    subtitle: "Week 9-12",
    description: "Apply your knowledge on real-world projects and build an impressive portfolio.",
    highlights: ["Industry Projects", "Code Reviews", "Portfolio Building"],
  },
  {
    step: "04",
    icon: Trophy,
    title: "Placement Support",
    subtitle: "Week 13+",
    description: "Get resume reviews, mock interviews, and job referrals to land your dream role.",
    highlights: ["Resume Building", "Mock Interviews", "Job Referrals"],
  },
]

export function MentorshipStructure() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeStep, setActiveStep] = useState<number | null>(null)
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
    <section ref={sectionRef} className="py-16 md:py-20 px-4 bg-[#BFA4F6] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-48 h-48 bg-[#0F203A]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div
          className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="inline-block bg-white/20 text-white px-4 py-1.5 rounded-full text-sm font-semibold mb-4 backdrop-blur-sm">
            Program Structure
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How It Works</h2>
          <p className="text-white/80 max-w-2xl mx-auto">
            A structured 4-phase journey designed to transform you into a job-ready professional
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-white/20 rounded-full -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((item, index) => {
              const Icon = item.icon
              const isActive = activeStep === index
              return (
                <div
                  key={index}
                  className={`relative transition-all duration-700 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                  onMouseEnter={() => setActiveStep(index)}
                  onMouseLeave={() => setActiveStep(null)}
                >
                  {/* Step number circle */}
                  <div className="hidden lg:flex absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-white rounded-full items-center justify-center z-20 shadow-lg">
                    <span className="text-sm font-bold text-[#BFA4F6]">{item.step}</span>
                  </div>

                  {/* Card */}
                  <div
                    className={`bg-white rounded-2xl p-6 h-full transition-all duration-500 cursor-pointer ${
                      isActive ? "scale-105 shadow-2xl shadow-black/10" : "hover:shadow-xl"
                    }`}
                  >
                    {/* Mobile step number */}
                    <div className="lg:hidden text-4xl font-bold text-[#BFA4F6]/20 mb-2">{item.step}</div>

                    <div
                      className={`w-12 h-12 bg-gradient-to-br from-[#BFA4F6] to-[#78B9F5] rounded-xl flex items-center justify-center mb-4 transition-all duration-300 ${isActive ? "scale-110 rotate-6" : ""}`}
                    >
                      <Icon className="h-6 w-6 text-white" />
                    </div>

                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-bold text-[#0F203A]">{item.title}</h3>
                    </div>
                    <p className="text-sm font-medium text-[#BFA4F6] mb-3">{item.subtitle}</p>
                    <p className="text-[#0F203A]/70 text-sm mb-4 leading-relaxed">{item.description}</p>

                    {/* Highlights */}
                    <div className="space-y-2">
                      {item.highlights.map((highlight, hIndex) => (
                        <div key={hIndex} className="flex items-center gap-2 text-sm text-[#0F203A]/60">
                          <CheckCircle2 className="h-4 w-4 text-[#BFA4F6]" />
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
