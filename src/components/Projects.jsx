import { motion } from 'framer-motion'
import { projects } from '../data/portfolio'
import ViewfinderCorners from './ViewfinderCorners'

function Sprockets() {
  return (
    <div className="flex md:flex-col justify-between h-3 md:h-full w-full md:w-3 py-0 md:py-3 px-3 md:px-0">
      {Array.from({ length: 6 }).map((_, i) => (
        <span key={i} className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-[2px] bg-ink border border-brass/30 shrink-0" />
      ))}
    </div>
  )
}

export default function Projects() {
  return (
    <section id="work" className="relative py-28 px-6 border-t border-brass/10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex items-baseline gap-4 mb-14"
        >
          <span className="font-mono text-brass text-sm tracking-widest">f/4</span>
          <h2 className="font-display text-4xl md:text-5xl uppercase text-paper tracking-tight">The Reel</h2>
          <div className="flex-1 h-px bg-brass/15 ml-4" />
        </motion.div>

        <div className="bg-surface2 border border-brass/15 rounded-sm overflow-hidden">
          <div className="hidden md:block bg-ink"><Sprockets /></div>
          {projects.map((p, idx) => (
            <div key={p.id}>
              <motion.a
                href={p.link || undefined}
                target={p.link ? '_blank' : undefined}
                rel={p.link ? 'noreferrer' : undefined}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                whileHover={p.link ? { backgroundColor: 'rgba(201,166,107,0.04)' } : {}}
                className={`group relative flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 px-6 md:px-10 py-8 md:py-10 border-b border-brass/10 last:border-0 ${
                  p.link ? 'cursor-pointer' : ''
                }`}
              >
                <span className="font-display text-5xl md:text-6xl text-brass/25 group-hover:text-brass/70 transition-colors leading-none shrink-0">
                  {p.frame}
                </span>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h3 className="font-display text-2xl md:text-3xl uppercase text-paper tracking-tight group-hover:text-brass transition-colors">
                      {p.title}
                    </h3>
                    {p.link && (
                      <span className="font-mono text-[10px] uppercase tracking-widest text-focusRed border border-focusRed/40 px-2 py-0.5">
                        Live
                      </span>
                    )}
                  </div>
                  <p className="font-body text-muted text-sm md:text-base max-w-xl mb-3">{p.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="font-mono text-[10px] uppercase tracking-wider text-brass/80 bg-brass/5 px-2 py-1">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {p.link && (
                  <motion.span
                    className="font-mono text-xs uppercase tracking-widest text-brass shrink-0"
                    initial={{ x: 0 }}
                    whileHover={{ x: 4 }}
                  >
                    Visit →
                  </motion.span>
                )}
              </motion.a>
            </div>
          ))}
          <div className="hidden md:block bg-ink"><Sprockets /></div>
        </div>
      </div>
    </section>
  )
}
