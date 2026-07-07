import {
  About,
  Certificates,
  Contact,
  Education,
  Experience,
  Hero,
  Projects,
  ResumeSection,
  Services,
  Skills,
  Testimonials,
} from '../components/PortfolioSections'
import { Footer } from '../components/AppChrome'

export function Home() {
  return (
    <main className="relative overflow-hidden">
      <Hero />
      <About />
      <Skills />
      <Services />
      <Projects />
      <Experience />
      <Education />
      <Certificates />
      <ResumeSection />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}
