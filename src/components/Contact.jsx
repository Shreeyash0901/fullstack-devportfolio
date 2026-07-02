import { motion } from 'framer-motion'
import { profile } from '../data/portfolio'
import ViewfinderCorners from './ViewfinderCorners'

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 px-6 border-t border-brass/10 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-focusRed/5 blur-[130px] pointer-events-none" />

      <div className="relative max-w-3xl mx-auto text-center">
        <div className="relative inline-block px-10 py-12 md:px-16">
          <ViewfinderCorners size={28} inset={-4} color="#C1442D" />

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs tracking-[0.3em] uppercase text-brass mb-4"
          >
            f/8 — Let's Talk
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl md:text-6xl uppercase text-paper tracking-tight leading-[1.05]"
          >
            Ready to build
            <br />
            something <span className="text-outline">sharp?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 font-body text-muted max-w-md mx-auto"
          >
            Open to fullstack roles and freelance web projects. Based in Pune — happy to work remote too.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href={`mailto:${profile.email}`}
              className="font-mono text-xs tracking-widest uppercase bg-brass text-ink px-7 py-4 hover:bg-brassLight transition-colors"
            >
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, '')}`}
              className="font-mono text-xs tracking-widest uppercase border border-muted/40 text-paper px-7 py-4 hover:border-brass hover:text-brass transition-colors"
            >
              {profile.phone}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-8 flex items-center justify-center gap-6 font-mono text-xs uppercase tracking-widest text-muted"
          >
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-brass transition-colors">
              LinkedIn
            </a>
            <span className="text-brass/40">/</span>
            <a href={profile.portfolio} target="_blank" rel="noreferrer" className="hover:text-brass transition-colors">
              Portfolio
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
