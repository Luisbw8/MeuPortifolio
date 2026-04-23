export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
          Desenvolvedor de Software
        </p>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight text-balance">
          Luis Barcelos
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed text-pretty">
          Construindo experiências digitais com foco em performance, 
          acessibilidade e design elegante. Apaixonado por transformar 
          ideias em código limpo e funcional.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projetos"
            className="px-8 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:opacity-90 transition-opacity"
          >
            Ver Projetos
          </a>
          <a
            href="#contato"
            className="px-8 py-3 border border-border text-foreground font-medium rounded-lg hover:bg-secondary transition-colors"
          >
            Entrar em Contato
          </a>
        </div>
      </div>
    </section>
  )
}
