import { HeroSection } from "@/components/career-launchpad/hero-section"
import { ProgramOverview } from "@/components/career-launchpad/program-overview"
import { TargetAudience } from "@/components/career-launchpad/target-audience"
import { Benefits } from "@/components/career-launchpad/benefits"
import { MentorshipStructure } from "@/components/career-launchpad/mentorship-structure"
import { Curriculum } from "@/components/career-launchpad/curriculum"
import { Mentors } from "@/components/career-launchpad/mentors"
import { SuccessStories } from "@/components/career-launchpad/success-stories"
import { Testimonials } from "@/components/career-launchpad/testimonials"
import { FAQ } from "@/components/career-launchpad/faq"
import { CTASection } from "@/components/career-launchpad/cta-section"
import { ContactForm } from "@/components/career-launchpad/contact-form"

export default function CareerLaunchpadPage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ProgramOverview />
      <TargetAudience />
      <Benefits />
      <MentorshipStructure />
      <Curriculum />
      <Mentors />
      <SuccessStories />
      <Testimonials />
      <FAQ />
      <CTASection />
      <ContactForm />
    </main>
  )
}
