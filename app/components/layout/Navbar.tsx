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
      label: "Projetos",
      command: () => scrollToId("projetos"),
    },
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
        Portfólio<span className="text-purple-500">.</span>
        </span>
        }
          end={
            <div className="flex gap-2">
              <Button
                icon="pi pi-download"
                label="Baixar CV"
                size="small"
                className="!rounded-full"
                onClick={() =>
                  window.open("/cv/Marcos-Paulo-CV.pdf", "_blank")
                }
              />
            </div>
          }
          className="!border-0 !bg-transparent [&_.p-menubar-root-list]:gap-6 [&_.p-menuitem-text]:text-sm"
        />
      </div>
    </header>
  );
}
