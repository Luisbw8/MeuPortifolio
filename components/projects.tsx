import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

import Reveal from "./ui/reveal";
const projects = [
  {
    title: "Gestão Empresarial",
    description: "Plataforma para gestão de entrega, pedidos, controle de estoque e funcionários de uma empresa",
    tags: ["Next.js", "TypeScript", "MongoDb","Python","Flask"],
    link: "https://github.com/Nicolas-End/Gerstor-Estufa",
  },
  {
    title: "Radar Wave",
    description: "Site informacional para projeto de Feira de Ciências apresentado em 2024",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/Luisbw8/RadarWavee",
  }
]

export function Projects() {
  return (
    <Reveal>
    <section id="projetos" className="py-24 px-6 bg-card">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Portfólio
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Projetos Destacados
          </h2>
          <p className="text-muted-foreground max-w-4xl mx-auto">
            Uma seleção dos meus trabalhos mais recentes e relevantes:
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Card key={project.title} className="bg-background border-border hover:border-primary/50 transition-colors group">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                  <a
                    href={project.link}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={`Ver projeto ${project.title}`}
                  >
                    <svg className="animate-bounce w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24 ">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
                <CardDescription className="text-muted-foreground">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 ">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium bg-blue-950 text-secondary-foreground  rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section></Reveal>
  )
}
