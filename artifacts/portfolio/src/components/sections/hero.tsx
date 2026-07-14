import { motion } from "framer-motion"
import { ArrowRight, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { personalInfo } from "@/data/portfolio"

export function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center pt-20 overflow-hidden">
      {/* Background image requested in requirements.yaml */}
      <div className="absolute inset-0 z-0 opacity-20 dark:opacity-40 mix-blend-screen pointer-events-none">
        <img 
          src={`${import.meta.env.BASE_URL}images/hero-mesh.png`} 
          alt="" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background z-0 pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              {personalInfo.availability}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground mb-6"
            >
              {personalInfo.name} <br className="md:hidden" />
              <span className="text-gradient">{personalInfo.lastName}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-4 max-w-2xl mx-auto lg:mx-0 text-xl md:text-2xl font-medium text-foreground"
            >
              {personalInfo.title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-4 max-w-2xl mx-auto lg:mx-0 text-lg text-muted-foreground"
            >
              {personalInfo.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <Button size="lg" className="w-full sm:w-auto group" asChild>
                <a href="#projects">
                  View Projects
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
                <a href="#contact">
                  <Mail className="mr-2 h-4 w-4" />
                  Contact Me
                </a>
              </Button>
            </motion.div>
          </div>

          {/* Avatar Column */}
          <div className="relative order-1 lg:order-2 flex justify-center items-center">
            {/* Glowing gradient background / ring */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-blue-500/30 blur-3xl rounded-full w-[300px] h-[300px] lg:w-[450px] lg:h-[450px] mx-auto opacity-60 mix-blend-screen animate-pulse" />
            
            {/* Floating Orbs */}
            <motion.div 
              animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[10%] left-[10%] lg:top-[5%] lg:left-[15%] w-8 h-8 rounded-full bg-blue-500/40 blur-md"
            />
            <motion.div 
              animate={{ y: [0, 20, 0], x: [0, -15, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-[20%] right-[10%] lg:bottom-[15%] lg:right-[15%] w-12 h-12 rounded-full bg-primary/40 blur-md"
            />
            <motion.div 
              animate={{ y: [0, -25, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute top-[40%] right-[5%] lg:top-[30%] lg:right-[5%] w-6 h-6 rounded-full bg-accent/60 blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                y: [0, -20, 0],
                rotateY: [0, 5, 0, -5, 0]
              }}
              transition={{ 
                opacity: { duration: 0.8 },
                scale: { duration: 0.8, type: "spring", bounce: 0.4 },
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                rotateY: { duration: 6, repeat: Infinity, ease: "easeInOut" }
              }}
              className="relative z-10 w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] lg:w-[380px] lg:h-[380px] rounded-3xl lg:rounded-[3rem] overflow-hidden border-4 border-white/10 shadow-2xl bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm"
            >
              <div className="absolute inset-0 rounded-inherit border border-white/20 z-20 pointer-events-none" />
              <img
                src={`${import.meta.env.BASE_URL}${personalInfo.photoUrl}`}
                alt="Profile Image"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}
