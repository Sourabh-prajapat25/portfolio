import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface LoaderProps {
  onDone: () => void
}

export default function Loader({ onDone }: LoaderProps) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const duration = 2000
    const start = performance.now()

    function tick(now: number) {
      const elapsed = now - start
      const pct = Math.min(100, Math.floor((elapsed / duration) * 100))
      setProgress(pct)
      if (elapsed < duration) {
        requestAnimationFrame(tick)
      } else {
        setTimeout(() => {
          setVisible(false)
          setTimeout(onDone, 600)
        }, 150)
      }
    }
    requestAnimationFrame(tick)
  }, [onDone])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[300] bg-bg flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold font-heading gradient-text mb-8"
          >
            SP
          </motion.div>
          <div className="w-56 md:w-72 h-1 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              className="loader-bar h-full rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-4 font-code text-sm text-muted">{progress}%</div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
