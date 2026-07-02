import { motion } from 'framer-motion'
import { profile, stats, interests } from '../data/portfolio'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6 border-t border-brass/10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="flex items-baseline gap-4 mb-14"
        >
          <span className="font-mono text-brass text-sm tracking-widest">f/1.8</span>
          <h2 className="font-display text-4xl md:text-5xl uppercase text-paper tracking-tight">About</h2>
          <div className="flex-1 h-px bg-brass/15 ml-4" />
        </motion.div>

        <div className="grid md:grid-cols-5 gap-14">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            className="md:col-span-3"
          >
            <p className="font-body text-lg md:text-xl text-paper/90 leading-relaxed">
              {profile.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {interests.map((i, idx) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.4 }}
                  className="font-mono text-xs uppercase tracking-wider text-muted border border-muted/25 px-3 py-1.5"
                >
                  {i}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <div className="md:col-span-2 grid grid-cols-2 gap-px bg-brass/10">
            {stats.map((s, idx) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="bg-ink p-6 flex flex-col justify-between min-h-[130px]"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted">{s.label}</span>
                <div>
                  <p className="font-display text-3xl text-brass leading-none">{s.value}</p>
                  <p className="font-mono text-[10px] text-muted mt-1">{s.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
