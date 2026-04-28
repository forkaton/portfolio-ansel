"use client";

import { motion, Variants } from "framer-motion";
import { portfolioData } from "../lib/data";
import { ArrowUpRight, Mail, ExternalLink, Code2, Database, Wrench, Users, Terminal } from "lucide-react";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" width="1em" height="1em" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

// Animation Variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.5, ease: "easeOut" } 
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-300 font-sans selection:bg-zinc-700/50 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-500/20 to-transparent blur-3xl rounded-full mix-blend-screen" />
      </div>

      <div className="max-w-3xl mx-auto px-6 py-20 md:py-32 space-y-32 relative z-10">
        
        {/* HEADER & ABOUT */}
        <motion.section 
          initial="hidden" 
          animate="visible" 
          variants={staggerContainer} 
          className="space-y-8"
        >
          <motion.div variants={fadeInUp} className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-zinc-100 via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
              {portfolioData.personal.name}
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 font-medium flex items-center gap-2">
              <Terminal className="w-5 h-5" />
              {portfolioData.personal.role}
            </p>
            <p className="text-zinc-500 text-sm md:text-base">@ {portfolioData.personal.university}</p>
          </motion.div>

          <motion.p variants={fadeInUp} className="text-zinc-400 leading-relaxed max-w-2xl text-lg">
            {portfolioData.personal.about}
          </motion.p>
          
          {/* NAVIGATION LINKS */}
          <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 pt-4 text-sm font-medium">
            <a href={portfolioData.personal.github} target="_blank" rel="noreferrer" className="group flex items-center gap-2 px-4 py-2 bg-zinc-900/50 hover:bg-zinc-800/80 border border-zinc-800 hover:border-zinc-700 rounded-full transition-all text-zinc-300 hover:text-zinc-100">
              <GithubIcon className="w-4 h-4" /> GitHub <ArrowUpRight className="w-3 h-3 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a href={portfolioData.personal.instagram} target="_blank" rel="noreferrer" className="group flex items-center gap-2 px-4 py-2 bg-zinc-900/50 hover:bg-zinc-800/80 border border-zinc-800 hover:border-zinc-700 rounded-full transition-all text-zinc-300 hover:text-zinc-100">
              <InstagramIcon className="w-4 h-4" /> Instagram <ArrowUpRight className="w-3 h-3 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            <a href={`mailto:${portfolioData.personal.email}`} className="group flex items-center gap-2 px-4 py-2 bg-zinc-900/50 hover:bg-zinc-800/80 border border-zinc-800 hover:border-zinc-700 rounded-full transition-all text-zinc-300 hover:text-zinc-100">
              <Mail className="w-4 h-4" /> Email <ArrowUpRight className="w-3 h-3 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </motion.div>
        </motion.section>

        {/* PROJECTS */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={staggerContainer} 
          className="space-y-10"
        >
          <motion.div variants={fadeInUp} className="flex items-center gap-4">
            <div className="h-px bg-zinc-800 flex-1" />
            <h2 className="text-xl font-semibold text-zinc-100 tracking-tight">Selected Projects</h2>
            <div className="h-px bg-zinc-800 flex-1" />
          </motion.div>
          
          <div className="space-y-6">
            {portfolioData.projects.map((project, index) => (
              <motion.div 
                key={index} 
                variants={fadeInUp}
                className="group relative p-6 -mx-6 rounded-2xl hover:bg-zinc-900/40 transition-colors border border-transparent hover:border-zinc-800/50 space-y-4"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-baseline gap-2">
                  <h3 className="text-xl font-semibold text-zinc-200 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-sm font-mono text-zinc-500 bg-zinc-900/50 px-3 py-1 rounded-full border border-zinc-800/50">{project.period}</span>
                </div>
                
                <div className="flex flex-wrap items-center gap-3 text-sm font-medium">
                  <span className="text-zinc-300">{project.role}</span>
                  <span className="text-zinc-700">•</span>
                  <span className="text-zinc-500">{project.teamContext}</span>
                </div>

                <p className="text-zinc-400 leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.techStack.map((tech, i) => (
                     <span key={i} className="px-3 py-1 bg-zinc-900/80 border border-zinc-800 rounded-full text-xs font-mono text-zinc-400 group-hover:border-zinc-700/50 transition-colors">
                       {tech}
                     </span>
                  ))}
                </div>

                {/* PROJECT LINKS */}
                <div className="flex gap-4 pt-4 mt-2 border-t border-zinc-800/50">
                  {project.liveDemo && (
                    <a href={project.liveDemo} target="_blank" rel="noreferrer" className="group/link text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1.5">
                      <ExternalLink className="w-4 h-4" /> Live Demo 
                      <ArrowUpRight className="w-3 h-3 opacity-50 group-hover/link:opacity-100 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" className="group/link text-sm font-medium text-zinc-300 hover:text-zinc-100 transition-colors flex items-center gap-1.5">
                      <GithubIcon className="w-4 h-4" /> Repository
                      <ArrowUpRight className="w-3 h-3 opacity-50 group-hover/link:opacity-100 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* EXPERIENCE & EDUCATION */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={staggerContainer} 
          className="space-y-10"
        >
          <motion.div variants={fadeInUp} className="flex items-center gap-4">
            <div className="h-px bg-zinc-800 flex-1" />
            <h2 className="text-xl font-semibold text-zinc-100 tracking-tight">Experience & Education</h2>
            <div className="h-px bg-zinc-800 flex-1" />
          </motion.div>

          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-800 before:to-transparent">
            {portfolioData.experience.map((exp, index) => (
              <motion.div key={index} variants={fadeInUp} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                {/* Timeline dot */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-zinc-950 bg-zinc-800 text-zinc-400 group-hover:bg-zinc-600 group-hover:text-zinc-200 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-colors z-10">
                  <div className="w-2 h-2 bg-current rounded-full" />
                </div>
                
                {/* Content Card */}
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-zinc-900/20 border border-zinc-800/50 hover:bg-zinc-900/40 hover:border-zinc-700/50 transition-colors">
                  <div className="flex flex-col gap-1 mb-3">
                    <span className="text-xs font-mono text-zinc-500">{exp.period}</span>
                    <h3 className="text-base font-semibold text-zinc-200">{exp.title}</h3>
                    <p className="text-sm text-zinc-500">{exp.institution}</p>
                  </div>
                  <p className="text-zinc-400 text-sm leading-relaxed">{exp.description}</p>
                </div>
              </motion.div>
            ))}

            {/* Education Node */}
            <motion.div variants={fadeInUp} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-zinc-950 bg-blue-900/30 text-blue-400 border shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-colors z-10">
                <div className="w-2 h-2 bg-current rounded-full" />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-blue-950/10 border border-blue-900/20 hover:bg-blue-950/20 hover:border-blue-900/40 transition-colors">
                <div className="flex flex-col gap-1 mb-3">
                  <span className="text-xs font-mono text-zinc-500">{portfolioData.education.period}</span>
                  <h3 className="text-base font-semibold text-zinc-200">{portfolioData.education.major}</h3>
                  <p className="text-sm text-zinc-500">{portfolioData.education.institution}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* SKILLS */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }} 
          variants={staggerContainer} 
          className="space-y-10"
        >
          <motion.div variants={fadeInUp} className="flex items-center gap-4">
            <div className="h-px bg-zinc-800 flex-1" />
            <h2 className="text-xl font-semibold text-zinc-100 tracking-tight">Skills & Expertise</h2>
            <div className="h-px bg-zinc-800 flex-1" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { icon: <Code2 className="w-5 h-5" />, title: "Programming", desc: portfolioData.skills.programming },
              { icon: <Database className="w-5 h-5" />, title: "Data & Databases", desc: portfolioData.skills.databases },
              { icon: <Wrench className="w-5 h-5" />, title: "Design & Tools", desc: portfolioData.skills.tools },
              { icon: <Users className="w-5 h-5" />, title: "Soft Skills", desc: portfolioData.skills.softSkills }
            ].map((skill, index) => (
              <motion.div 
                key={index}
                variants={fadeInUp}
                className="group flex items-start gap-4 p-5 rounded-2xl bg-zinc-900/20 border border-zinc-800/50 hover:bg-zinc-900/40 transition-colors"
              >
                <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 group-hover:text-zinc-200 group-hover:border-zinc-700 transition-colors">
                  {skill.icon}
                </div>
                <div className="space-y-1">
                  <h3 className="text-zinc-200 font-medium">{skill.title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{skill.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* FOOTER */}
        <motion.footer 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true }} 
          variants={fadeInUp}
          className="pt-10 pb-8 text-center border-t border-zinc-800/50"
        >
          <p className="text-zinc-500 text-sm">
            © {new Date().getFullYear()} Anselmus Herpin Hasugian. Crafted with Next.js & Tailwind.
          </p>
        </motion.footer>

      </div>
    </main>
  );
}
