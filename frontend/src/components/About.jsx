import React from 'react';
import { motion } from 'framer-motion';
import myImage from '../assets/1000078424.png';
import { User, BookOpen, Target, Code2, Brain, Rocket, Lightbulb } from 'lucide-react';

const personalInfo = {
  about: "I'm a passionate developer with a strong foundation in both front-end development. I also delve into the world of AI/ML and have a keen eye for UI/UX design, aiming to create intelligent and beautiful digital experiences.",
  education: "K.S.Rangasamy College of Technology,Tiruchengode",
  careerObjective: "To leverage my skills in full-stack development, AI/ML, and design to build innovative, user-centric solutions.",
};

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-gradient">About Me</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-8 md:p-10 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-accent/30 transition-colors"></div>

            <User className="w-10 h-10 text-secondary mb-6" />
            <h3 className="text-2xl font-heading font-bold mb-4 text-white">Who am I?</h3>
            <p className="text-white/70 leading-relaxed text-lg">
              {personalInfo.about}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center items-center"
          >
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-accent to-glow opacity-30 blur-2xl group-hover:opacity-60 transition duration-1000 rounded-2xl"></div>
              <img src={myImage} alt="Nitheesh" className="relative w-full max-w-sm rounded-2xl object-cover glass-card p-2" />
            </div>
          </motion.div>
        </div>

        {/* My Development Journey Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-32 mb-16 relative z-10"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-gradient">My Development Journey</h2>
          <p className="text-white/70 max-w-2xl mx-auto text-lg mb-8">
            My journey from learning the fundamentals to building real-world AI and Full Stack applications.
          </p>
          <div className="w-24 h-1 bg-glow mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative max-w-4xl mx-auto py-10 z-10">
          {/* Animated Vertical Line (Now on the Left) */}
          <div className="absolute left-8 md:left-16 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2 overflow-hidden rounded-full">
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute top-0 w-full bg-gradient-to-b from-accent to-glow"
            ></motion.div>
          </div>

          {/* Floating Particles Background */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div
              animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 left-1/4 w-3 h-3 bg-accent rounded-full blur-sm"
            />
            <motion.div
              animate={{ y: [0, 30, 0], opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-1/2 right-1/4 w-4 h-4 bg-glow rounded-full blur-[2px]"
            />
          </div>

          {/* 2025 Entry */}
          <div className="relative flex items-center justify-start mb-24 group">
            {/* Attractive Left Node */}
            <div className="absolute left-8 md:left-16 -translate-x-1/2 w-14 h-14 md:w-16 md:h-16 rounded-full bg-black border border-accent/50 flex items-center justify-center z-10 shadow-[0_0_20px_rgba(124,58,237,0.4)] group-hover:shadow-[0_0_40px_rgba(124,58,237,0.8)] group-hover:scale-110 group-hover:border-accent group-hover:bg-accent/10 transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-1.5 md:inset-2 rounded-full border border-accent/30 group-hover:border-accent/60 transition-colors duration-500"></div>
              <Code2 className="w-6 h-6 md:w-7 md:h-7 text-accent group-hover:text-white transition-colors duration-300 relative z-10" />
            </div>

            {/* Content Card (Right side) */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              whileHover={{ y: -5 }}
              className="w-full pl-24 md:pl-32 text-left"
            >
              <div className="glass-card p-6 md:p-8 relative overflow-hidden border border-white/10 group-hover:border-accent/50 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.3)] group-hover:shadow-[0_15px_40px_rgba(124,58,237,0.2)]">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent pointer-events-none"></div>

                <div className="flex flex-col items-start mb-4 relative z-10">
                  <span className="text-accent font-heading font-bold text-xl mb-2">2025 — Beginning the Journey</span>
                  <div className="inline-block px-3 py-1 rounded bg-black/40 border border-white/10 font-mono text-xs text-white/60 mb-4 shadow-inner">
                    console.log('Learning Starts');
                  </div>
                </div>

                <p className="text-white/70 mb-6 leading-relaxed text-sm md:text-base relative z-10">
                  Started my journey in AI, Full Stack Development, and UI/UX Design by learning programming fundamentals and exploring modern technologies. Developed a strong foundation through continuous practice and hands-on learning.
                </p>

                <ul className="flex flex-col gap-2 relative z-10">
                  {[
                    "Learned HTML, CSS, JavaScript",
                    "Started React.js and Tailwind CSS",
                    "Learned C &Python fundamentals",
                    "Explored Git & GitHub",
                    "Learned SQL and Database basics",
                    "Built simple practice applications",
                    "Improved problem-solving skills"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-white/80 text-sm">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(124,58,237,0.8)] shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          {/* 2026 Entry */}
          <div className="relative flex items-center justify-start mb-10 group">
            {/* Attractive Left Node */}
            <div className="absolute left-8 md:left-16 -translate-x-1/2 w-14 h-14 md:w-16 md:h-16 rounded-full bg-black border border-glow/50 flex items-center justify-center z-10 shadow-[0_0_20px_rgba(45,212,191,0.4)] group-hover:shadow-[0_0_40px_rgba(45,212,191,0.8)] group-hover:scale-110 group-hover:border-glow group-hover:bg-glow/10 transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-glow/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute inset-1.5 md:inset-2 rounded-full border border-glow/30 group-hover:border-glow/60 transition-colors duration-500"></div>
              <Rocket className="w-6 h-6 md:w-7 md:h-7 text-glow group-hover:text-white transition-colors duration-300 relative z-10" />
            </div>

            {/* Content Card (Right side) */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              whileHover={{ y: -5 }}
              className="w-full pl-24 md:pl-32 text-left"
            >
              <div className="glass-card p-6 md:p-8 relative overflow-hidden border border-white/10 group-hover:border-glow/50 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.3)] group-hover:shadow-[0_15px_40px_rgba(45,212,191,0.2)]">
                <div className="absolute inset-0 bg-gradient-to-br from-glow/5 to-transparent pointer-events-none"></div>

                <div className="flex flex-col items-start mb-4 relative z-10">
                  <span className="text-glow font-heading font-bold text-xl mb-2">2026 — Building Small Projects</span>
                  <div className="inline-block px-3 py-1 rounded bg-black/40 border border-white/10 font-mono text-xs text-white/60 mb-4 shadow-inner">
                    npm run build
                  </div>
                </div>

                <p className="text-white/70 mb-6 leading-relaxed text-sm md:text-base relative z-10">
                  Applied my knowledge by building real-world projects and strengthening my skills in frontend,AI and UI/UX design. Focused on creating responsive, modern, and user-friendly applications.
                </p>

                <ul className="flex flex-col gap-2 relative z-10">
                  {[
                    "Built AI Summary Pro",
                    "Developed JOJO Ice Cream Landing Page",
                    "Created responsive React websites",
                    "Worked with REST APIs",
                    "Learned deployment using Vercel",
                    "Improved UI/UX design skills",
                    "Practiced clean and reusable code"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-white/80 text-sm">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-glow shadow-[0_0_8px_rgba(45,212,191,0.8)] shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Infographic Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-24 glass-card rounded-3xl p-10 md:p-16 relative z-10"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
            {/* Item 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(249,115,22,0.3)] transform hover:-translate-y-2 transition-transform">
                <Code2 className="w-10 h-10 text-white" />
              </div>
              <h4 className="text-3xl font-heading font-bold text-white mb-1">6+</h4>
              <p className="text-white/60 font-medium tracking-wide uppercase text-sm">Projects Built</p>
            </div>

            {/* Item 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(45,212,191,0.3)] transform hover:-translate-y-2 transition-transform">
                <Brain className="w-10 h-10 text-white" />
              </div>
              <h4 className="text-3xl font-heading font-bold text-white mb-1">6+</h4>
              <p className="text-white/60 font-medium tracking-wide uppercase text-sm">AI Models</p>
            </div>

            {/* Item 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(249,115,22,0.3)] transform hover:-translate-y-2 transition-transform">
                <Rocket className="w-10 h-10 text-white" />
              </div>
              <h4 className="text-3xl font-heading font-bold text-white mb-1">3+</h4>
              <p className="text-white/60 font-medium tracking-wide uppercase text-sm">Awards Won</p>
            </div>

            {/* Item 4 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(45,212,191,0.3)] transform hover:-translate-y-2 transition-transform">
                <Lightbulb className="w-10 h-10 text-white" />
              </div>
              <h4 className="text-3xl font-heading font-bold text-white mb-1">B.E.</h4>
              <p className="text-white/60 font-medium tracking-wide uppercase text-sm">AI & ML</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
