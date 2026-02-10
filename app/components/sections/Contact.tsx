"use client";

export default function Contact() {
  return (
    <section
      id="contato"
      className="relative mx-auto max-w-6xl px-6 py-28"
      aria-label="Contato"
    >
      <h2 className="mb-6 text-center text-3xl font-semibold md:text-4xl">
        Contato
      </h2>

      <p className="mx-auto mb-14 max-w-xl text-center text-sm leading-relaxed text-zinc-400 md:text-base">
        Se quiser conversar sobre projetos, desenvolvimento de sistemas ou
        projetos elétricos, fique à vontade para entrar em contato.
      </p>

      <div
        className="
          mx-auto max-w-2xl
          rounded-2xl border border-amber-400/10
          bg-gradient-to-b from-[#1a1a14] via-[#161610] to-[#12120d]
          p-10
          shadow-[0_0_10px_rgba(251,191,36,0.15)]
        "
      >
        <div className="flex flex-row items-center justify-center gap-8 sm:gap-16">
          <a
            href="mailto:marcoscanto.mp@gmail.com"
            className="group flex flex-col items-center gap-2 transition"
          >
            <i className="pi pi-envelope text-3xl text-amber-400 transition group-hover:text-amber-300" />
            <span className="text-sm font-medium text-amber-400">Email</span>
          </a>

          <a
            href="https://www.linkedin.com/in/marcos-paulo-canto-9b32333ab"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-2 transition"
          >
            <i className="pi pi-linkedin text-3xl text-amber-400 transition group-hover:text-amber-300" />
            <span className="text-sm font-medium text-amber-400">LinkedIn</span>
          </a>

          <a
            href="https://github.com/CantoMarcos"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-2 transition"
          >
            <i className="pi pi-github text-3xl text-amber-400 transition group-hover:text-amber-300" />
            <span className="text-sm font-medium text-amber-400">GitHub</span>
          </a>
        </div>

      </div>
    </section>
  );
}
