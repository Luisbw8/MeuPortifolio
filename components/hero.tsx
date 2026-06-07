import { CodeBlock } from "./CodeBlock";

import Reveal from "./ui/reveal";
export function Hero() {
  return (
    <Reveal>
    <section className="min-h-[85vh] flex items-center justify-start pt-20 px-6 relative">
  {/* Ajustamos o container principal para flex horizontal em telas grandes (lg) */}
  <div className="max-w-7xl w-full mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
    
    {/* Coluna da Esquerda: Textos e Botões */}
    <div className="max-w-3xl text-left ">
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

      <p className="animate-fadeDelayed text-xl text-muted-foreground mt-4 mb-6">
        Desenvolvedor Front-End | NextJs | ReactJs | NodeJs
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
  {/* Ver Projetos*/}
  <a
  href="#projetos"
  className="
    relative overflow-hidden
    px-8 py-3
    font-medium
    rounded-xl
    text-center
    border border-blue-500/30
    bg-primary
    text-primary-foreground
    transition-all duration-500
    group
  "
>
  <span
    className="
      absolute inset-0
      bg-blue-500/30
      scale-x-0
      origin-left
      transition-transform duration-500
      group-hover:scale-x-100
    "
  />

  <span
    className="
      absolute inset-0 rounded-xl
      border border-blue-500
      opacity-0
      transition-opacity duration-500
      group-hover:opacity-100
    "
  />

  <span className="relative z-10">
    Ver Projetos
  </span>
</a>
{/*Contatos*/}
  <a
  href="#contato"
  className="
    relative overflow-hidden
    px-8 py-3
    font-medium
    rounded-xl
    text-center
    border border-white/20
    bg-primary
    text-primary-foreground
    transition-all duration-500
    group
  "
>
  <span
    className="
      absolute inset-0
      bg-white/10
      scale-x-0
      origin-left
      transition-transform duration-500
      group-hover:scale-x-100
    "
  />

  <span
    className="
      absolute inset-0 rounded-xl
      border border-white
      opacity-0
      transition-opacity duration-500
      group-hover:opacity-100
    "
  />

  <span className="relative z-10 group-hover:text-white transition-colors duration-500">
    Contatos
  </span>
</a>
      </div>
    </div>

    <div className="group animate-fadeDelayed w-full flex justify-center ">
      <div className="glow-border relative w-full max-w-xl rounded-2xl p-[2px]">
    <div className="bg=background rounded-2xl ">
      <CodeBlock />
    </div></div>
</div>
  </div>
</section></Reveal>
  )
}