"use client";

import { Timeline } from "primereact/timeline";
import { experiences } from "./experience.data";

export default function ExperienceTimeline() {
  return (
    <section
      id="experiencia"
      className="relative mx-auto max-w-6xl px-6 py-28"
      aria-label="Experiência Profissional"
    >
      <h2 className="mb-16 text-center text-3xl font-semibold md:text-4xl">
        Experiência Profissional
      </h2>

      <div className="grid gap-6 md:hidden">
        {experiences.map((item) => (
          <div
            key={`${item.company}-${item.year}`}
            className="
              rounded-2xl border border-amber-400/10
              bg-gradient-to-b from-[#1a1a14] via-[#161610] to-[#12120d]
              p-6
              shadow-[0_0_30px_rgba(251,191,36,0.12)]
            "
          >
            <span className="text-xs text-amber-400">{item.year}</span>

            <h3 className="mt-1 text-lg font-semibold text-amber-300">
              {item.company}
            </h3>

            <p className="text-sm text-zinc-300">{item.role}</p>

            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      <div className="hidden md:block">
        <Timeline
          value={experiences}
          align="alternate"
          content={(item) => (
            <div
              className="
                rounded-2xl border border-amber-400/10
                bg-gradient-to-b from-[#1a1a14] via-[#161610] to-[#12120d]
                p-6
                shadow-[0_0_30px_rgba(251,191,36,0.12)]
              "
            >
              <span className="text-xs text-amber-400">{item.year}</span>

              <h3 className="mt-1 text-lg font-semibold text-amber-300">
                {item.company}
              </h3>

              <p className="text-sm text-zinc-300">{item.role}</p>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {item.description}
              </p>
            </div>
          )}
        />
      </div>
    </section>
  );
}
