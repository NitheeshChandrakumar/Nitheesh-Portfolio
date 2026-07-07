import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';

const personalInfo = {
  name: "Nitheesh",
  roles: ["Full Stack Developer", "AI/ML Student", "UI/UX Designer"],
};

const Hero = () => {
  const videoRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    const playMedia = () => {
      if (videoRef.current && audioRef.current) {
        // Do not play again if either media has already finished
        if (videoRef.current.ended || audioRef.current.ended) {
          return;
        }

        // Sync audio to video time so they don't play out of sync
        if (Math.abs(audioRef.current.currentTime - videoRef.current.currentTime) > 0.5) {
          audioRef.current.currentTime = videoRef.current.currentTime;
        }

        if (audioRef.current.paused) {
          audioRef.current.play().catch(() => { });
        }
        if (videoRef.current.paused) {
          videoRef.current.play().catch(() => { });
        }
      }
    };

    playMedia(); // Attempt to play immediately

    const events = ['mousemove', 'scroll', 'keydown', 'click', 'touchstart'];

    const handleInteraction = () => {
      playMedia();
      // If audio successfully plays, remove the listeners
      if (audioRef.current && !audioRef.current.paused) {
        events.forEach(e => document.removeEventListener(e, handleInteraction));
      }
    };

    events.forEach(e => document.addEventListener(e, handleInteraction));

    return () => {
      events.forEach(e => document.removeEventListener(e, handleInteraction));
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden pointer-events-none">
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40"
      >
        <source src="/vidio.mp4" type="video/mp4" />
      </video>

      {/* Synced Audio */}
      <audio
        ref={audioRef}
        src="/audio/audio (1).mp3"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background z-0 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl md:text-2xl text-secondary font-medium tracking-wide">Hello, I'm {personalInfo.name}</h2>
          </div>

          <div className="h-24 md:h-32 mb-6">
            <TypeAnimation
              sequence={[
                personalInfo.roles[0],
                2000,
                personalInfo.roles[1],
                2000,
                personalInfo.roles[2],
                2000,
              ]}
              wrapper="h1"
              speed={50}
              className="text-5xl md:text-7xl font-heading font-bold text-white tracking-tight"
              repeat={Infinity}
            />
          </div>

          <p className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl leading-relaxed">
            Building intelligent systems using AI, Computer Vision, and Voice Technologies to solve real-world problems.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <a href="#projects" className="px-8 py-3 rounded-full bg-accent text-white font-medium hover:bg-accent/80 transition-colors shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.6)] flex items-center justify-center">
              View Projects
            </a>
            <a href="assets/resume.pdf" download="Resume.pdf" className="px-8 py-3 rounded-full bg-white/10 text-white font-medium hover:bg-white/20 transition-colors border border-white/20 backdrop-blur-sm flex items-center justify-center">
              Download CV
            </a>
          </div>

        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-sm uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <motion.div
            animate={{ y: [0, 48, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-accent"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
