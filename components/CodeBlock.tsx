/* eslint-disable react/no-unescaped-entities */

/*regra para desabilitar o ESLINTaspas nessa pagina  */
"use client"

export function CodeBlock() {
  return (
    <div>
<div className="relative">
  <div className="code-glow absolute inset-0 rounded-lg" />

  {/* Code container */}
  <div className="relative rounded-lg border border-border bg-card/80 backdrop-blur-sm p-6 font-mono text-sm overflow-x-auto">
    <div className="space-y-1 whitespace-nowrap">

      <p>
        <span className="text-[#c586c0]">const</span>{" "}
        <span className="text-[#9cdcfe]">developer</span>{" "}
        <span className="text-foreground">=</span>{" "}
        <span className="text-[#da70d6]">{"{"}</span>
      </p>

      <p className="pl-4">
        <span className="text-[#9cdcfe]">nome</span>
        <span className="text-foreground">:</span>{" "}
        <span className="text-[#ce9178]">"Luis Barcelos"</span>
        <span className="text-foreground">,</span>
      </p>

      <p className="pl-4">
        <span className="text-[#9cdcfe]">stack</span>
        <span className="text-foreground">:</span>{" "}
        <span className="text-[#da70d6]">[</span>
        <span className="text-[#ce9178]">"Next.js"</span>
        <span className="text-foreground">,</span>{" "}
        <span className="text-[#ce9178]">"React"</span>
        <span className="text-foreground">,</span>{" "}
        <span className="text-[#ce9178]">"Node.js"</span>
        <span className="text-[#da70d6]">]</span>
        <span className="text-foreground">,</span>
      </p>

      <p className="pl-4">
        <span className="text-[#9cdcfe]">foco</span>
        <span className="text-foreground">:</span>{" "}
        <span className="text-[#ce9178]">"Criar soluções eficientes"</span>
        <span className="text-foreground">,</span>
      </p>

      <p className="pl-4">
        <span className="text-[#9cdcfe]">apaixonadoPor</span>
        <span className="text-foreground">:</span>{" "}
        <span className="text-[#ce9178]">"Tecnologia"</span>
      </p>

      <p>
        <span className="text-[#da70d6]">{"}"}</span>
        <span className="text-foreground">;</span>
      </p>

      <p className="mt-4">
        <span className="text-[#c586c0]">const</span>{" "}
        <span className="text-[#dcdcaa]">criarProjeto</span>{" "}
        <span className="text-foreground">=</span>{" "}
        <span className="text-[#da70d6]">()</span>{" "}
        <span className="text-[#da70d6]">=&gt;</span>{" "}
        <span className="text-foreground">{"{"}</span>
      </p>

      <p className="pl-4">
        <span className="text-[#c586c0]">return</span>{" "}
        <span className="text-[#9cdcfe]">developer</span>
        <span className="text-foreground">.</span>
        <span className="text-[#dcdcaa]">stack</span>
        <span className="text-foreground">.</span>
        <span className="text-[#dcdcaa]">map</span>
        <span className="text-[#da70d6]">((</span>
        <span className="text-[#9cdcfe]">tech</span>
        <span className="text-[#da70d6]">)</span>{" "}
        <span className="text-[#da70d6]">=&gt;</span>{" "}
        <span className="text-[#ce9178]">`Building with ${"{tech}"}`</span>
        <span className="text-foreground">)</span>
      </p>

      <p>
        <span className="text-foreground">{"}"}</span>
        <span className="text-foreground">;</span>
      </p>

      <p className="mt-4">
        <span className="text-[#dcdcaa]">criarProjeto</span>
        <span className="text-[#da70d6]">()</span>
        <span className="text-foreground">;</span>
      </p>

    </div>
  </div>
</div>
</div>
  );
}
