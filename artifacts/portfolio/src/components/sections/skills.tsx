import { useState } from "react"
import { motion } from "framer-motion"
import { Pencil, Plus, Trash2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
}

interface SkillCategory {
  title: string
  skills: string[]
}

interface SkillsProps {
  isEditing?: boolean
  skills?: SkillCategory[]
  setSkills?: React.Dispatch<React.SetStateAction<SkillCategory[]>>
}

export function Skills({ isEditing, skills = [], setSkills }: SkillsProps) {
  const { toast } = useToast()
  const [isOpen, setIsOpen] = useState(false)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  
  const [categoryTitle, setCategoryTitle] = useState("")
  const [skillsInput, setSkillsInput] = useState("")

  const openAddDialog = () => {
    setEditingIndex(null)
    setCategoryTitle("")
    setSkillsInput("")
    setIsOpen(true)
  }

  const openEditDialog = (index: number) => {
    const cat = skills[index]
    setEditingIndex(index)
    setCategoryTitle(cat.title)
    setSkillsInput(cat.skills.join(", "))
    setIsOpen(true)
  }

  const handleDelete = (index: number) => {
    if (setSkills) {
      const updated = skills.filter((_, i) => i !== index)
      setSkills(updated)
      toast({
        title: "Category deleted",
        description: "Skill category removed.",
        variant: "destructive",
      })
    }
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!categoryTitle.trim()) {
      toast({ title: "Validation Error", description: "Category title is required.", variant: "destructive" })
      return
    }

    if (setSkills) {
      const parsedSkills = skillsInput.split(",").map(s => s.trim()).filter(s => s.length > 0)
      const newCategory = { title: categoryTitle.trim(), skills: parsedSkills }

      if (editingIndex !== null) {
        const updated = [...skills]
        updated[editingIndex] = newCategory
        setSkills(updated)
        toast({ title: "Category updated", description: "Skill category saved." })
      } else {
        setSkills([...skills, newCategory])
        toast({ title: "Category added", description: "New skill category added." })
      }
      setIsOpen(false)
    }
  }

  if (!skills) return null;

  return (
    <section id="skills" className="py-24 bg-muted/30 relative group/section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Technical Skills
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Technologies and tools I work with
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skills.map((category, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full relative group/card">
                {isEditing && (
                  <div className="absolute top-2 right-2 z-10 flex gap-1 opacity-0 group-hover/card:opacity-100 transition-opacity">
                    <Button size="icon" variant="secondary" className="h-7 w-7 rounded-full shadow-md bg-background/80" onClick={() => openEditDialog(index)}>
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button size="icon" variant="destructive" className="h-7 w-7 rounded-full shadow-md" onClick={() => handleDelete(index)}>
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                )}
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge key={skill} variant="default" className="text-sm px-3 py-1">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}

          {isEditing && (
            <motion.div variants={itemVariants}>
              <Card 
                onClick={openAddDialog}
                className="h-full flex flex-col items-center justify-center border-2 border-dashed border-muted-foreground/30 hover:border-primary/50 cursor-pointer transition-all duration-300 min-h-[200px] bg-muted/20 hover:bg-muted/30"
              >
                <div className="flex flex-col items-center gap-3 text-muted-foreground transition-colors">
                  <div className="p-3 rounded-full bg-muted">
                    <Plus className="w-6 h-6" />
                  </div>
                  <span className="font-medium">Add Category</span>
                </div>
              </Card>
            </motion.div>
          )}
        </motion.div>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <form onSubmit={handleSave}>
            <DialogHeader>
              <DialogTitle>{editingIndex !== null ? "Edit Skill Category" : "Add Skill Category"}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="cat-title">Category Name</Label>
                <Input
                  id="cat-title"
                  value={categoryTitle}
                  onChange={(e) => setCategoryTitle(e.target.value)}
                  placeholder="e.g. Programming Languages"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="cat-skills">Skills (comma-separated)</Label>
                <Input
                  id="cat-skills"
                  value={skillsInput}
                  onChange={(e) => setSkillsInput(e.target.value)}
                  placeholder="e.g. JavaScript, TypeScript, Python"
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                {editingIndex !== null ? "Save Changes" : "Add Category"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  )
}
