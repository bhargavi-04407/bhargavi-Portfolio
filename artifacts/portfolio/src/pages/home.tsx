import { useState, useEffect } from "react"
import { CursorGlow } from "@/components/cursor-glow"
import { LoadingScreen } from "@/components/loading-screen"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Skills } from "@/components/sections/skills"
import { Projects } from "@/components/sections/projects"
import { Achievements } from "@/components/sections/achievements"
import { Certifications } from "@/components/sections/certifications"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/footer"
import { projectsData, certificationsData, personalInfo, skillsData } from "@/data/portfolio"
import { Edit2, Eye, ShieldAlert } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [personal, setPersonal] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolio-personal")
      if (saved) {
        const parsed = JSON.parse(saved)
        // Restore stats from personalInfo because icons cannot be JSON stringified
        return { ...parsed, stats: personalInfo.stats }
      }
      return personalInfo
    } catch {
      return personalInfo
    }
  })
  
  const [skills, setSkills] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolio-skills")
      return saved ? JSON.parse(saved) : skillsData
    } catch {
      return skillsData
    }
  })

  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolio-projects")
      return saved ? JSON.parse(saved) : projectsData
    } catch {
      return projectsData
    }
  })
  const [certifications, setCertifications] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolio-certifications")
      return saved ? JSON.parse(saved) : certificationsData
    } catch {
      return certificationsData
    }
  })

  useEffect(() => {
    // Simulate initial loading sequence for polish
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    localStorage.setItem("portfolio-personal", JSON.stringify(personal))
  }, [personal])

  useEffect(() => {
    localStorage.setItem("portfolio-skills", JSON.stringify(skills))
  }, [skills])

  useEffect(() => {
    localStorage.setItem("portfolio-projects", JSON.stringify(projects))
  }, [projects])

  useEffect(() => {
    localStorage.setItem("portfolio-certifications", JSON.stringify(certifications))
  }, [certifications])

  return (
    <>
      <LoadingScreen isLoading={isLoading} />
      
      {!isLoading && (
        <main className="relative flex min-h-screen flex-col">
          <CursorGlow />
          <Navbar />
          <div className="flex-1">
            <Hero />
            <About isEditing={isEditing} personal={personal} setPersonal={setPersonal} />
            <Skills isEditing={isEditing} skills={skills} setSkills={setSkills} />
            <Projects isEditing={isEditing} projects={projects} setProjects={setProjects} />
            <Achievements />
            <Certifications isEditing={isEditing} certifications={certifications} setCertifications={setCertifications} />
            <Contact />
          </div>
          <Footer />

          {/* Floating Admin Toggle */}
          <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-2">
            {isEditing && (
              <div className="bg-amber-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-lg flex items-center gap-1.5 animate-bounce select-none border border-amber-400">
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>Editing Mode</span>
              </div>
            )}
            <Button
              onClick={() => setIsEditing(!isEditing)}
              className={`rounded-full h-14 w-14 shadow-xl border border-white/10 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 ${
                isEditing 
                  ? "bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/20" 
                  : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20"
              }`}
              title={isEditing ? "View Live Mode" : "Edit Portfolio"}
            >
              {isEditing ? <Eye className="h-6 w-6" /> : <Edit2 className="h-5 w-5" />}
            </Button>
          </div>
        </main>
      )}
    </>
  )
}

