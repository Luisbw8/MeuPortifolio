import Reveal from "./ui/reveal"
export function Footer() {
  return (
    
    <footer className="py-8 px-6 border-t border-border">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          {new Date().getFullYear()} Luis Barcelos. Todos os direitos reservados.
        </p>
        <p className="text-sm text-muted-foreground">
          Feito com Next.js e TypeScript
        </p>
      </div>
    </footer>
  )
}
