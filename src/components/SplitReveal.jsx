import { motion } from 'framer-motion'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.05 },
  },
}

const wordVariant = {
  hidden: { y: '110%' },
  show: {
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
}

function SplitReveal({ text, className = '', as = 'span' }) {
  const words = text.split(' ')
  const MotionTag = motion[as] ?? motion.span

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      variants={container}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-1 pr-[0.28em] align-bottom">
          <motion.span className="inline-block" variants={wordVariant}>
            {w}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}

export default SplitReveal
