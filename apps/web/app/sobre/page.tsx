import type { Metadata } from "next";
import Link from "next/link";

import { GitHubIcon } from "@/components/layout/icons";
import { TEAM } from "@/lib/team";

export const metadata: Metadata = {
  title: "Sobre NORTE",
  description:
    "NORTE es un ejercicio de equipo para construir un e-commerce de punta a punta.",
};

export default function SobrePage() {
  return (
    <article className="mx-auto w-full max-w-[52rem] px-4 pb-20 pt-10 sm:px-6 lg:px-8">
      <h1 className="text-ink text-[2.35rem] uppercase leading-none tracking-[0.04em] sm:text-5xl">
        Sobre NORTE
      </h1>
      <p className="text-ink mt-5 max-w-2xl text-[15px] leading-relaxed">
        Somos una empresa ficticia nacida de un simulacro de gestión de
        proyectos de ID for Ideas. NORTE no vende productos reales: es un
        ejercicio de equipo para practicar cómo se construye un e-commerce de
        punta a punta, desde la idea hasta el demo day.
      </p>

      <h2 className="text-ink mt-12 text-[1.5rem] uppercase tracking-[0.06em]">
        Quiénes somos
      </h2>
      <ul className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {TEAM.map((member) => (
          <li key={member.name} className="border-t border-[#ecece8] pt-4">
            <p className="text-brand text-[15px] font-semibold">
              {member.name}{" "}
              <span className="text-[12px] font-normal tracking-wide">in</span>
            </p>
            {member.role ? (
              <p className="text-secondary mt-1 text-[13px] leading-snug">
                {member.role}
              </p>
            ) : null}
          </li>
        ))}
      </ul>

      <div className="mt-14 flex flex-col gap-4 border-t border-[#ecece8] pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-ink max-w-md text-[14px] leading-relaxed">
          Este proyecto es de código abierto y podés ver todo el desarrollo en
          GitHub.
        </p>
        <Link
          href="https://github.com/norte-app/norte"
          target="_blank"
          rel="noreferrer noopener"
          className="text-ink inline-flex h-10 shrink-0 items-center justify-center gap-2 border border-[#d8d8d4] px-4 text-[13px] font-semibold"
        >
          <GitHubIcon className="size-3.5" />
          Ver repositorio
        </Link>
      </div>
    </article>
  );
}
