import Reveal from "./ui/reveal";
export function About() {
  return (
    <Reveal>
    <section id="sobre" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          

          {/* Texto */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Sobre mim
            </h2>

            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                Sou estudante de Ciência da Computação e desenvolvedor apaixonado por tecnologia,
                focado na criação de aplicações web modernas, funcionais e bem estruturadas.
                Tenho experiência com JavaScript, TypeScript, Node.js, Tailwind CSS e conhecimentos em Java.
              </p>

              <p>
                Gosto de transformar ideias em projetos reais, sempre buscando escrever código limpo,
                aprender novas tecnologias e evoluir minhas habilidades no desenvolvimento front-end e back-end.
                Atualmente também desenvolvo projetos pessoais utilizando Next.js, Tailwind e shadcn/ui.
              </p>

              <p>
                Sou uma pessoa comunicativa, pró-ativa e dedicada, sempre em busca de novos desafios
                e oportunidades para crescer profissionalmente na área de desenvolvimento de software.
              </p>
            </div>
          </div>

          {/* Imagem */}
          <div className="flex justify-center">
            <img
              src="/FotoLuis.jpeg"
              alt="Foto Luis Octávio"
              className="
                w-80 h-80
                object-cover
                rounded-full
                border 5px border-white-500/20
                shadow-lg
              "
            />
          </div>

        </div>
      </div>
    </section>
    </Reveal>
  );
}