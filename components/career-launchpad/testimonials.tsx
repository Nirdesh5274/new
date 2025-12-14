"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { useState, useEffect, useRef } from "react"

const testimonials = [
  {
    name: "Ankit Verma",
    role: "Software Engineer",
    company: "Google",
    content:
      "The Career Launchpad program was a game-changer for me. The mentorship and project work helped me land my dream job at Google! The structured approach and real-world projects made all the difference.",
    rating: 5,
    image: "AV",
  },
  {
    name: "Neha Singh",
    role: "Data Analyst",
    company: "Microsoft",
    content:
      "Amazing experience! The personalized guidance and interview preparation gave me the confidence to crack top company interviews. My mentor was incredibly supportive throughout the journey.",
    rating: 5,
    image: "NS",
  },
  {
    name: "Rohan Gupta",
    role: "Full Stack Developer",
    company: "Amazon",
    content:
      "Best investment in my career. The real-world projects and mentor support made all the difference in my job search. I went from zero confidence to landing my dream role in 4 months!",
    rating: 5,
    image: "RG",
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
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

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section ref={sectionRef} className="py-16 md:py-20 px-4 bg-gradient-to-br from-white to-[#f8f9ff]">
      <div className="container mx-auto max-w-5xl">
        <div
          className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="inline-block bg-[#78B9F5]/10 text-[#78B9F5] px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Student Reviews
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F203A] mb-4">What Our Students Say</h2>
          <p className="text-[#0F203A]/60 max-w-2xl mx-auto">
            Hear from our successful graduates about their transformation journey
          </p>
        </div>

        <div
          className={`relative transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <Card className="bg-white border-0 rounded-3xl shadow-xl shadow-[#BFA4F6]/10 overflow-hidden">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-5">
                {/* Left - Testimonial content */}
                <div className="md:col-span-3 p-8 md:p-12">
                  <Quote className="h-12 w-12 text-[#BFA4F6]/20 mb-6" />

                  {/* Rating */}
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-[#BFA4F6] text-[#BFA4F6]" />
                    ))}
                  </div>

                  <p className="text-xl text-[#0F203A] mb-8 leading-relaxed text-balance">
                    "{testimonials[currentIndex].content}"
                  </p>

                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#BFA4F6] to-[#78B9F5] rounded-2xl flex items-center justify-center">
                      <span className="text-lg font-bold text-white">{testimonials[currentIndex].image}</span>
                    </div>
                    <div>
                      <p className="font-bold text-[#0F203A] text-lg">{testimonials[currentIndex].name}</p>
                      <p className="text-sm text-[#0F203A]/60">
                        {testimonials[currentIndex].role} at{" "}
                        <span className="text-[#BFA4F6] font-semibold">{testimonials[currentIndex].company}</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right - Navigation */}
                <div className="md:col-span-2 bg-gradient-to-br from-[#BFA4F6] to-[#78B9F5] p-8 md:p-12 flex flex-col justify-center items-center">
                  <div className="text-center text-white mb-8">
                    <div className="text-6xl font-bold mb-2">
                      {currentIndex + 1}
                      <span className="text-2xl text-white/60">/{testimonials.length}</span>
                    </div>
                    <p className="text-white/80">Success Stories</p>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={prevTestimonial}
                      className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:text-[#BFA4F6] transition-all duration-300 text-white"
                      aria-label="Previous testimonial"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button
                      onClick={nextTestimonial}
                      className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white hover:text-[#BFA4F6] transition-all duration-300 text-white"
                      aria-label="Next testimonial"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </div>

                  {/* Dots */}
                  <div className="flex gap-2 mt-6">
                    {testimonials.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`transition-all duration-300 rounded-full ${
                          index === currentIndex ? "bg-white w-8 h-2" : "bg-white/40 w-2 h-2"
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
