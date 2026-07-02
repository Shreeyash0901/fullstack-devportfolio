import { profile } from '../data/portfolio'

export default function Footer() {
  const items = Array(8).fill(`${profile.name} — ${profile.role}`)
  return (
    <footer className="relative border-t border-brass/10 py-6 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="font-mono text-xs uppercase tracking-widest text-muted/40 mx-6">
            {t} <span className="text-brass/40">✻</span>
          </span>
        ))}
      </div>
      <div className="max-w-6xl mx-auto px-6 mt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="font-mono text-[10px] text-muted/50 uppercase tracking-widest">
          © {new Date().getFullYear()} {profile.name}. Built with React &amp; Framer Motion.
        </p>
        <p className="font-mono text-[10px] text-muted/50 uppercase tracking-widest">{profile.location}</p>
      </div>
    </footer>
  )
}
