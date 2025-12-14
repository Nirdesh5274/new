"use client"

import { BookOpen, Video, FolderKanban, HeadphonesIcon, Users, TrendingUp, ArrowRight, Sparkles } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const benefits = [
  {
    icon: BookOpen,
    title: "Expert Mentorship",
    description: "Get personalized guidance from industry professionals with 10+ years of experience in top companies.",
    stat: "50+",
    statLabel: "Expert Mentors",
    gradient: "from-[#BFA4F6] to-[#9b7ed9]",
    bgHover: "group-hover:bg-[#BFA4F6]",
  },
  {
    icon: Video,
    title: "Live Classes",
    description: "Participate in interactive live sessions with real-time doubt clearing and hands-on learning.",
    stat: "100+",
    statLabel: "Hours of Content",
    gradient: "from-[#78B9F5] to-[#5a9fd8]",
    bgHover: "group-hover:bg-[#78B9F5]",
  },
  {
    icon: FolderKanban,
    title: "Real Projects",
    description: "Build your portfolio with 5+ hands-on projects that employers actually value and recognize.",
    stat: "5+",
    statLabel: "Industry Projects",
    gradient: "from-[#0F203A] to-[#1a3050]",
    bgHover: "group-hover:bg-[#0F203A]",
  },
  {
    icon: HeadphonesIcon,
    title: "Career Support",
    description: "Dedicated placement assistance with resume building, interview prep, and job referrals.",
    stat: "24/7",
    statLabel: "Support Access",
    gradient: "from-[#BFA4F6] to-[#9b7ed9]",
    bgHover: "group-hover:bg-[#BFA4F6]",
  },
  {
    icon: Users,
    title: "Community Access",
    description: "Join a thriving community of learners and professionals for networking and collaboration.",
    stat: "1000+",
    statLabel: "Active Members",
    gradient: "from-[#78B9F5] to-[#5a9fd8]",
    bgHover: "group-hover:bg-[#78B9F5]",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    description: "Structured learning path designed for rapid career progression and salary increment.",
    stat: "3x",
    statLabel: "Salary Growth",
    gradient: "from-[#0F203A] to-[#1a3050]",
    bgHover: "group-hover:bg-[#0F203A]",
  },
]

export function Benefits() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-8 sm:py-12 md:py-16 lg:py-24 px-4 sm:px-6 md:px-8 bg-gradient-to-b from-white to-[#f8f6ff]">
      <div className="w-full max-w-[1400px] mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#78B9F5]/20 to-[#BFA4F6]/20 border border-[#78B9F5]/30 px-5 py-2.5 rounded-full text-sm font-bold mb-6">
            <Sparkles className="h-4 w-4 text-[#78B9F5]" />
            <span className="bg-gradient-to-r from-[#78B9F5] to-[#BFA4F6] bg-clip-text text-transparent">
              Program Benefits
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0F203A] mb-4 sm:mb-5">
            What You Will{" "}
            <span className="bg-gradient-to-r from-[#BFA4F6] to-[#78B9F5] bg-clip-text text-transparent">Get</span>
          </h2>
          <p className="text-[#0F203A]/60 max-w-2xl mx-auto text-base sm:text-lg md:text-xl leading-relaxed px-2 sm:px-0">
            Everything you need to transform your career in one comprehensive program
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            const isHovered = hoveredIndex === index

            return (
              <div
                key={index}
                className={`group relative bg-white rounded-3xl p-8 border-2 transition-all duration-500 cursor-pointer overflow-hidden ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                } ${isHovered ? "border-transparent shadow-2xl scale-[1.03]" : "border-[#0F203A]/10 hover:border-[#BFA4F6]/30 shadow-lg"}`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Gradient border on hover */}
                <div
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${benefit.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`}
                  style={{ padding: "2px" }}
                >
                  <div className="absolute inset-[2px] bg-white rounded-3xl" />
                </div>

                {/* Background glow on hover */}
                <div
                  className={`absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl transition-all duration-500 ${
                    isHovered ? "opacity-30" : "opacity-0"
                  } bg-gradient-to-br ${benefit.gradient}`}
                />

                <div className="relative z-10">
                  {/* Icon container with flip and glow effect */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="relative">
                      {/* Icon background with animation */}
                      <div
                        className={`w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                          isHovered
                            ? `bg-gradient-to-br ${benefit.gradient} shadow-xl scale-110`
                            : "bg-gradient-to-br from-[#f5f3ff] to-[#f0f7ff]"
                        }`}
                        style={{
                          boxShadow: isHovered ? `0 15px 40px rgba(191, 164, 246, 0.4)` : "none",
                        }}
                      >
                        <Icon
                          className={`h-10 w-10 transition-all duration-500 ${
                            isHovered ? "text-white scale-110 drop-shadow-lg" : "text-[#BFA4F6]"
                          }`}
                        />
                      </div>
                      {/* Sparkle effect on hover */}
                      <div
                        className={`absolute -top-1 -right-1 transition-all duration-300 ${isHovered ? "opacity-100 scale-100" : "opacity-0 scale-0"}`}
                      >
                        <Sparkles className="h-5 w-5 text-[#BFA4F6] animate-pulse" />
                      </div>
                    </div>

                    {/* Stat badge with animation */}
                    <div
                      className={`text-right transition-all duration-500 ${isHovered ? "scale-110 translate-y-[-4px]" : ""}`}
                    >
                      <div
                        className={`text-3xl font-extrabold transition-colors duration-300 bg-gradient-to-r ${benefit.gradient} bg-clip-text text-transparent`}
                      >
                        {benefit.stat}
                      </div>
                      <div className="text-xs text-[#0F203A]/50 font-semibold tracking-wide uppercase">
                        {benefit.statLabel}
                      </div>
                    </div>
                  </div>

                  <h3
                    className={`text-xl md:text-2xl font-bold mb-3 transition-all duration-300 ${
                      isHovered ? "text-[#0F203A]" : "text-[#0F203A]"
                    }`}
                  >
                    {benefit.title}
                  </h3>
                  <p className="text-[#0F203A]/60 text-base leading-relaxed mb-5">{benefit.description}</p>

                  {/* Learn more link with animation */}
                  <div
                    className={`flex items-center gap-2 font-bold transition-all duration-300 ${
                      isHovered ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                    }`}
                  >
                    <span className={`bg-gradient-to-r ${benefit.gradient} bg-clip-text text-transparent`}>
                      Learn More
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 text-[#BFA4F6] transition-transform duration-300 ${isHovered ? "translate-x-1" : ""}`}
                    />
                  </div>

                  {/* Animated bottom gradient line */}
                  <div
                    className={`absolute bottom-0 left-0 h-1.5 rounded-full bg-gradient-to-r ${benefit.gradient} transition-all duration-500 ${
                      isHovered ? "w-full" : "w-0"
                    }`}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
