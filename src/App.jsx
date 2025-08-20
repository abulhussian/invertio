import Header from "./components/Header"
import HeroSection from "./components/HeroSection"
import ClientLogos from "./components/ClientLogos"
import ServicesSection from "./components/ServiceSection"
import AboutSection from "./components/AboutSection"
import StatisticsSection from "./components/StatisticsSection"
import ContactSection from "./components/ContactSection"
import PortfolioSection from "./components/PortfolioSection"
import PricingSection from "./components/PricingSection"
import TestimonialSection from "./components/TestimonialsSection"
import Footer from "./components/Footer"
import "./index.css"

function App() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ClientLogos />
      <ServicesSection />
      <AboutSection />
      <StatisticsSection />
      <ContactSection />
      <PortfolioSection />
      {/* <PricingSection /> */}
      <TestimonialSection />
      <Footer />
    </main>
  )
}

export default App
