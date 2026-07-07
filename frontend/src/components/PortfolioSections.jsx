import { motion } from 'framer-motion'
import { ArrowRight, Download, Eye, Github, Instagram, Linkedin, Mail, MapPin, PlayCircle, Send, Sparkles, ArrowUpRight } from 'lucide-react'
import { heroBadges, stats, timeline, skills, services, projects, experience, certificates, testimonials, socialLinks } from '../data/siteData'
import { useTypingText } from '../hooks/useTypingText'
import { PortfolioScene } from './three/PortfolioScene'

function SectionShell({ id, eyebrow, title, subtitle, children, className = '' }) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:px-10 ${className}`}>
      <div className="mb-10 flex flex-col gap-4">
        <span className="text-xs uppercase tracking-[0.4em] text-cyan/80">{eyebrow}</span>
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">{title}</h2>
          {subtitle ? <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">{subtitle}</p> : null}
        </div>
      </div>
      {children}
    </section>
  )
}

function GlassCard({ children, className = '' }) {
  return (
    <div
      className={`rounded-[28px] border border-white/10 bg-white/[0.06] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-2xl ${className}`}
    >
      {children}
    </div>
  )
}

function MagneticButton({ href, children, variant = 'primary', className = '', ...rest }) {
  const base =
    'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition duration-300 will-change-transform'
  const styles =
    variant === 'primary'
      ? 'bg-white text-black hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(255,255,255,0.25)]'
      : 'border border-white/15 bg-white/5 text-white hover:border-cyan/50 hover:bg-cyan/10'

  if (href) {
    return (
      <a href={href} className={`${base} ${styles} ${className}`} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={`${base} ${styles} ${className}`} {...rest}>
      {children}
    </button>
  )
}

function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Hero() {
  const typed = useTypingText(['Full Stack Developer', 'AI/ML Enthusiast', 'UI/UX Designer'])

  return (
    <section id="home" className="relative isolate min-h-screen overflow-hidden px-5 pt-28 sm:px-8 lg:px-10">
      <PortfolioScene />
      <div className="mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-6">
        <div className="relative z-10 lg:col-span-7">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/65 backdrop-blur-xl">
              <Sparkles className="h-4 w-4 text-cyan" />
              Premium 3D Portfolio
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 max-w-4xl font-display text-6xl font-semibold leading-[0.9] tracking-tight text-white sm:text-7xl lg:text-[7.5rem]">
              Hello, I&apos;m <span className="bg-gradient-to-r from-white via-cyan to-glow bg-clip-text text-transparent">Nitheesh</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72 sm:text-xl">
              Passionate full stack builder shaping luxury interfaces, intelligent applications, and cinematic web experiences.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <p className="mt-3 font-display text-xl uppercase tracking-[0.26em] text-cyan/90 sm:text-2xl">{typed}<span className="animate-pulse">|</span></p>
          </Reveal>
          <Reveal delay={0.28}>
            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton href="#projects">
                View Projects <ArrowRight className="ml-2 h-4 w-4" />
              </MagneticButton>
              <MagneticButton href="/resume.pdf" variant="secondary">
                Download Resume <Download className="ml-2 h-4 w-4" />
              </MagneticButton>
              <MagneticButton href="#contact" variant="secondary">
                Contact Me <Mail className="ml-2 h-4 w-4" />
              </MagneticButton>
            </div>
          </Reveal>
          <Reveal delay={0.34}>
            <div className="mt-10 flex flex-wrap gap-3">
              {heroBadges.map((badge) => (
                <span key={badge} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/75 backdrop-blur-xl">
                  {badge}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 lg:col-span-5"
        >
          <div className="rounded-[32px] border border-white/10 bg-white/[0.05] p-4 shadow-2xl shadow-black/50 backdrop-blur-3xl">
            <div className="grid gap-4 rounded-[28px] border border-white/10 bg-black/30 p-5">
              <div className="h-72 rounded-[24px] border border-white/10 bg-gradient-to-br from-white/[0.08] via-white/5 to-cyan/10 p-5">
                <div className="flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-white/55">
                    <span>Interactive 3D Laptop</span>
                    <span>Live</span>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 w-2/3 rounded-full bg-white/20" />
                    <div className="h-2 w-5/6 rounded-full bg-white/20" />
                    <div className="h-2 w-1/2 rounded-full bg-white/20" />
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-xs text-white/55">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-3">React 19</div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-3">3D Motion</div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-3">AI Focus</div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center text-xs uppercase tracking-[0.32em] text-white/60">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">Aurora</div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">Particles</div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">Glow</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export function About() {
  return (
    <SectionShell
      id="about"
      eyebrow="About Me"
      title="Modern interfaces, intelligent systems, and premium motion are the core of how I build."
      subtitle="I am a passionate Full Stack Developer and AI/ML student focused on creating polished web experiences that feel futuristic, usable, and memorable."
    >
      <div className="grid gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <GlassCard className="h-full">
            <div className="flex h-full flex-col justify-between gap-6">
              <div className="aspect-[4/5] overflow-hidden rounded-[24px] border border-white/10 bg-gradient-to-br from-white/12 via-white/5 to-cyan/10 p-5">
                <div className="flex h-full flex-col justify-between rounded-[20px] border border-white/10 bg-black/25 p-5">
                  <div className="text-xs uppercase tracking-[0.35em] text-white/45">Profile</div>
                  <div className="space-y-4">
                    <div className="mx-auto h-40 w-32 overflow-hidden rounded-[28px] border border-white/15 bg-black/30 shadow-glow">
                      <img src="/src/assets/images/profile.svg" alt="Nitheesh C profile" className="h-full w-full object-cover" />
                    </div>
                    <div>
                      <p className="text-lg font-medium text-white">Nitheesh C</p>
                      <p className="mt-2 text-sm text-white/65">Full Stack Developer · AI/ML Student · UI/UX Designer</p>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-sm leading-7 text-white/70">
                Passionate Full Stack Developer and AI/ML student focused on building modern web experiences with beautiful UI and intelligent applications.
              </p>
            </div>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-8">
          <GlassCard className="h-full">
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <motion.div key={stat.label} whileHover={{ y: -6, scale: 1.02 }} className="rounded-[24px] border border-white/10 bg-white/[0.04] p-5">
                  <div className="text-3xl font-semibold text-white">{stat.value}</div>
                  <div className="mt-2 text-sm uppercase tracking-[0.28em] text-white/55">{stat.label}</div>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 grid gap-4">
              {timeline.map((item) => (
                <div key={item.title} className="grid gap-3 rounded-[24px] border border-white/10 bg-black/25 p-5 md:grid-cols-[96px_1fr] md:items-start">
                  <div className="font-display text-lg tracking-[0.22em] text-cyan">{item.year}</div>
                  <div>
                    <h3 className="text-lg font-medium text-white">{item.title}</h3>
                    <p className="mt-1 text-sm leading-7 text-white/65">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </SectionShell>
  )
}

export function Skills() {
  return (
    <SectionShell
      id="skills"
      eyebrow="Skills"
      title="A focused toolkit for creating fast, expressive, and intelligent digital products."
      subtitle="Each card is designed to feel tactile, glowing, and premium while still keeping the structure clean and easy to scan."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {skills.map((skill, index) => (
          <Reveal key={skill.title} delay={index * 0.04}>
            <GlassCard className="h-full min-h-56">
              <div className="flex h-full flex-col justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold text-white">{skill.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <motion.span key={item} whileHover={{ scale: 1.05 }} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/75">
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/[0.08]">
                  <div className="h-full rounded-full bg-gradient-to-r from-accent via-cyan to-glow" style={{ width: `${60 + index * 6}%` }} />
                </div>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  )
}

export function Services() {
  return (
    <SectionShell
      id="services"
      eyebrow="Services"
      title="High-touch services shaped around design clarity, development depth, and AI-ready thinking."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service, index) => (
          <Reveal key={service} delay={index * 0.05}>
            <GlassCard className="group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-cyan/10 opacity-0 transition duration-500 group-hover:opacity-100" />
              <motion.div whileHover={{ y: -6 }} className="relative z-10">
                <div className="mb-8 text-xs uppercase tracking-[0.35em] text-white/45">0{index + 1}</div>
                <h3 className="text-2xl font-semibold text-white">{service}</h3>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  Premium delivery with sharp visuals, responsive structure, and motion that supports the experience rather than distracting from it.
                </p>
              </motion.div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  )
}

export function Projects() {
  return (
    <SectionShell id="projects" eyebrow="Featured Projects" title="Case studies that balance utility, visual polish, and product storytelling.">
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.name} delay={index * 0.06}>
            <GlassCard className="group h-full overflow-hidden p-0">
              <div className="relative h-full">
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-black/10 to-cyan/10 opacity-0 transition duration-500 group-hover:opacity-100" />
                <div className="relative z-10 grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
                  <div className="flex flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="text-xs uppercase tracking-[0.35em] text-white/45">Project {index + 1}</div>
                      <h3 className="mt-3 text-3xl font-semibold text-white">{project.name}</h3>
                      <p className="mt-4 text-sm leading-7 text-white/68">{project.description}</p>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-3">
                      {project.tech.map((tech) => (
                        <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.28em] text-white/65">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <MagneticButton variant="secondary">
                        Live Demo <PlayCircle className="ml-2 h-4 w-4" />
                      </MagneticButton>
                      <MagneticButton variant="secondary">
                        GitHub <Github className="ml-2 h-4 w-4" />
                      </MagneticButton>
                      <MagneticButton variant="secondary">
                        Case Study <ArrowUpRight className="ml-2 h-4 w-4" />
                      </MagneticButton>
                    </div>
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.04 }}
                    className="relative min-h-80 border-t border-white/10 bg-[radial-gradient(circle_at_30%_20%,rgba(0,229,255,0.18),transparent_35%),radial-gradient(circle_at_70%_80%,rgba(124,58,237,0.22),transparent_32%),linear-gradient(135deg,rgba(255,255,255,0.08),rgba(0,0,0,0.25))] lg:border-l lg:border-t-0"
                  >
                    <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent_0%,rgba(255,255,255,0.09)_20%,transparent_40%)] bg-[length:200%_100%] animate-shimmer" />
                    <div className="absolute inset-6 rounded-[24px] border border-white/10 bg-black/25 backdrop-blur-sm" />
                    <div className="absolute bottom-6 left-6 right-6 rounded-[20px] border border-white/10 bg-white/5 p-4 text-sm text-white/70 shadow-cyan">
                      Glass overlay · image zoom · tilt · glow
                    </div>
                  </motion.div>
                </div>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  )
}

export function Experience() {
  return (
    <SectionShell id="experience" eyebrow="Experience" title="A vertical timeline that tracks growth, experiments, and future momentum.">
      <GlassCard>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {experience.map((item, index) => (
            <Reveal key={item} delay={index * 0.04}>
              <div className="relative h-full rounded-[22px] border border-white/10 bg-black/25 p-5">
                <div className="mb-4 h-12 w-12 rounded-full border border-cyan/30 bg-cyan/10 text-center leading-[3rem] text-cyan shadow-cyan">{index + 1}</div>
                <div className="text-xs uppercase tracking-[0.35em] text-white/45">{timeline[index]?.year}</div>
                <h3 className="mt-3 text-lg font-semibold text-white">{item}</h3>
                <p className="mt-3 text-sm leading-7 text-white/65">{timeline[index]?.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </GlassCard>
    </SectionShell>
  )
}

export function Education() {
  return (
    <SectionShell id="education" eyebrow="Education" title="Formal foundation, current focus, and long-term graduation goals.">
      <Reveal>
        <GlassCard className="grid gap-6 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.35em] text-white/45">Degree</div>
            <h3 className="mt-3 text-3xl font-semibold text-white">B.E Computer Science (AI & ML)</h3>
            <p className="mt-4 text-white/68">K.S.Rangasamy College of Technology</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ['CGPA', '7.95 (First Semester)'],
              ['Expected Graduation', '2029'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-[22px] border border-white/10 bg-black/25 p-5">
                <div className="text-xs uppercase tracking-[0.35em] text-white/45">{label}</div>
                <div className="mt-3 text-xl font-semibold text-white">{value}</div>
              </div>
            ))}
          </div>
        </GlassCard>
      </Reveal>
    </SectionShell>
  )
}

export function Certificates() {
  return (
    <SectionShell
      id="certificates"
      eyebrow="Certificates"
      title="Credibility markers presented as illuminated glass cards with subtle motion and glow."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {certificates.map((certificate, index) => (
          <Reveal key={certificate} delay={index * 0.04}>
            <GlassCard className="group h-full">
              <motion.div whileHover={{ y: -6, rotateX: 3, rotateY: -3 }} className="h-full">
                <div className="mb-8 flex items-center justify-between text-xs uppercase tracking-[0.35em] text-white/45">
                  <span>Certificate {index + 1}</span>
                  <span>2026</span>
                </div>
                <h3 className="text-xl font-semibold text-white">{certificate}</h3>
                <div className="mt-8 h-px w-full bg-gradient-to-r from-white/0 via-white/20 to-white/0" />
                <p className="mt-5 text-sm leading-7 text-white/65">
                  Hover glow, shine animation, and floating motion keep the presentation premium without overpowering the content.
                </p>
              </motion.div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  )
}

export function ResumeSection() {
  return (
    <SectionShell id="resume" eyebrow="Resume" title="A dedicated resume area with preview, viewing, and direct PDF download support." subtitle="The same download action is available in the hero section and links directly to public/resume.pdf.">
      <Reveal>
        <GlassCard className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="text-xs uppercase tracking-[0.35em] text-white/45">Animated PDF Preview</div>
            <div className="mt-4 aspect-[4/5] rounded-[26px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),rgba(124,58,237,0.08)_35%,rgba(0,0,0,0.25)_70%)] p-4 shadow-glow">
              <div className="flex h-full flex-col justify-between rounded-[22px] border border-white/10 bg-black/35 p-5 text-white/75">
                <div>
                  <div className="text-sm uppercase tracking-[0.35em] text-cyan">Resume Preview</div>
                  <h3 className="mt-3 text-3xl font-semibold text-white">Nitheesh C</h3>
                  <p className="mt-3 text-sm leading-7 text-white/65">Full Stack Developer · AI/ML Student · UI/UX Designer</p>
                </div>
                <div className="grid gap-2">
                  <div className="h-2 rounded-full bg-white/20" />
                  <div className="h-2 w-5/6 rounded-full bg-white/20" />
                  <div className="h-2 w-2/3 rounded-full bg-white/20" />
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-[26px] border border-white/10 bg-black/25 p-6">
              <div className="text-xs uppercase tracking-[0.35em] text-white/45">Download Resume</div>
              <h3 className="mt-4 text-3xl font-semibold text-white">Ready for hiring teams, mentors, and collaborators.</h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65">
                View the PDF preview here or download the document directly with the dedicated call-to-action buttons.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <MagneticButton href="/resume.pdf">
                  <Download className="mr-2 h-4 w-4" /> Download Resume
                </MagneticButton>
                <MagneticButton href="/resume.pdf" variant="secondary">
                  <Eye className="mr-2 h-4 w-4" /> View Resume
                </MagneticButton>
              </div>
              <div className="mt-8 rounded-[24px] border border-white/10 bg-white/[0.04] p-5 text-sm leading-7 text-white/70">
                The resume lives in <span className="text-cyan">public/resume.pdf</span> so the hero CTA and this section both work as expected.
              </div>
            </div>
          </div>
        </GlassCard>
      </Reveal>
    </SectionShell>
  )
}

export function Testimonials() {
  return (
    <SectionShell id="testimonials" eyebrow="Testimonials" title="A glowing carousel-style strip that feels like a premium social proof reel.">
      <div className="grid gap-6 lg:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Reveal key={testimonial.author} delay={index * 0.05}>
            <GlassCard className="h-full">
              <motion.div whileHover={{ y: -5 }} className="flex h-full flex-col justify-between gap-6">
                <p className="text-lg leading-8 text-white/78">“{testimonial.quote}”</p>
                <div>
                  <div className="text-xs uppercase tracking-[0.35em] text-white/45">{testimonial.author}</div>
                </div>
              </motion.div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  )
}

export function Contact() {
  return (
    <SectionShell id="contact" eyebrow="Contact" title="A glass contact form, social links, and map preview for straightforward outreach.">
      <div className="grid gap-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <GlassCard>
            <form className="grid gap-4">
              {['Name', 'Email', 'Subject'].map((label) => (
                <label key={label} className="grid gap-2 text-sm text-white/70">
                  <span>{label}</span>
                  <input
                    type={label === 'Email' ? 'email' : 'text'}
                    placeholder={label}
                    className="rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-cyan/50"
                  />
                </label>
              ))}
              <label className="grid gap-2 text-sm text-white/70">
                <span>Message</span>
                <textarea
                  rows={6}
                  placeholder="Tell me about your idea"
                  className="rounded-3xl border border-white/10 bg-black/35 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-cyan/50"
                />
              </label>
              <div className="flex flex-wrap gap-3 pt-2">
                <MagneticButton>
                  Send Message <Send className="ml-2 h-4 w-4" />
                </MagneticButton>
                <MagneticButton variant="secondary">
                  <Mail className="mr-2 h-4 w-4" /> Nitheesh@example.com
                </MagneticButton>
              </div>
            </form>
          </GlassCard>
        </Reveal>

        <Reveal className="lg:col-span-5" delay={0.08}>
          <div className="grid gap-6">
            <GlassCard>
              <div className="flex items-center gap-3 text-white/70">
                <MapPin className="h-5 w-5 text-cyan" />
                <span>Google Map Preview</span>
              </div>
              <div className="mt-4 overflow-hidden rounded-[24px] border border-white/10">
                <iframe
                  title="Google Map"
                  src="https://www.google.com/maps?q=Tamil%20Nadu&output=embed"
                  className="h-64 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </GlassCard>
            <GlassCard>
              <div className="text-xs uppercase tracking-[0.35em] text-white/45">Social Links</div>
              <div className="mt-4 grid gap-3">
                {[Github, Linkedin, Instagram].map((Icon, index) => (
                  <a
                    key={index}
                    href={socialLinks[index].href}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white/75 transition hover:border-cyan/40 hover:bg-cyan/10"
                  >
                    <span>{socialLinks[index].label}</span>
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </GlassCard>
          </div>
        </Reveal>
      </div>
    </SectionShell>
  )
}
