import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"

export function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                  <p className="text-lg leading-relaxed text-muted-foreground text-center md:text-left">
                    I am an Artificial Intelligence & Machine Learning enthusiast currently pursuing a B.E. in Computer Science and Design Engineering with a specialization in AI & ML. My passion lies in building AI-driven applications and scalable software systems that address real-world challenges, particularly in healthcare and productivity domains. 
                  </p>
                  <p className="text-lg leading-relaxed text-muted-foreground text-center md:text-left mt-6">
                    I have actively participated in national and college-level hackathons, where I developed innovative solutions under tight deadlines, collaborated with diverse cross-functional teams, and achieved winning and runner-up positions.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
