import { personalInfo } from "@/data/portfolio"

export function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="py-8 border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-muted-foreground text-sm">
          © {currentYear} {personalInfo.name} {personalInfo.lastName}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
