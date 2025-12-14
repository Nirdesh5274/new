"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronDown, MessageCircle, HelpCircle } from "lucide-react"

const faqs = [
  {
    question: "What is the duration of the Career Launchpad program?",
    answer:
      "The program typically runs for 3-6 months, depending on the track you choose. We offer flexible schedules to accommodate working professionals and students with weekend batches available.",
  },
  {
    question: "Do I need prior experience to join?",
    answer:
      "No prior experience is required! Our program is designed for students, freshers, and working professionals at any skill level. We'll guide you from basics to advanced concepts with personalized attention.",
  },
  {
    question: "What kind of placement support do you provide?",
    answer:
      "We offer comprehensive placement support including resume building, mock interviews, soft skills training, and direct referrals to our 100+ partner companies including top MNCs.",
  },
  {
    question: "Are the classes live or recorded?",
    answer:
      "We conduct live interactive classes with real-time doubt clearing. All sessions are also recorded and available for review at your convenience for lifetime access.",
  },
  {
    question: "What is the fee structure?",
    answer:
      "Our fee structure varies based on the track and payment plan you choose. We offer flexible EMI options starting from Rs. 5000/month and early bird discounts up to 20%. Contact us for detailed pricing.",
  },
  {
    question: "Is there a refund policy?",
    answer:
      "Yes, we offer a 7-day money-back guarantee. If you're not satisfied with the program within the first week, you can request a full refund, no questions asked.",
  },
]

export function FAQ() {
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
    <section ref={sectionRef} className="py-8 sm:py-10 md:py-12 lg:py-16 px-4 sm:px-6 md:px-8 bg-[#0F203A] relative overflow-hidden">
      {/* Enhanced background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-[#BFA4F6]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-56 h-56 bg-[#78B9F5]/5 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="w-full max-w-[1000px] mx-auto relative z-10">
        <div
          className={`text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="inline-flex items-center gap-2 bg-[#78B9F5]/20 text-[#78B9F5] px-5 py-2 rounded-full text-sm font-bold mb-4 backdrop-blur-sm">
            <HelpCircle className="h-4 w-4" />
            Got Questions?
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4">Frequently Asked Questions</h2>
          <p className="text-white/60 max-w-2xl mx-auto text-base sm:text-lg px-2 sm:px-0">
            Find answers to the most common questions about our program
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            const isHovered = hoveredIndex === index
            return (
              <div
                key={index}
                className={`bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                } ${isOpen ? "shadow-xl shadow-[#BFA4F6]/20 border-[#BFA4F6]/30" : ""} ${
                  isHovered && !isOpen ? "border-white/20" : ""
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center gap-4 p-6 text-left"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
                      isOpen ? "bg-[#BFA4F6] scale-110" : "bg-white/10"
                    }`}
                  >
                    <MessageCircle className={`h-5 w-5 ${isOpen ? "text-white" : "text-[#BFA4F6]"}`} />
                  </div>
                  <span
                    className={`flex-1 text-lg font-semibold transition-colors ${
                      isOpen ? "text-[#BFA4F6]" : "text-white"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
                      isOpen ? "rotate-180 bg-[#BFA4F6]" : "bg-white/10"
                    }`}
                  >
                    <ChevronDown className="h-5 w-5 text-white" />
                  </div>
                </button>

                <div className={`grid transition-all duration-500 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 pt-0 ml-16">
                      <p className="text-white/70 leading-relaxed text-base">{faq.answer}</p>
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
