import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Eye } from 'lucide-react';

const Resume = () => {
  return (
    <section id="resume" className="py-24 relative z-10">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-10 md:p-16 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-secondary/10"></div>

          <div className="relative z-10 flex flex-col items-center">
            <div className="p-5 bg-white/5 rounded-full mb-6 border border-white/10 shadow-[0_0_30px_rgba(124,58,237,0.2)]">
              <FileText className="w-12 h-12 text-white" />
            </div>

            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 text-white">Grab My Resume!</h2>
            <p className="text-white/60 mb-10 max-w-lg mx-auto">
              Take a closer look at my background. Download or view my complete technical resume below.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center w-full max-w-md mx-auto">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 px-8 py-4 font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-full transition-all hover:scale-105"
              >
                <Eye className="w-5 h-5" />
                View Resume
              </a>
              <a
                href="/resume.pdf"
                download="Nitheesh_Resume.pdf"
                className="flex items-center justify-center gap-2 px-8 py-4 font-bold text-white bg-accent hover:bg-accent/90 rounded-full shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-all hover:scale-105"
              >
                <Download className="w-5 h-5" />
                Download PDF
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;
