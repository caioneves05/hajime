import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import BenefitsSection from "@/components/benefits-section"
import BeltsAndSocialProof from "@/components/belts-and-social-proof"
import FAQSection from "@/components/faq-section"
import ContactForm from "@/components/contact-form"
import Footer from "@/components/footer"

export default function HajimeLanding() {
  return (
    <div className="min-h-screen bg-linear-to-b from-background to-muted/30">
      <Header />
      <HeroSection />
      <BenefitsSection />
      <BeltsAndSocialProof />
      <FAQSection />
      <ContactForm />
      <Footer />
    </div>
  )
}