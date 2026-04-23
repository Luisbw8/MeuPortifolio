export function About() {
  return (
    <section id="sobre" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-primary text-sm font-medium tracking-wider uppercase mb-4">
              Sobre Mim
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Transformando ideias em realidade digital
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Sou um desenvolvedor apaixonado por criar soluções web modernas e 
                eficientes. Com experiência em desenvolvimento front-end e back-end, 
                busco sempre entregar produtos de alta qualidade.
              </p>
              <p>
                Meu foco está em escrever código limpo, seguir as melhores práticas 
                e criar interfaces que proporcionem excelentes experiências aos usuários.
              </p>
              <p>
                Quando não estou codando, gosto de explorar novas tecnologias, 
                contribuir para projetos open source e compartilhar conhecimento 
                com a comunidade.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-secondary overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-primary/30 flex items-center justify-center">
                  <span className="text-5xl font-bold text-primary">LB</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
