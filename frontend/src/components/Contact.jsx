import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Mail, Send, Code2, Briefcase, MessageCircle, CheckCircle2 } from 'lucide-react';

const emailJsConfig = {
    serviceId: "YOUR_SERVICE_ID",
    templateId: "YOUR_TEMPLATE_ID",
    publicKey: "YOUR_PUBLIC_KEY"
};

const socialLinks = {
    github: "https://github.com/NitheeshChandrakumar/",
    linkedin: "https://www.linkedin.com/in/nitheesh-c-18791a37b?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    twitter: "https://twitter.com/",
    email: "mailto:nitheesh@example.com"
};

const Contact = () => {
  const formRef = useRef();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Placeholder behavior if keys aren't set
    if (emailJsConfig.serviceId === "YOUR_SERVICE_ID") {
      setTimeout(() => {
        setLoading(false);
        setSuccess(true);
        formRef.current.reset();
        setTimeout(() => setSuccess(false), 3000);
      }, 1500);
      return;
    }

    emailjs.sendForm(
      emailJsConfig.serviceId,
      emailJsConfig.templateId,
      formRef.current,
      emailJsConfig.publicKey
    )
      .then(() => {
        setLoading(false);
        setSuccess(true);
        formRef.current.reset();
        setTimeout(() => setSuccess(false), 3000);
      }, (error) => {
        setLoading(false);
        console.log(error.text);
        alert("Something went wrong. Please try again.");
      });
  };

  return (
    <section id="contact" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-gradient">Get In Touch</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-heading font-bold text-white mb-6">Let's work together!</h3>
            <p className="text-white/60 mb-10 text-lg leading-relaxed">
              I'm always open to discussing product design work or partnership opportunities. Feel free to reach out using the form or connect with me on social media.
            </p>

            <div className="space-y-6 mb-10">
              <a href={socialLinks.email} className="flex items-center gap-4 text-white/80 hover:text-white transition-colors">
                <div className="p-3 bg-white/5 rounded-full border border-white/10">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <span>{socialLinks.email.replace('mailto:', '')}</span>
              </a>
            </div>

            <div className="flex gap-4">
              <a href={socialLinks.github} target="_blank" rel="noreferrer" className="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors text-white hover:text-secondary group">
                <Code2 className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
              </a>
              <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors text-white hover:text-accent group">
                <Briefcase className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
              </a>
              <a href={socialLinks.twitter} target="_blank" rel="noreferrer" className="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors text-white hover:text-glow group">
                <MessageCircle className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-8 md:p-10"
          >
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-white/70 mb-2">Name</label>
                <input
                  type="text"
                  name="user_name"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                  placeholder="Nitheesh C"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/70 mb-2">Email</label>
                <input
                  type="email"
                  name="user_email"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
                  placeholder="nitheesh@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/70 mb-2">Message</label>
                <textarea
                  name="message"
                  required
                  rows="4"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none"
                  placeholder="I would like to hear from you. Feel free to reach out..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-accent hover:bg-accent/90 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-70"
              >
                {loading ? 'Sending...' : success ? (
                  <>Sent Successfully <CheckCircle2 className="w-5 h-5" /></>
                ) : (
                  <>Send Message <Send className="w-5 h-5" /></>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
