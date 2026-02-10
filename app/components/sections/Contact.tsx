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

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {/* Email */}
        <a
          href="mailto:marcoscanto.mp@gmail.com"
          className="
            group flex flex-col items-center justify-center gap-4 rounded-2xl
            border border-amber-400/10
            bg-gradient-to-b from-[#1a1a14] via-[#161610] to-[#12120d]
            p-8 text-center
            transition-all duration-300
            hover:border-amber-400/40
            hover:shadow-[0_0_30px_rgba(251,191,36,0.15)]
          "
        >
          <i className="pi pi-envelope text-3xl text-amber-400 transition group-hover:text-amber-300" />
          <span className="text-sm font-medium text-amber-400">Email</span>
          <span className="text-xs text-zinc-400">
            marcoscanto.mp@gmail.com
          </span>
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/marcos-paulo-canto-9b32333ab"
          target="_blank"
          rel="noopener noreferrer"
          className="
            group flex flex-col items-center justify-center gap-4 rounded-2xl
            border border-amber-400/10
            bg-gradient-to-b from-[#1a1a14] via-[#161610] to-[#12120d]
            p-8 text-center
            transition-all duration-300
            hover:border-amber-400/40
            hover:shadow-[0_0_30px_rgba(251,191,36,0.15)]
          "
        >
          <i className="pi pi-linkedin text-3xl text-amber-400 transition group-hover:text-amber-300" />
          <span className="text-sm font-medium text-amber-400">LinkedIn</span>
          <span className="text-xs text-zinc-400">
            linkedin.com/in/marcos-paulo-canto
          </span>
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/CantoMarcos"
          target="_blank"
          rel="noopener noreferrer"
          className="
            group flex flex-col items-center justify-center gap-4 rounded-2xl
            border border-amber-400/10
            bg-gradient-to-b from-[#1a1a14] via-[#161610] to-[#12120d]
            p-8 text-center
            transition-all duration-300
            hover:border-amber-400/40
            hover:shadow-[0_0_30px_rgba(251,191,36,0.15)]
          "
        >
          <i className="pi pi-github text-3xl text-amber-400 transition group-hover:text-amber-300" />
          <span className="text-sm font-medium text-amber-400">GitHub</span>
          <span className="text-xs text-zinc-400">github.com/CantoMarcos</span>
        </a>
      </div>
    </section>
  );
}
