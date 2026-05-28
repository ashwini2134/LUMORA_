"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Logo } from "@/components/Logo"

export function IntroScreen() {
  const [show, setShow] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Initialization & Check Local Storage
  useEffect(() => {
    setMounted(true)
    const hasSeenIntro = localStorage.getItem("lumora-intro-seen")
    const forceIntro = sessionStorage.getItem("lumora-force-intro")
    
    if (!hasSeenIntro || forceIntro) {
      setShow(true)
      if (forceIntro) {
        sessionStorage.removeItem("lumora-force-intro")
      }
    }
  }, [])

  // Listen for replay event from Footer
  useEffect(() => {
    const handleReplay = () => setShow(true)
    window.addEventListener("replay-intro", handleReplay)
    return () => window.removeEventListener("replay-intro", handleReplay)
  }, [])

  const completeIntro = useCallback(() => {
    localStorage.setItem("lumora-intro-seen", "true")
    setShow(false)
  }, [])

  // Keyboard events to skip
  useEffect(() => {
    if (!show) return
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        e.preventDefault()
        completeIntro()
      }
    }
    
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [show, completeIntro])

  if (!mounted) return null

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(20px)" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background overflow-hidden"
        >
          {/* Subtle moving noise/mesh background */}
          <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-screen pointer-events-none" />
          <motion.div 
            animate={{ 
              backgroundPosition: ["0% 0%", "100% 100%"],
              opacity: [0.3, 0.4, 0.3]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/[0.02] to-transparent pointer-events-none blur-3xl scale-150"
          />

          {/* Ultra-thin cyan edge light (ambient) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.5, 0.2] }}
            transition={{ duration: 3, delay: 0.5, ease: "easeInOut" }}
            className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent blur-[1px]"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0.4] }}
            transition={{ duration: 3, delay: 0.5, ease: "easeInOut" }}
            className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent"
          />

          <div className="relative z-10 flex flex-col items-center justify-center mt-[-8vh]">
            {/* Logo Mark & Name */}
            <motion.div
              initial={{ opacity: 0, filter: "blur(12px)", scale: 0.95 }}
              animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col md:flex-row items-center gap-8 md:gap-12 mb-12"
            >
              <div className="shadow-[0_0_80px_-10px_rgba(61,217,255,0.4)] rounded-full">
                <Logo size="3xl" />
              </div>
              <h1 className="text-7xl md:text-9xl lg:text-[12rem] font-fancy tracking-normal text-foreground leading-none">
                LUMORA
              </h1>
            </motion.div>

            {/* Emotional Quote */}
            <motion.div
              initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 1, ease: "easeOut" }}
              className="h-10" // Fixed height so the layout doesn't jump
            >
              <p className="text-lg md:text-2xl font-light text-muted-foreground tracking-wide text-center px-6">
                &ldquo;Talent exists everywhere. Guidance doesn't.&rdquo;
              </p>
            </motion.div>

            {/* Enter Button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2.2, ease: "easeOut" }}
              className="mt-16"
            >
              <button
                onClick={completeIntro}
                className="group flex items-center gap-3 px-8 py-4 rounded-full bg-primary/5 border border-border hover:bg-primary/10 transition-all duration-300 text-foreground font-medium text-sm md:text-base backdrop-blur-md"
              >
                <span>Enter Lumora</span>
                <span className="opacity-40 group-hover:opacity-100 group-hover:translate-x-1 transition-all">→</span>
              </button>
            </motion.div>
          </div>

          {/* Hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ duration: 1, delay: 3 }}
            className="absolute bottom-8 left-0 right-0 text-center pointer-events-none"
          >
            <p className="text-xs text-muted-foreground font-mono uppercase tracking-[0.2em]">
              Press Space or Esc to skip
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
