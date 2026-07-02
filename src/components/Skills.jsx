import { motion } from 'framer-motion'
import { skills } from '../data/portfolio'

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6 border-t border-brass/10 bg-surface/40">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex items-baseline gap-4 mb-14"
        >
          <span className="font-mono text-brass text-sm tracking-widest">f/2.8</span>
          <h2 className="font-display text-4xl md:text-5xl uppercase text-paper tracking-tight">Equipment</h2>
          <div className="flex-1 h-px bg-brass/15 ml-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">
          {skills.map((group, gi) => (
            <motion.div
              key={group.group}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: gi * 0.06 }}
              className="border-b border-brass/10 pb-6"
            >
              <h3 className="font-mono text-xs uppercase tracking-widest text-brass mb-4">{group.group}</h3>
              <div className="flex flex-wrap gap-2.5">
                {group.tags.map((tag, ti) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: gi * 0.06 + ti * 0.04 }}
                    whileHover={{ y: -2, borderColor: '#C9A66B', color: '#EDEAE0' }}
                    className="font-body text-sm text-paper/80 border border-muted/25 px-3.5 py-2 cursor-default transition-colors"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
