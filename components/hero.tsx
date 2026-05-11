export function Hero() {
  return (
    <section className="min-h-screen flex item-center justify-left relative left-[190px] pt-20 px-6 relative top-[230px]">
      <div className="max-w-3xl text-left">
        
        
        <h1 className="space=between text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight text-balance">
          Olá, eu sou <br/><span className="text-blue-400">Luis Barcelos ;)</span>
        </h1>
        
        <p className="text-2xl md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed text-pretty">
          Desenvolvedor Front-End | NextJs | ReactJs | NodeJs
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#projetos"
            className="px-8 py-3 bg-primary text-primary-foreground font-medium rounded-xl hover:opacity-90 transition-opacity"
          >
            Ver Projetos
          </a>
          <a
            href="#contato"
            className="px-8 py-3 border border-border text-foreground font-medium rounded-xl hover:bg-secondary transition-colors"
          >
            Entrar em Contato
          </a>
        </div>
      </div>
    </section>
  )
}
