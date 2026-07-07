import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Layout, Server, Brain, PenTool } from 'lucide-react';

const skills = {
  frontend: [
    { name: "React", level: 50 },
    { name: "Tailwind CSS", level: 65 },
    { name: "Framer Motion", level: 70 },
    { name: "Three.js", level: 60 },
  ],
  backend: [
    { name: "Node.js", level: 70 },
    { name: "Python", level: 85 },
    { name: "Express", level: 80 },
  ],
  database: [
    { name: "MongoDB", level: 65 },
    { name: "PostgreSQL", level: 60 },
  ],
  ai: [
    { name: "Machine Learning", level: 90 },
    { name: "NLP", level: 70 },
    { name: "TensorFlow", level: 60 },
  ],
  design: [
    { name: "Figma", level: 60 },
    { name: "UI/UX", level: 90 },
  ]
};

const skillCategories = [
  { title: "Frontend", data: skills.frontend, icon: <Layout className="w-6 h-6" />, color: "text-blue-400", bg: "bg-blue-400/10" },
  { title: "Backend", data: skills.backend, icon: <Server className="w-6 h-6" />, color: "text-green-400", bg: "bg-green-400/10" },
  { title: "Database", data: skills.database, icon: <Database className="w-6 h-6" />, color: "text-yellow-400", bg: "bg-yellow-400/10" },
  { title: "AI/ML", data: skills.ai, icon: <Brain className="w-6 h-6" />, color: "text-purple-400", bg: "bg-purple-400/10" },
  { title: "Design", data: skills.design, icon: <PenTool className="w-6 h-6" />, color: "text-pink-400", bg: "bg-pink-400/10" },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-gradient">My Skills</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 group hover:border-white/20 transition-colors"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 rounded-xl ${category.bg} ${category.color}`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.data.map((skill, i) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-white/80">{skill.name}</span>
                      <span className="text-white/40">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                        className="h-full bg-gradient-to-r from-accent to-secondary rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
