import { useState } from "react"
import { motion } from "framer-motion"
import { Award, ExternalLink, Plus, Pencil, Trash2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"

interface Certification {
  title: string
  issuer: string
  date?: string
  description?: string
  link?: string
}

interface CertificationsProps {
  isEditing: boolean
  certifications: Certification[]
  setCertifications: React.Dispatch<React.SetStateAction<Certification[]>>
}

export function Certifications({ isEditing, certifications, setCertifications }: CertificationsProps) {
  const { toast } = useToast()
  const [isOpen, setIsOpen] = useState(false)
  const [viewerOpen, setViewerOpen] = useState(false)
  const [viewerUrl, setViewerUrl] = useState("")
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  
  // Form fields
  const [title, setTitle] = useState("")
  const [issuer, setIssuer] = useState("")
  const [date, setDate] = useState("")
  const [description, setDescription] = useState("")
  const [link, setLink] = useState("")

  const openAddDialog = () => {
    setEditingIndex(null)
    setTitle("")
    setIssuer("")
    setDate("")
    setDescription("")
    setLink("")
    setIsOpen(true)
  }

  const openEditDialog = (index: number) => {
    const cert = certifications[index]
    setEditingIndex(index)
    setTitle(cert.title)
    setIssuer(cert.issuer)
    setDate(cert.date || "")
    setDescription(cert.description || "")
    setLink(cert.link || "")
    setIsOpen(true)
  }

  const handleSaveCertification = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !issuer.trim()) {
      toast({
        title: "Validation Error",
        description: "Title and Issuer are required.",
        variant: "destructive",
      })
      return
    }

    const certData = {
      title: title.trim(),
      issuer: issuer.trim(),
      date: date.trim() || undefined,
      description: description.trim() || undefined,
      link: link.trim() || undefined,
    }

    if (editingIndex !== null) {
      const updated = [...certifications]
      updated[editingIndex] = certData
      setCertifications(updated)
      toast({
        title: "Certification updated",
        description: `Successfully updated "${certData.title}"`,
      })
    } else {
      setCertifications([...certifications, certData])
      toast({
        title: "Certification added",
        description: `Successfully added "${certData.title}"`,
      })
    }

    setIsOpen(false)
  }

  const handleDeleteCertification = (index: number) => {
    const deletedCert = certifications[index]
    const updated = certifications.filter((_, i) => i !== index)
    setCertifications(updated)
    toast({
      title: "Certification deleted",
      description: `Successfully deleted "${deletedCert.title}"`,
      variant: "destructive",
    })
  }

  if (!isEditing && (!certifications || certifications.length === 0)) return null;

  return (
    <section id="certifications" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Certifications
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Professional certifications and courses
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6">
          {certifications.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="border-l-4 border-l-blue-500 hover:-translate-y-1 transition-transform duration-300">
                <CardContent className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                  <div className="p-4 rounded-2xl bg-blue-500/10 shrink-0">
                    <Award className="w-8 h-8 text-blue-500" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-foreground mb-1 font-display">
                      {item.title}
                    </h3>
                    <div className="flex flex-wrap gap-2 text-sm text-muted-foreground font-medium mb-2">
                      <span>{item.issuer}</span>
                      {item.date && (
                        <>
                          <span>•</span>
                          <span>{item.date}</span>
                        </>
                      )}
                    </div>
                    {item.description && (
                      <p className="text-muted-foreground leading-relaxed text-sm">
                        {item.description}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2 shrink-0">
                    {item.link && item.link !== "#" && (
                      <button 
                        onClick={(e) => {
                          e.preventDefault()
                          setViewerUrl(item.link!)
                          setViewerOpen(true)
                        }} 
                        className="p-2 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                        title="View Document"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </button>
                    )}
                    {isEditing && (
                      <>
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
                            handleDeleteCertification(index)
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}

          {isEditing && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="pt-4"
            >
              <Card 
                onClick={openAddDialog}
                className="border-2 border-dashed border-muted-foreground/30 hover:border-primary/50 cursor-pointer transition-all duration-300 group bg-muted/20 hover:bg-muted/30"
              >
                <CardContent className="p-6 flex items-center justify-center gap-3 text-muted-foreground group-hover:text-primary transition-colors">
                  <Plus className="w-5 h-5" />
                  <span className="font-semibold">Add New Certification</span>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <form onSubmit={handleSaveCertification}>
            <DialogHeader>
              <DialogTitle>{editingIndex !== null ? "Edit Certification" : "Add New Certification"}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="cert-title">Certification Title</Label>
                <Input
                  id="cert-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Cloud Computing"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="cert-issuer">Issuer / Organization</Label>
                <Input
                  id="cert-issuer"
                  value={issuer}
                  onChange={(e) => setIssuer(e.target.value)}
                  placeholder="e.g. AWS, Coursera, NPTEL"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="cert-date">Date</Label>
                <Input
                  id="cert-date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="e.g. Jan 2026, or leave blank"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="cert-desc">Description</Label>
                <Textarea
                  id="cert-desc"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what you learned or achieved..."
                  rows={3}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="cert-file">Verification Document (Upload or URL)</Label>
                <div className="flex flex-col gap-3">
                  <Input
                    id="cert-file"
                    type="file"
                    accept="image/*,application/pdf"
                    className="cursor-pointer"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setLink(reader.result as string);
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                  />
                  <div className="text-xs text-center text-muted-foreground uppercase font-semibold">Or provide a link</div>
                  <Input
                    id="cert-link"
                    type="url"
                    value={link.startsWith('data:') ? '' : link}
                    onChange={(e) => setLink(e.target.value)}
                    placeholder="e.g. https://..."
                  />
                  {link && link.startsWith('data:') && (
                    <div className="text-xs text-green-600 font-medium bg-green-500/10 p-2 rounded">
                      File successfully attached!
                    </div>
                  )}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                {editingIndex !== null ? "Save Changes" : "Add Certification"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={viewerOpen} onOpenChange={setViewerOpen}>
        <DialogContent className="sm:max-w-[800px] h-[80vh] flex flex-col p-0 overflow-hidden">
          <DialogHeader className="px-6 py-4 border-b shrink-0">
            <DialogTitle>Document Viewer</DialogTitle>
          </DialogHeader>
          <div className="flex-grow w-full relative bg-muted/20">
            {viewerUrl.match(/\.(jpeg|jpg|gif|png|webp)$/i) || viewerUrl.startsWith('data:image/') ? (
              <img src={viewerUrl} alt="Document preview" className="w-full h-full object-contain p-4" />
            ) : (
              <iframe src={viewerUrl} className="w-full h-full border-0" title="Document viewer" />
            )}
          </div>
          <DialogFooter className="px-6 py-4 border-t shrink-0">
            <Button variant="outline" asChild>
              <a href={viewerUrl} target="_blank" rel="noopener noreferrer">
                Open in new tab
              </a>
            </Button>
            <Button onClick={() => setViewerOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  )
}

