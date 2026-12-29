"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { localePath } from "@/i18n/locale";

// not-found gets no props, and it renders outside every LocaleProvider, so
// it reads the locale from the URL and carries its own copy.
const COPY = {
  en: {
    title: "Page not found",
    text: "This address doesn't exist or has changed.",
    home: "Back to the home page",
  },
  pt: {
    title: "Página não encontrada",
    text: "Este endereço não existe ou mudou.",
    home: "Voltar para o início",
  },
};

export default function NotFound() {
  const locale = useParams<{ lang: string }>().lang === "pt" ? "pt" : "en";
  const copy = COPY[locale];

  return (
    <main className="min-h-dvh flex flex-col items-center justify-center gap-5 px-6 text-center text-white">
      <p className="font-mono text-xs tracking-[0.14em] text-white/60">404</p>
      <h1 className="text-[34px] md:text-6xl leading-[1.05] font-medium tracking-[-0.04em]">
        {copy.title}
      </h1>
      <p className="text-white/70">{copy.text}</p>
      <Link
        href={localePath(locale, "/")}
        className="mt-3 inline-flex items-center h-[52px] px-[22px] rounded-full border border-white/20 text-[15px] font-medium hover:bg-white/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight press"
      >
        {copy.home}
      </Link>
    </main>
  );
}
