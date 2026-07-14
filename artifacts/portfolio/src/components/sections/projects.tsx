import { useState } from "react"
import { motion } from "framer-motion"
import { ExternalLink, Github, Plus, Pencil, Trash2 } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"

interface Project {
  title: string
  description: string
  tags: string[]
  codeUrl?: string
  demoUrl?: string
}

interface ProjectsProps {
  isEditing: boolean
  projects: Project[]
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>
}

export function Projects({ isEditing, projects, setProjects }: ProjectsProps) {
  const { toast } = useToast()
  const [isOpen, setIsOpen] = useState(false)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  
  // Form fields
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [tagsInput, setTagsInput] = useState("")
  const [codeUrl, setCodeUrl] = useState("")
  const [demoUrl, setDemoUrl] = useState("")

  const openAddDialog = () => {
    setEditingIndex(null)
    setTitle("")
    setDescription("")
    setTagsInput("")
    setCodeUrl("")
    setDemoUrl("")
    setIsOpen(true)
  }

  const openEditDialog = (index: number) => {
    const project = projects[index]
    setEditingIndex(index)
    setTitle(project.title)
    setDescription(project.description)
    setTagsInput(project.tags.join(", "))
    setCodeUrl(project.codeUrl || "")
    setDemoUrl(project.demoUrl || "")
    setIsOpen(true)
  }

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !description.trim()) {
      toast({
        title: "Validation Error",
        description: "Title and Description are required.",
        variant: "destructive",
      })
      return
    }

    const tags = tagsInput
      .split(",")
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0)

    const projectData = {
      title: title.trim(),
      description: description.trim(),
      tags,
      codeUrl: codeUrl.trim() || undefined,
      demoUrl: demoUrl.trim() || undefined,
    }

    if (editingIndex !== null) {
      const updated = [...projects]
      updated[editingIndex] = projectData
      setProjects(updated)
      toast({
        title: "Project updated",
        description: `Successfully updated "${projectData.title}"`,
      })
    } else {
      setProjects([...projects, projectData])
      toast({
        title: "Project added",
        description: `Successfully added "${projectData.title}"`,
      })
    }

    setIsOpen(false)
  }

  const handleDeleteProject = (index: number) => {
    const deletedProject = projects[index]
    const updated = projects.filter((_, i) => i !== index)
    setProjects(updated)
    toast({
      title: "Project deleted",
      description: `Successfully deleted "${deletedProject.title}"`,
      variant: "destructive",
    })
  }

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
              <Card className="h-full flex flex-col overflow-hidden group relative">
                {isEditing && (
                  <div className="absolute top-3 right-3 z-10 flex gap-2">
                    <Button
                      size="icon"
                      variant="secondary"
                      className="h-8 w-8 rounded-full shadow-md bg-background/80 backdrop-blur hover:bg-amber-100 hover:text-amber-700"
                      onClick={(e) => {
                        e.stopPropagation()
                        openEditDialog(index)
                      }}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="destructive"
                      className="h-8 w-8 rounded-full shadow-md"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeleteProject(index)
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                )}
                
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
                          View Deployed Project
                        </a>
                      </Button>
                    )}
                  </CardFooter>
                )}
              </Card>
            </motion.div>
          ))}

          {isEditing && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card 
                onClick={openAddDialog}
                className="h-full flex flex-col items-center justify-center border-2 border-dashed border-muted-foreground/30 hover:border-primary/50 cursor-pointer transition-all duration-300 min-h-[300px] group bg-muted/20 hover:bg-muted/30"
              >
                <div className="flex flex-col items-center gap-3 text-muted-foreground group-hover:text-primary transition-colors">
                  <div className="p-4 rounded-full bg-muted group-hover:bg-primary/10 transition-colors">
                    <Plus className="w-8 h-8" />
                  </div>
                  <span className="font-semibold text-lg">Add New Project</span>
                </div>
              </Card>
            </motion.div>
          )}
        </div>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <form onSubmit={handleSaveProject}>
            <DialogHeader>
              <DialogTitle>{editingIndex !== null ? "Edit Project" : "Add New Project"}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="project-title">Project Title</Label>
                <Input
                  id="project-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Smart Study Planner AI"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="project-desc">Description</Label>
                <Textarea
                  id="project-desc"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your project, technologies used, and results..."
                  rows={4}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="project-tags">Tags (comma-separated)</Label>
                <Input
                  id="project-tags"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="e.g. Python, AI, TensorFlow"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="project-code">Code URL</Label>
                <Input
                  id="project-code"
                  type="url"
                  value={codeUrl}
                  onChange={(e) => setCodeUrl(e.target.value)}
                  placeholder="e.g. https://github.com/..."
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="project-demo">Deployed Project URL</Label>
                <Input
                  id="project-demo"
                  type="url"
                  value={demoUrl}
                  onChange={(e) => setDemoUrl(e.target.value)}
                  placeholder="e.g. https://..."
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                {editingIndex !== null ? "Save Changes" : "Add Project"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  )
}

