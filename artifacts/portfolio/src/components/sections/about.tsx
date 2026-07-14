import { useState } from "react"
import { motion } from "framer-motion"
import { Pencil } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"

interface AboutProps {
  isEditing?: boolean
  personal?: any
  setPersonal?: React.Dispatch<React.SetStateAction<any>>
}

export function About({ isEditing, personal, setPersonal }: AboutProps) {
  const { toast } = useToast()
  const [isOpen, setIsOpen] = useState(false)
  const [aboutText, setAboutText] = useState("")

  const openEditDialog = () => {
    if (personal) {
      setAboutText(personal.aboutTexts.join("\n\n"))
      setIsOpen(true)
    }
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (personal && setPersonal) {
      const newTexts = aboutText.split("\n\n").filter(t => t.trim().length > 0)
      setPersonal({ ...personal, aboutTexts: newTexts })
      toast({
        title: "About Me updated",
        description: "Successfully updated your About Me section.",
      })
      setIsOpen(false)
    }
  }

  if (!personal) return null;

  return (
    <section id="about" className="py-24 relative group/section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {isEditing && (
          <div className="absolute top-0 right-4 z-10 opacity-0 group-hover/section:opacity-100 transition-opacity">
            <Button
              variant="secondary"
              className="shadow-md bg-background/80 backdrop-blur"
              onClick={openEditDialog}
            >
              <Pencil className="h-4 w-4 mr-2" />
              Edit About Me
            </Button>
          </div>
        )}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-10 text-center">
            About Me
          </h2>
          
          <div className="max-w-4xl mx-auto">
            <Card className="border-primary/10 bg-gradient-to-br from-card to-card/50">
              <CardContent className="p-8 md:p-12">
                <div className="prose prose-lg dark:prose-invert max-w-none">
                  {personal.aboutTexts.map((text: string, idx: number) => (
                    <p key={idx} className={`text-lg leading-relaxed text-muted-foreground text-center md:text-left ${idx > 0 ? "mt-6" : ""}`}>
                      {text}
                    </p>
                  ))}
                </div>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {personal.stats.map((stat: any) => {
                    const Icon = stat.icon;
                    return (
                      <motion.div
                        key={stat.label}
                        whileHover={{ scale: 1.04 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="flex flex-col items-center gap-2 rounded-2xl border border-primary/10 bg-primary/5 px-6 py-5 text-center"
                      >
                        <div className="p-2 rounded-xl bg-primary/10 text-primary">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-3xl font-bold font-display text-primary">{stat.value}</span>
                        <span className="text-sm font-semibold text-foreground">{stat.label}</span>
                        <span className="text-xs text-muted-foreground">{stat.sub}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <form onSubmit={handleSave}>
            <DialogHeader>
              <DialogTitle>Edit About Me</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="about-text">About Text (separate paragraphs with blank lines)</Label>
                <Textarea
                  id="about-text"
                  value={aboutText}
                  onChange={(e) => setAboutText(e.target.value)}
                  rows={8}
                  className="font-mono text-sm"
                  required
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                Save Changes
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  )
}
