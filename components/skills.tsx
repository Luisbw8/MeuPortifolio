
import Reveal from "./ui/reveal";
const skillCategories = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Python", "MongoDB", "Java"],
  },
  {
    title: "Ferramentas",
    skills: ["Git", "Docker", "Vercel", "CorelDraw"],
  },
]

export function Skills() {
  return (
    <Reveal>
    <section id="habilidades" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
            Habilidades
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Tecnologias e Ferramentas
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            As principais tecnologias que utilizo no dia a dia para criar soluções robustas.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div key={category.title} className="text-center md:text-left">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                {category.title}
              </h3>
              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center justify-center md:justify-start gap-3 text-muted-foreground"
                  >
                    <span className="w-2 h-2 rounded-full bg-blue-700" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section></Reveal>
  )
}
