import { motion } from 'framer-motion'

const VARIANT_MAP = {
  fade: {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.92, y: 20 },
    show: { opacity: 1, scale: 1, y: 0 },
  },
  blur: {
    hidden: { opacity: 0, filter: 'blur(8px)', y: 20 },
    show: { opacity: 1, filter: 'blur(0px)', y: 0 },
  },
  slideLeft: {
    hidden: { opacity: 0, x: -40 },
    show: { opacity: 1, x: 0 },
  },
  slideRight: {
    hidden: { opacity: 0, x: 40 },
    show: { opacity: 1, x: 0 },
  },
}

function Reveal({
  children,
  delay = 0,
  y = 28,
  className = '',
  as = 'div',
  variant = 'fade',
}) {
  const MotionTag = motion[as] ?? motion.div
  const vars = VARIANT_MAP[variant]
  if (!vars) {
    return (
      <MotionTag
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
        className={className}
      >
        {children}
      </MotionTag>
    )
  }

  return (
    <MotionTag
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      variants={vars}
      className={className}
    >
      {children}
    </MotionTag>
  )
}

export default Reveal
