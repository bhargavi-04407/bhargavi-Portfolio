import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const projects = [
  {
    title: "Smart Study Planner",
    description: "An AI-powered study planning tool that generates personalized study schedules based on exam dates, subject difficulty, and learning patterns. Helps students optimize their preparation time.",
    tags: ["Python", "AI/ML", "NLP"],
    codeUrl: "https://github.com/bhargavi-04407/studio-study",
    demoUrl: "#",
  },
  {
    title: "AI-Powered Medical Assistant",
    description: "A healthcare chatbot leveraging Natural Language Processing and Machine Learning to help patients describe symptoms, get preliminary assessments, and connect with appropriate medical resources.",
    tags: ["TensorFlow", "NLP", "Keras", "Firebase"],
    codeUrl: "https://github.com/bhargavi-04407/Medilexica-Gen-AI",
    demoUrl: "https://health-ai-assistant.vercel.app",
  },
  {
    title: "Care Plus",
    description: "A comprehensive health and wellness tracking application that uses machine learning algorithms to provide personalized health recommendations and monitor patient progress over time.",
    tags: ["Python", "Scikit-learn", "Firebase", "Full-stack"],
    codeUrl: "",
    demoUrl: "",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Featured Projects
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Some of my recent work in AI and software development
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col overflow-hidden group">
                <CardHeader>
                  <CardTitle className="group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription className="text-base text-foreground/80 mb-6 line-clamp-4">
                    {project.description}
                  </CardDescription>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="bg-secondary/50">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                {(project.codeUrl || project.demoUrl) && (
                  <CardFooter className="pt-6 border-t border-border/50 gap-4">
                    {project.codeUrl && (
                      <Button variant="outline" size="sm" className="flex-1" asChild>
                        <a href={project.codeUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 h-4 w-4" />
                          View Code
                        </a>
                      </Button>
                    )}
                    {project.demoUrl && (
                      <Button size="sm" className="flex-1" asChild>
                        <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                  </CardFooter>
                )}
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
