"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { firma, menuPunkter } from "@/lib/restaurant";

// Header med menu. På mobil åbner menuen som et helt lag med store serif-links.
// Lukker ved klik på et link, ved Escape og når siden skifter.
export default function Header() {
  const sti = usePathname();
  // Menuen huskes som "åben på denne side", så den lukker af sig selv, når siden skifter
  const [aabenPaa, setAabenPaa] = useState<string | null>(null);
  const aaben = aabenPaa === sti;
  const setAaben = (v: boolean) => setAabenPaa(v ? sti : null);
  useEffect(() => {
    if (!aaben) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAabenPaa(null);
    document.addEventListener("keydown", esc);
    document.documentElement.classList.add("sl-laast");
    return () => {
      document.removeEventListener("keydown", esc);
      document.documentElement.classList.remove("sl-laast");
    };
  }, [aaben]);

  return (
    <header className={`sl-header${aaben ? " er-aaben" : ""}`}>
      <Link href="/restaurant" className="sl-logo">{firma.navn}</Link>
      <nav id="sl-menu" aria-label="Hovedmenu" className="sl-nav">
        {menuPunkter.map((m, i) => (
          <Link key={m.href} href={m.href} onClick={() => setAabenPaa(null)} aria-current={sti === m.href ? "page" : undefined} style={{ ["--i" as string]: i }}>
            {m.tekst}
          </Link>
        ))}
        <Link href="/restaurant/bord" onClick={() => setAabenPaa(null)} className="sl-nav-book" style={{ ["--i" as string]: menuPunkter.length }}>Book bord</Link>
      </nav>
      <Link href="/restaurant/bord" className="sl-knap sl-knap-lille">Book bord</Link>
      <button
        type="button"
        className="sl-burger"
        aria-expanded={aaben}
        aria-controls="sl-menu"
        onClick={() => setAaben(!aaben)}
      >
        <span className="sl-skjult">{aaben ? "Luk menu" : "Åbn menu"}</span>
        <i aria-hidden="true" />
      </button>
    </header>
  );
}
