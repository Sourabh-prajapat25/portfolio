import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [isTouch, setIsTouch] = useState(true)
  const [isPointer, setIsPointer] = useState(false)
  const [isHidden, setIsHidden] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springConfig = { damping: 25, stiffness: 300, mass: 0.4 }
  const ringX = useSpring(cursorX, springConfig)
  const ringY = useSpring(cursorY, springConfig)

  useEffect(() => {
    const mq = window.matchMedia('(hover: none), (pointer: coarse)')
    setIsTouch(mq.matches)

    function handleMove(e: MouseEvent) {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      setIsHidden(false)
    }

    function handleLeave() {
      setIsHidden(true)
    }

    function handleOver(e: MouseEvent) {
      const target = e.target as HTMLElement
      setIsPointer(!!target.closest('a, button, [role="button"], input, textarea'))
    }

    window.addEventListener('mousemove', handleMove)
    window.addEventListener('mouseover', handleOver)
    document.addEventListener('mouseleave', handleLeave)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseover', handleOver)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [cursorX, cursorY])

  if (isTouch) return null

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[200] rounded-full border border-primary/60"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          width: isPointer ? 48 : 32,
          height: isPointer ? 48 : 32,
          opacity: isHidden ? 0 : 1,
          transition: 'width 0.2s, height 0.2s',
        }}
      />
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[200] rounded-full bg-primary"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          width: 6,
          height: 6,
          opacity: isHidden ? 0 : 1,
        }}
      />
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[199] rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          width: 80,
          height: 80,
          background: 'radial-gradient(circle, rgba(124,92,252,0.15), transparent 70%)',
          opacity: isHidden ? 0 : 1,
        }}
      />
    </>
  )
}
