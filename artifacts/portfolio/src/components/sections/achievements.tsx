import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { achievementsData as achievements } from "@/data/portfolio"

export function Achievements() {
  return (
    <section id="achievements" className="py-24 bg-muted/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Achievements
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Milestones and recognition in competitive programming
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6">
          {achievements.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="border-l-4 border-l-primary hover:-translate-y-1 transition-transform duration-300">
                  <CardContent className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                    <div className={`p-4 rounded-2xl ${item.bgColor} shrink-0`}>
                      <Icon className={`w-8 h-8 ${item.color}`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-2 font-display">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
