import { motion } from 'framer-motion'
import { profile } from '../data/portfolio'
import ViewfinderCorners from './ViewfinderCorners'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-6 pt-24 pb-16 overflow-hidden">
      {/* ambient grain */}
      <div className="absolute inset-0 bg-grain pointer-events-none" />
      {/* radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-brass/5 blur-[120px] pointer-events-none" />

      <div className="relative max-w-4xl w-full mx-auto text-center">
        <div className="relative inline-block px-10 py-10 md:px-16 md:py-14">
          <ViewfinderCorners size={32} inset={-4} />

          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-mono text-xs md:text-sm tracking-[0.3em] uppercase text-brass mb-6"
          >
            ● Available for opportunities — {profile.location}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, filter: 'blur(14px)', scale: 1.04 }}
            animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
            transition={{ duration: 1.1, delay: 0.3, ease: 'easeOut' }}
            className="font-display text-[13vw] leading-[0.95] md:text-7xl lg:text-8xl uppercase text-paper tracking-tight"
          >
            Shreeyash
            <br />
            <span className="text-outline">Helchal</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-6 font-body text-base md:text-xl text-muted max-w-xl mx-auto"
          >
            {profile.role} — building responsive, production-shipped web
            experiences with an eye trained by cinematography.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="font-mono text-xs tracking-widest uppercase bg-brass text-ink px-6 py-3.5 hover:bg-brassLight transition-colors"
            >
              View the Reel →
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="font-mono text-xs tracking-widest uppercase border border-muted/40 text-paper px-6 py-3.5 hover:border-brass hover:text-brass transition-colors"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>

        {/* EXIF strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-12 font-mono text-[10px] md:text-xs tracking-widest text-muted/70 uppercase flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
        >
          <span>ROLE: Fullstack Developer</span>
          <span className="text-brass/50">/</span>
          <span>STACK: React · Java · Spring Boot</span>
          <span className="text-brass/50">/</span>
          <span>LOC: {profile.location}</span>
          <span className="text-brass/50">/</span>
          <span>STATUS: Open to Work</span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] tracking-widest text-muted uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-brass to-transparent"
        />
      </motion.div>
    </section>
  )
}
