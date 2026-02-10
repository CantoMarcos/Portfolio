"use client";

import { Menubar } from "primereact/menubar";
import { Button } from "primereact/button";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  const items = [
    {
      label: "Início",
      command: () => scrollToId("inicio"),
    },
    {
      label: "Skills",
      command: () => scrollToId("skills"),
    },
    {
      label: "Experiência",
      command: () => scrollToId("experiencia"),
    },
    // {
    //   label: "Projetos",
    //   command: () => scrollToId("projetos"),
    // },
    {
      label: "Contato",
      command: () => scrollToId("contato"),
    },
  ];

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur">
      <div className="mx-auto max-w-6xl px-6">
        <Menubar
          model={items}
          start={
            <span className="mr-10 text-2xl font-bold tracking-tight">
              Portfólio<span className="text-amber-400">.</span>
            </span>
          }
          end={
            <div className="flex gap-2">
              <a href="/cv/cv.pdf" download>
                <Button
                  icon="pi pi-download"
                  label="Baixar CV"
                  size="small"
                  className="!rounded-full"
                />
              </a>
            </div>
          }
          className="
            !border-0 !bg-transparent
            [&_.p-menubar-root-list]:gap-6
            [&_.p-menuitem-text]:text-sm

            /* ===== Fundo apenas no MOBILE ===== */
            md:[&_.p-menubar-root-list]:!bg-transparent
            [&_.p-menubar-root-list]:!bg-[#14140f]/95
            [&_.p-menubar-root-list]:!backdrop-blur
            [&_.p-menubar-root-list]:!rounded-2xl
            [&_.p-menubar-root-list]:!p-3

            /* ===== Largura só no MOBILE ===== */
            [&_.p-menubar-root-list]:!w-[240px]
            [&_.p-menubar-root-list]:!mx-auto
            md:[&_.p-menubar-root-list]:!w-auto
            md:[&_.p-menubar-root-list]:!mx-0
          "
        />
      </div>
    </header>
  );
}
