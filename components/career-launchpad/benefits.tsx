"use client"

import { BookOpen, Video, FolderKanban, HeadphonesIcon, Users, TrendingUp } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const benefits = [
  {
    icon: BookOpen,
    title: "Expert Mentorship",
    description: "Get personalized guidance from industry professionals with 10+ years of experience.",
    stat: "50+",
    statLabel: "Expert Mentors",
  },
  {
    icon: Video,
    title: "Live Classes",
    description: "Participate in interactive live sessions with real-time doubt clearing.",
    stat: "100+",
    statLabel: "Hours of Content",
  },
  {
    icon: FolderKanban,
    title: "Real Projects",
    description: "Build your portfolio with 5+ hands-on projects that employers value.",
    stat: "5+",
    statLabel: "Industry Projects",
  },
  {
    icon: HeadphonesIcon,
    title: "Career Support",
    description: "Dedicated placement assistance with resume building and interview prep.",
    stat: "24/7",
    statLabel: "Support Access",
  },
  {
    icon: Users,
    title: "Community Access",
    description: "Join a thriving community of learners and professionals for networking.",
    stat: "1000+",
    statLabel: "Active Members",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    description: "Structured learning path designed for rapid career progression.",
    stat: "3x",
    statLabel: "Salary Growth",
  },
]

export function Benefits() {
  const [isVisible, setIsVisible] = useState(false)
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
    <section ref={sectionRef} className="py-16 md:py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div
          className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="inline-block bg-[#78B9F5]/10 text-[#78B9F5] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Program Benefits
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F203A] mb-4">What You Will Get</h2>
          <p className="text-[#0F203A]/60 max-w-2xl mx-auto">
            Everything you need to transform your career in one comprehensive program
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div
                key={index}
                className={`group relative bg-gradient-to-br from-white to-[#f8f9ff] rounded-2xl p-6 border border-[#0F203A]/5 hover:border-[#BFA4F6]/30 hover:shadow-2xl hover:shadow-[#BFA4F6]/10 transition-all duration-500 cursor-pointer ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Hover background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#BFA4F6]/5 to-[#78B9F5]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  {/* Icon with hover effect */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#BFA4F6] to-[#78B9F5] rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg shadow-[#BFA4F6]/20">
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    {/* Stat badge */}
                    <div className="text-right">
                      <div className="text-xl font-bold text-[#BFA4F6] group-hover:scale-110 transition-transform">
                        {benefit.stat}
                      </div>
                      <div className="text-xs text-[#0F203A]/50">{benefit.statLabel}</div>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-[#0F203A] mb-2 group-hover:text-[#BFA4F6] transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-[#0F203A]/60 text-sm leading-relaxed">{benefit.description}</p>

                  {/* Animated line */}
                  <div className="mt-4 h-1 w-0 group-hover:w-full bg-gradient-to-r from-[#BFA4F6] to-[#78B9F5] rounded-full transition-all duration-500" />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
