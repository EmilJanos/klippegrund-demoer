"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import DemoRing from "./DemoRing";

// Ring-knappen nederst på mobil. Den glider først frem, når man har rullet forbi toppen,
// Den vises ikke på Kontakt og heller ikke ved det mørke afslutningsfelt og sidefoden nederst,
// hvor nummeret står i forvejen (Emil 21. dec., design council).
// Uden JavaScript står knappen der bare hele tiden.
export default function RingKnap({ telefon }: { telefon: string }) {
  const sti = usePathname();
  const paaKontakt = sti?.endsWith("/kontakt") ?? false;
  const [synlig, setSynlig] = useState(true);

  useEffect(() => {
    const tjek = () => {
      const forbiToppen = window.scrollY > window.innerHeight * 0.6;
      const bund = document.querySelector(".tm-afslutning, .tm-footer");
      const vedBunden = bund ? bund.getBoundingClientRect().top < window.innerHeight - 80 : false;
      setSynlig(forbiToppen && !vedBunden);
    };
    tjek();
    window.addEventListener("scroll", tjek, { passive: true });
    return () => window.removeEventListener("scroll", tjek);
  }, [sti]);

  const skjult = paaKontakt || !synlig;
  return (
    <DemoRing
      telefon={telefon}
      className={skjult ? "tm-ringknap tm-ringknap-skjult" : "tm-ringknap"}
      tekst={`Ring ${telefon}`}
    />
  );
}
