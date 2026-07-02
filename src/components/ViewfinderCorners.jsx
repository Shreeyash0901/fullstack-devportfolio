import { motion } from 'framer-motion'

const corners = [
  { top: 0, left: 0, rotate: 0 },
  { top: 0, right: 0, rotate: 90 },
  { bottom: 0, right: 0, rotate: 180 },
  { bottom: 0, left: 0, rotate: 270 },
]

export default function ViewfinderCorners({ size = 28, thickness = 2, inset = 0, color = '#C9A66B', delay = 0 }) {
  return (
    <>
      {corners.map((c, i) => (
        <motion.svg
          key={i}
          initial={{ opacity: 0, scale: 1.4 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: delay + i * 0.08, ease: 'easeOut' }}
          width={size}
          height={size}
          viewBox="0 0 28 28"
          style={{
            position: 'absolute',
            top: c.top !== undefined ? inset : undefined,
            left: c.left !== undefined ? inset : undefined,
            right: c.right !== undefined ? inset : undefined,
            bottom: c.bottom !== undefined ? inset : undefined,
            transform: `rotate(${c.rotate}deg)`,
          }}
          className="pointer-events-none"
          aria-hidden="true"
        >
          <path d="M2 14V2H14" fill="none" stroke={color} strokeWidth={thickness} strokeLinecap="square" />
        </motion.svg>
      ))}
    </>
  )
}
