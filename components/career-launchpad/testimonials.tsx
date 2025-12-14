"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star, ChevronLeft, ChevronRight, Quote, Play } from "lucide-react"
import { useState, useEffect, useRef } from "react"

const testimonials = [
  {
    name: "Ankit Verma",
    role: "Software Engineer",
    company: "Google",
    content:
      "The Career Launchpad program was a game-changer for me. The mentorship and project work helped me land my dream job at Google! The structured approach and real-world projects made all the difference in my preparation.",
    rating: 5,
    initials: "AV",
    color: "#BFA4F6",
    package: "18 LPA",
  },
  {
    name: "Neha Singh",
    role: "Data Analyst",
    company: "Microsoft",
    content:
      "Amazing experience! The personalized guidance and interview preparation gave me the confidence to crack top company interviews. My mentor was incredibly supportive throughout the entire journey.",
    rating: 5,
    initials: "NS",
    color: "#78B9F5",
    package: "15 LPA",
  },
  {
    name: "Rohan Gupta",
    role: "Full Stack Developer",
    company: "Amazon",
    content:
      "Best investment in my career. The real-world projects and mentor support made all the difference in my job search. I went from zero confidence to landing my dream role in just 4 months!",
    rating: 5,
    initials: "RG",
    color: "#0F203A",
    package: "22 LPA",
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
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

  const navigateTestimonial = (direction: "next" | "prev") => {
    if (isAnimating) return
    setIsAnimating(true)

    if (direction === "next") {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    } else {
      setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    }

    setTimeout(() => setIsAnimating(false), 500)
  }

  return (
    <section
      ref={sectionRef}
      className="py-8 sm:py-10 md:py-12 lg:py-16 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-white via-[#f8f9ff] to-white"
    >
      <div className="w-full max-w-[1200px] mx-auto">
        <div
          className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="inline-block bg-[#78B9F5]/15 text-[#78B9F5] px-5 py-2 rounded-full text-sm font-bold mb-4">
            Student Reviews
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F203A] mb-3 sm:mb-4">What Our Students Say</h2>
          <p className="text-[#0F203A]/60 max-w-2xl mx-auto text-base sm:text-lg px-2 sm:px-0">
            Hear from our successful graduates about their transformation journey
          </p>
        </div>

        <div
          className={`relative transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <Card className="bg-white border-0 rounded-3xl shadow-2xl shadow-[#BFA4F6]/15 overflow-hidden">
            <CardContent className="p-0">
              <div className="grid grid-cols-1 md:grid-cols-5">
                {/* Left - Testimonial content */}
                <div className="md:col-span-3 p-6 sm:p-8 md:p-12 relative">
                  <Quote className="absolute top-8 left-8 h-16 w-16 text-[#BFA4F6]/10" />

                  <div
                    className={`transition-all duration-500 ${isAnimating ? "opacity-0 translate-x-4" : "opacity-100 translate-x-0"}`}
                  >
                    {/* Rating */}
                    <div className="flex gap-1 mb-6 relative z-10">
                      {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-[#BFA4F6] text-[#BFA4F6]" />
                      ))}
                    </div>

                    <p className="text-lg sm:text-xl md:text-2xl text-[#0F203A] mb-6 sm:mb-8 leading-relaxed relative z-10">
                      "{testimonials[currentIndex].content}"
                    </p>

                    <div className="flex items-center gap-4 relative z-10">
                      <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
                        style={{ backgroundColor: testimonials[currentIndex].color }}
                      >
                        <span className="text-xl font-bold text-white">{testimonials[currentIndex].initials}</span>
                      </div>
                      <div>
                        <p className="font-bold text-[#0F203A] text-lg">{testimonials[currentIndex].name}</p>
                        <p className="text-sm text-[#0F203A]/60">
                          {testimonials[currentIndex].role} at{" "}
                          <span className="font-semibold" style={{ color: testimonials[currentIndex].color }}>
                            {testimonials[currentIndex].company}
                          </span>
                        </p>
                        <p className="text-sm font-bold text-green-600 mt-1">
                          Package: {testimonials[currentIndex].package}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right - Navigation - Enhanced */}
                <div
                  className="md:col-span-2 p-8 md:p-12 flex flex-col justify-center items-center relative overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${testimonials[currentIndex].color}, ${testimonials[currentIndex].color}CC)`,
                  }}
                >
                  {/* Decorative circles */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

                  <div className="text-center text-white mb-8 relative z-10">
                    <div className="text-7xl font-bold mb-2">
                      {currentIndex + 1}
                      <span className="text-3xl text-white/60">/{testimonials.length}</span>
                    </div>
                    <p className="text-white/80 text-lg">Success Stories</p>
                  </div>

                  {/* Video play button placeholder */}
                  <button className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-8 hover:bg-white/30 hover:scale-110 transition-all duration-300 relative z-10">
                    <Play className="h-6 w-6 text-white ml-1" />
                  </button>

                  <div className="flex gap-4 relative z-10">
                    <button
                      onClick={() => navigateTestimonial("prev")}
                      className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:text-[#BFA4F6] transition-all duration-300 text-white hover:scale-110"
                      aria-label="Previous testimonial"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button
                      onClick={() => navigateTestimonial("next")}
                      className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:text-[#BFA4F6] transition-all duration-300 text-white hover:scale-110"
                      aria-label="Next testimonial"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </div>

                  {/* Dots indicator */}
                  <div className="flex gap-2 mt-6 relative z-10">
                    {testimonials.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`transition-all duration-300 rounded-full ${
                          index === currentIndex ? "bg-white w-10 h-3" : "bg-white/40 w-3 h-3 hover:bg-white/60"
                        }`}
                        aria-label={`Go to testimonial ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
