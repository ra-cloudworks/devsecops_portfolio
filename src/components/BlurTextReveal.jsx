import { motion } from 'framer-motion'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.035 },
  },
}

const charVariant = {
  hidden: { opacity: 0, filter: 'blur(12px)', y: 20 },
  show: {
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
}

function splitText(text) {
  const chars = []
  for (let i = 0; i < text.length; i++) {
    if (text[i] === ' ') {
      chars.push({ char: ' ', isSpace: true })
    } else {
      chars.push({ char: text[i], isSpace: false })
    }
  }
  return chars
}

function BlurTextReveal({ text, className = '', as = 'span', delay = 0 }) {
  const MotionTag = motion[as] ?? motion.span

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={container}
      transition={{ delay }}
    >
      {splitText(text).map((item, i) =>
        item.isSpace ? (
          <span key={i} className="inline-block">&nbsp;</span>
        ) : (
          <motion.span
            key={i}
            variants={charVariant}
            className="inline-block will-change-[filter,opacity,transform]"
          >
            {item.char}
          </motion.span>
        ),
      )}
    </MotionTag>
  )
}

export default BlurTextReveal
