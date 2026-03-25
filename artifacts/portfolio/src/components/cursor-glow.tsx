import { useEffect, useState } from "react"
import { motion, useSpring } from "framer-motion"
import { useTheme } from "@/hooks/use-theme"

export function CursorGlow() {
  const [isVisible, setIsVisible] = useState(false)
  const { theme } = useTheme()
  
  const cursorX = useSpring(0, { stiffness: 100, damping: 30 })
  const cursorY = useSpring(0, { stiffness: 100, damping: 30 })

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!isVisible) setIsVisible(true)
    }
    
    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    window.addEventListener("mousemove", moveCursor)
    document.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mouseenter", handleMouseEnter)

    return () => {
      window.removeEventListener("mousemove", moveCursor)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseenter", handleMouseEnter)
    }
  }, [cursorX, cursorY, isVisible])

  if (typeof window === 'undefined' || window.matchMedia("(max-width: 768px)").matches) {
    return null; // Don't show custom cursor on mobile
  }

  const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia("(prefers-color-scheme: dark)").matches);

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen mix-blend-screen"
      style={{
        opacity: isVisible ? 0.4 : 0,
        background: `radial-gradient(600px circle at ${cursorX.get()}px ${cursorY.get()}px, ${
          isDark ? 'rgba(99, 102, 241, 0.15)' : 'rgba(99, 102, 241, 0.08)'
        }, transparent 40%)`,
      }}
    />
  )
}
