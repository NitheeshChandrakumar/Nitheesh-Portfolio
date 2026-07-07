import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, ExternalLink } from 'lucide-react';

const certificates = [
  {
    id: 1,
    title: "Effective Learning for Professional Development",
    issuer: "NPTEL",
    date: "2026",
    link: "https://storage.googleapis.com/2026-mar-halltickets/certificate-generation-apr26/final/regular/noc26-hs03/NOC26HS03S86700067904720890.pdf?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=archive-run%40nptel-exam.iam.gserviceaccount.com%2F20260707%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20260707T060043Z&X-Goog-Expires=900&X-Goog-SignedHeaders=host&X-Goog-Signature=57883a24c9565ab8b618406d4dfbe5084d12a32d3f4b1d588052abd0d3c1865eca975da5cbad80708eb28569ec9347b3340e2388a75ed16e9f27f02e6c19c28273c7d109c9a89054a8910e53ce49487cb37e872a10d3043acf2c9be384ae679bf3c44b877d53aab2df54399b238dc9a84205e2dac0a3a7ad07560293ca852b0c8d9b0a3e0468eb42df83046272631aa227100c8cc1e150b5acbc64fe3908bb1d9c19ec0e10e2f0708ea2d7e321540f235563cf4d43f8a0b3272fa21e2aedecd48216912ce9603e040061a2e9f35e625f07c1cbf2842b5f47476fc9b34ca6c8ee042dd7aadcbe8b4ab26c987c0ed124c1be83f4ece90592338b22aa6c9039c79e"
  },
  {
    id: 2,
    title: "Astronova",
    issuer: "Coimbatore Institute of Technology",
    date: "2026",
    link: "https://drive.google.com/drive/folders/1qwpS8st6Zi2WkBmGqatccgzcBUhzzdpJ"
  },
  {
    id: 3,
    title: "NASCOM ",
    issuer: "Future Skills Prime",
    date: "2026",
    link: "https://fsp-assessment-certificates.s3.ap-southeast-1.amazonaws.com/%27/s3/buckets/fsp-assessment-certificates%27/Nitheesh%2BC_157956843.pdf.pdf"
  },
  {
    id: 4,
    title: "INDIA AI Impact Buildathon",
    issuer: "HCL GUVI",
    date: "2026",
    link: "https://drive.google.com/drive/folders/1qwpS8st6Zi2WkBmGqatccgzcBUhzzdpJ"
  },
  {
    id: 5,
    title: "Claude 101",
    issuer: "Anthropic",
    date: "2026",
    link: "https://drive.google.com/drive/folders/1qwpS8st6Zi2WkBmGqatccgzcBUhzzdpJ"
  },
  {
    id: 6,
    title: "Event at Karpagam",
    issuer: "Karpagam Institute of Technology ",
    date: "2026",
    link: "https://drive.google.com/drive/folders/1qwpS8st6Zi2WkBmGqatccgzcBUhzzdpJ"
  }
];

const Certificates = () => {
  return (
    <section id="certificates" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-gradient">Certificates</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 relative group overflow-hidden hover:border-glow/30 transition-colors"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-glow/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-glow/20 transition-colors duration-500"></div>

              <div className="flex items-start justify-between mb-6">
                <div className="p-3 bg-white/5 rounded-xl text-glow">
                  <Award className="w-8 h-8" />
                </div>
                <div className="flex items-center gap-2 text-white/50 text-sm font-medium">
                  <Calendar className="w-4 h-4" />
                  {cert.date}
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-2 leading-tight">{cert.title}</h3>
              <p className="text-white/60 mb-8">{cert.issuer}</p>

              <a
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-white group-hover:text-glow transition-colors mt-auto"
              >
                View Certificate
                <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
