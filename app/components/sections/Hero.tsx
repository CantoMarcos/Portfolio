"use client";

import Image from "next/image";
import { Button } from "primereact/button";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden"
      aria-label="Seção inicial"
    >
      {/* Fundo grafite (sem preto puro) */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#1a1a14] via-[#14140f] to-[#0e0e0a]" />

      {/* Glows âmbar */}
      <div className="absolute -z-10 left-[-200px] top-[-160px] h-[520px] w-[520px] rounded-full bg-amber-400/20 blur-3xl" />
      <div className="absolute -z-10 right-[-220px] top-[40px] h-[520px] w-[520px] rounded-full bg-amber-500/20 blur-3xl" />

      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Texto */}
          <div className="text-center md:text-left">
            {/* Badge */}
            <span className="mb-4 inline-block rounded-full border border-amber-400/40 px-4 py-1 text-xs text-amber-300">
              Engenharia Elétrica • Backend • Frontend
            </span>

            <p className="text-3xl font-semibold leading-tight md:text-4xl">
              Olá, eu sou o
            </p>

            <h1 className="mt-2 text-4xl font-bold leading-tight md:text-5xl">
              Marcos Paulo <span className="text-amber-400">:)</span>
            </h1>

            <p className="mt-4 text-base text-zinc-300 md:text-lg">
              Engenheiro Eletricista e Desenvolvedor Fullstack
            </p>

            {/* Sobre mim */}
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 md:text-base">
              Formado em Engenharia Elétrica, atuo no desenvolvimento de sistemas, APIs e
            regras de negócio, unindo lógica, performance e visão de engenharia para
            resolver problemas reais. Também desenvolvo projetos elétricos residenciais
            e comerciais de acordo com a norma NBR 5410.
            </p>

            {/* Ações */}
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">
              <Button
                label="Baixar CV"
                icon="pi pi-download"
                className="!rounded-full !px-6"
                onClick={() => window.open("/cv/cv.pdf", "_blank")}
              />

              <Button
                label="Entrar em contato"
                icon="pi pi-send"
                outlined
                className="!rounded-full !px-6"
                onClick={() => scrollToId("contato")}
              />
            </div>
          </div>

          {/* Foto */}
          <div className="flex justify-center md:justify-end">
            <div className="relative">
              {/* Anel externo âmbar */}
              <div className="h-[280px] w-[280px] rounded-full bg-gradient-to-b from-amber-400 to-amber-600 p-[6px] shadow-[0_0_60px_rgba(251,191,36,0.35)] md:h-[340px] md:w-[340px]">
                <div className="h-full w-full rounded-full bg-[#14140f] p-[10px]">
                  <div className="relative h-full w-full overflow-hidden rounded-full">
                    {/* Fundo em gradiente (de baixo para cima, âmbar → escuro) */}
                    <div className="absolute inset-0 bg-gradient-to-t from-amber-500 via-amber-600 to-amber-800" />

                    {/* Foto recortada (PNG/WebP com fundo transparente) */}
                    <Image
                      src="/images/cut-me.png"
                      alt="Foto de Marcos Paulo"
                      fill
                      priority
                      className="relative z-10 object-cover"
                      sizes="(max-width: 768px) 280px, 340px"
                    />
                  </div>
                </div>
              </div>

              {/* Glow atrás da foto */}
              <div className="absolute -inset-10 -z-10 rounded-full bg-amber-400/20 blur-3xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
