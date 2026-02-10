"use client";

import Image from "next/image";

const skills = [
  { name: "JavaScript", icon: "/icons/javascript.svg" },
  { name: "TypeScript", icon: "/icons/typescript.svg" },
  { name: "Node.js", icon: "/icons/nodejs.svg" },
  { name: "React.js", icon: "/icons/react.svg" },
  { name: "Next.js", icon: "/icons/nextjs.svg" },
  { name: "NestJS", icon: "/icons/nestjs.svg" },
  { name: "Python", icon: "/icons/python.svg" },
  { name: "FastAPI", icon: "/icons/fastapi.svg" },
  { name: "MySQL", icon: "/icons/mysql.svg" },
  { name: "PostgreSQL", icon: "/icons/postgresql.svg" },
  { name: "AutoCAD", icon: "/icons/autocad.svg" },
  { name: "NBR5410", icon: "/icons/abnt.svg" },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative mx-auto max-w-6xl px-6 py-24"
      aria-label="Habilidades"
    >
      <h2 className="mb-16 text-center text-3xl font-semibold md:text-4xl">
        Habilidades
      </h2>

      <div
        className="
          md:hidden
          rounded-2xl border border-amber-400/10
          bg-gradient-to-b from-[#1a1a14] via-[#161610] to-[#12120d]
          p-6
          shadow-[0_0_30px_rgba(251,191,36,0.12)]
        "
      >
        <div className="grid grid-cols-3 gap-4">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="
                flex flex-col items-center justify-center gap-2
                rounded-xl border border-white/5 bg-white/5
                p-3
              "
            >
              <span className="text-[11px] font-medium text-amber-400 text-center leading-tight">
                {skill.name}
              </span>

              <div className="relative h-8 w-8 opacity-90">
                <Image
                  src={skill.icon}
                  alt={skill.name}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="hidden md:grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="
              group flex h-40 flex-col items-center justify-center gap-4 rounded-2xl
              border border-amber-400/10
              bg-gradient-to-b from-[#1a1a14] via-[#161610] to-[#12120d]
              backdrop-blur
              transition-all duration-300
              hover:border-amber-400/40
              hover:shadow-[0_0_30px_rgba(251,191,36,0.15)]
            "
          >
            <span
              className="
                text-sm font-medium text-amber-400
                transition group-hover:text-amber-300
              "
            >
              {skill.name}
            </span>

            <div className="relative h-10 w-10 opacity-80 transition group-hover:opacity-100">
              <Image
                src={skill.icon}
                alt={skill.name}
                fill
                className="object-contain"
              />
            </div>

            <div className="h-[2px] w-10 bg-amber-400/60 opacity-0 transition group-hover:opacity-100" />
          </div>
        ))}
      </div>
    </section>
  );
}
