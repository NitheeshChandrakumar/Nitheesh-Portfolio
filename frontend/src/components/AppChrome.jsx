import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { navLinks, socialLinks } from '../data/siteData'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  // Close mobile menu when window resizes past mobile breakpoint
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) setIsOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
        <a href="#home" className="font-display text-lg font-semibold tracking-[0.2em] text-white">
          NITHEESH C
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 xl:flex">
          {navLinks.slice(1).map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-sm text-white/70 transition hover:text-white">
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a href="#contact" className="hidden sm:inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition duration-300 hover:border-cyan/50 hover:bg-cyan/10">
            Contact Me
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/5 xl:hidden text-white"
            aria-label="Toggle Menu"
          >
            <span className={`h-0.5 w-5 bg-white transition-transform duration-300 ${isOpen ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`h-0.5 w-5 bg-white transition-opacity duration-300 ${isOpen ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 w-5 bg-white transition-transform duration-300 ${isOpen ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full border-b border-white/10 bg-black/95 px-6 py-6 backdrop-blur-2xl xl:hidden"
          >
            <nav className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="text-md font-medium text-white/70 transition hover:text-white"
                >
                  {link}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 py-3 text-sm font-medium text-white transition sm:hidden"
              >
                Contact Me
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return <motion.div style={{ scaleX }} className="fixed left-0 top-0 z-[60] h-1 w-full origin-left bg-gradient-to-r from-cyan via-accent to-glow" />
}

export function CursorSpotlight() {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMove = (event) => setPosition({ x: event.clientX, y: event.clientY })
    window.addEventListener('pointermove', handleMove)
    return () => window.removeEventListener('pointermove', handleMove)
  }, [])

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 opacity-70 mix-blend-screen"
      style={{ background: `radial-gradient(circle at ${position.x}px ${position.y}px, rgba(0,229,255,0.11), transparent 20%)` }}
    />
  )
}

export function PageLoader() {
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-bg">
      <div className="relative h-32 w-32 rounded-full border border-white/10 bg-white/5 shadow-glow">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }} className="absolute inset-2 rounded-full border border-cyan/40" />
        <motion.div animate={{ rotate: -360 }} transition={{ duration: 3.8, repeat: Infinity, ease: 'linear' }} className="absolute inset-5 rounded-full border border-glow/40" />
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="font-display text-sm uppercase tracking-[0.4em] text-white/60">Loading</p>
            <p className="mt-2 text-lg font-semibold text-white">Nitheesh C</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 px-5 py-14 sm:px-8 lg:px-10">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.12),transparent_28%),radial-gradient(circle_at_bottom,rgba(0,229,255,0.1),transparent_24%)]" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="font-display text-2xl font-semibold tracking-[0.3em] text-white">NITHEESH C</div>
          <p className="mt-3 max-w-md text-sm leading-7 text-white/60">
            Full Stack Developer, AI/ML Student, and UI/UX Designer building premium digital experiences.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-white/65">
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href} className="transition hover:text-white">
              {link.label}
            </a>
          ))}
        </div>
      </div>
      <div className="relative mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-sm text-white/55">
        © 2026 Nitheesh C. All Rights Reserved.
      </div>
    </footer>
  )
}