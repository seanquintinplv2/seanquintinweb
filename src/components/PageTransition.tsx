import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

interface PageTransitionProps {
  children: ReactNode
  page: string
}

export function PageTransition({ children, page }: PageTransitionProps) {
  const prefersReducedMotion = useReducedMotion()
  const reduced = prefersReducedMotion ?? false
  const signalOrigin = page === 'projects' ? '78% 52%' : page === 'contact' ? '85% 82%' : page === 'about' ? '18% 48%' : '50% 50%'

  return (
    <motion.div
      key={page}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 9, filter: 'blur(3px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -5, filter: 'blur(2px)' }}
      transition={{ duration: reduced ? 0.16 : 0.38, ease: [0.2, 0.7, 0.2, 1] }}
      className="page-transition-shell w-full"
      style={{ position: 'relative', transformOrigin: 'center top' }}
    >
      {!reduced && <motion.div className="page-transition-signal" aria-hidden="true" style={{ backgroundPosition: signalOrigin }} initial={{ opacity: 0.55, scale: 0.7 }} animate={{ opacity: 0, scale: 1.45 }} transition={{ duration: 0.52, ease: 'easeOut' }} />}
      {children}
    </motion.div>
  )
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
}

const containerTransition = {
  staggerChildren: 0.08,
  delayChildren: 0.15,
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
}

export function ContainerTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      transition={containerTransition}
      className="w-full"
    >
      {children}
    </motion.div>
  )
}

export function ItemTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div variants={itemVariants} transition={{ type: 'spring', stiffness: 300, damping: 24 }}>
      {children}
    </motion.div>
  )
}
