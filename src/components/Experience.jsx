import { motion } from 'framer-motion'
import { experience, education, certifications, languages } from '../data/portfolio'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 px-6 border-t border-brass/10 bg-surface/40">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="flex items-baseline gap-4 mb-14"
        >
          <span className="font-mono text-brass text-sm tracking-widest">f/5.6</span>
          <h2 className="font-display text-4xl md:text-5xl uppercase text-paper tracking-tight">Timeline</h2>
          <div className="flex-1 h-px bg-brass/15 ml-4" />
        </motion.div>

        <div className="grid md:grid-cols-5 gap-14">
          {/* Experience timeline */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-widest text-brass mb-8">Experience</h3>
            <div className="relative border-l border-brass/20 pl-8">
              {experience.map((e, idx) => (
                <motion.div
                  key={e.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative mb-10 last:mb-0"
                >
                  <span className="absolute -left-[calc(2rem+5px)] top-1.5 w-2.5 h-2.5 rounded-full bg-brass" />
                  <span className="font-mono text-xs text-muted uppercase tracking-widest">{e.year}</span>
                  <h4 className="font-display text-xl md:text-2xl text-paper uppercase mt-1">{e.title}</h4>
                  <p className="font-mono text-[11px] text-brass/70 mt-1 mb-3">{e.stack}</p>
                  <ul className="space-y-2">
                    {e.points.map((pt, i) => (
                      <li key={i} className="font-body text-sm text-muted flex gap-2">
                        <span className="text-brass/50 shrink-0">—</span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            <h3 className="font-mono text-xs uppercase tracking-widest text-brass mb-6 mt-12">Education</h3>
            <div className="space-y-6">
              {education.map((ed, idx) => (
                <motion.div
                  key={ed.school}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 border-b border-brass/10 pb-4"
                >
                  <div>
                    <p className="font-display text-lg text-paper uppercase">{ed.school}</p>
                    <p className="font-body text-sm text-muted">{ed.detail} · {ed.place}</p>
                  </div>
                  <span className="font-mono text-xs text-brass shrink-0">{ed.year}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications + Languages */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-widest text-brass mb-6">Certifications</h3>
            <ul className="space-y-4 mb-12">
              {certifications.map((c, idx) => (
                <motion.li
                  key={c}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="font-body text-sm text-paper/85 border-l-2 border-brass/30 pl-4"
                >
                  {c}
                </motion.li>
              ))}
            </ul>

            <h3 className="font-mono text-xs uppercase tracking-widest text-brass mb-6">Languages</h3>
            <div className="space-y-3">
              {languages.map((l, idx) => (
                <motion.div
                  key={l.name}
                  initial={{ opacity: 0, scaleX: 0 }}
                  whileInView={{ opacity: 1, scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  style={{ transformOrigin: 'left' }}
                  className="flex items-center justify-between font-mono text-xs uppercase tracking-wider text-muted border-b border-brass/10 pb-2"
                >
                  <span>{l.name}</span>
                  <span className="text-brass">{l.level}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
