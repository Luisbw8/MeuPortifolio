export function Hero() {
  return (
    <section className="min-h-screen flex item-center justify-left left-[190px] pt-20 px-6 top-[230px] relative">
      <div className="max-w-3xl text-left">

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-2">
          Olá, eu sou
        </h1>

        <div className="animate-typingSequence inline-block">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold">
            <span className="text-blue-400">
              Luis Barcelos ;)
            </span>
          </h1>
        </div>

        <p className="animate-fadeDelayed text-xl text-muted-foreground mt-4">
          Desenvolvedor Front-End | NextJs | ReactJs | NodeJs
        </p> <br></br>



        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#projetos" className="px-8 py-3 bg-primary text-primary-foreground font-medium rounded-xl hover:opacity-90 transition-opacity" >
            Ver Projetos </a>
          <a href="#contato" className="px-8 py-3 border border-border text-foreground font-medium rounded-xl hover:bg-secondary transition-colors" >
            Entrar em Contato
          </a>
        </div>

      </div>
    </section>
  )
}