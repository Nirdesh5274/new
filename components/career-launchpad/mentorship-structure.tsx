"use client"

import { useEffect, useRef, useState } from "react"
import { Compass, BookOpen, Rocket, Trophy, CheckCircle2, ArrowRight } from "lucide-react"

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
    <section ref={sectionRef} className="py-8 sm:py-10 md:py-12 lg:py-16 px-4 sm:px-6 md:px-8 bg-[#BFA4F6] relative overflow-hidden">
      {/* Enhanced background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-56 h-56 bg-[#0F203A]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl" />
        {/* Floating elements */}
        <div className="absolute top-20 right-1/4 w-3 h-3 bg-white/30 rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-white/40 rounded-full animate-pulse delay-300" />
      </div>

      <div className="w-full max-w-[1400px] mx-auto relative z-10">
        <div
          className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="inline-block bg-white/25 backdrop-blur-sm text-white px-5 py-2 rounded-full text-sm font-bold mb-4">
            Program Structure
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4">How It Works</h2>
          <p className="text-white/80 max-w-2xl mx-auto text-base sm:text-lg px-2 sm:px-0">
            A structured 4-phase journey designed to transform you into a job-ready professional
          </p>
        </div>

        {/* Timeline with enhanced design */}
        <div className="relative">
          {/* Connection line - desktop */}
          <div className="hidden lg:block absolute top-32 left-0 right-0 h-1 bg-white/20 rounded-full">
            <div
              className={`h-full bg-white rounded-full transition-all duration-1000 ${isVisible ? "w-full" : "w-0"}`}
              style={{ transitionDelay: "500ms" }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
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
                  {/* Step number circle - positioned at top */}
                  <div
                    className={`hidden lg:flex absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full items-center justify-center z-20 transition-all duration-300 ${
                      isActive ? "bg-[#0F203A] scale-125" : "bg-white"
                    }`}
                  >
                    <span
                      className={`text-sm font-bold transition-colors ${isActive ? "text-white" : "text-[#BFA4F6]"}`}
                    >
                      {item.step}
                    </span>
                  </div>

                  {/* Card with enhanced hover */}
                  <div
                    className={`bg-white rounded-2xl p-6 h-full transition-all duration-500 cursor-pointer mt-6 lg:mt-8 ${
                      isActive ? "scale-105 shadow-2xl shadow-black/20 -translate-y-2" : "hover:shadow-xl"
                    }`}
                  >
                    {/* Mobile step number */}
                    <div className="lg:hidden text-5xl font-bold text-[#BFA4F6]/15 mb-2">{item.step}</div>

                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-all duration-500 ${
                        isActive
                          ? "bg-gradient-to-br from-[#BFA4F6] to-[#78B9F5] scale-110"
                          : "bg-[#BFA4F6]/10"
                      }`}
                    >
                      <Icon className={`h-7 w-7 transition-colors ${isActive ? "text-white" : "text-[#BFA4F6]"}`} />
                    </div>

                    <h3 className="text-xl font-bold text-[#0F203A] mb-1">{item.title}</h3>
                    <p className="text-sm font-semibold text-[#BFA4F6] mb-3">{item.subtitle}</p>
                    <p className="text-[#0F203A]/70 text-sm mb-4 leading-relaxed">{item.description}</p>

                    {/* Highlights with staggered animation */}
                    <div className="space-y-2">
                      {item.highlights.map((highlight, hIndex) => (
                        <div
                          key={hIndex}
                          className={`flex items-center gap-2 text-sm transition-all duration-300 ${
                            isActive ? "translate-x-1" : ""
                          }`}
                          style={{ transitionDelay: `${hIndex * 50}ms` }}
                        >
                          <CheckCircle2
                            className={`h-4 w-4 transition-colors ${isActive ? "text-[#78B9F5]" : "text-[#BFA4F6]"}`}
                          />
                          <span className="text-[#0F203A]/60">{highlight}</span>
                        </div>
                      ))}
                    </div>

                    {/* Arrow on hover */}
                    <div
                      className={`flex items-center gap-1 mt-4 text-[#BFA4F6] text-sm font-semibold transition-all duration-300 ${
                        isActive ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
                      }`}
                    >
                      Learn More <ArrowRight className="h-4 w-4" />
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
