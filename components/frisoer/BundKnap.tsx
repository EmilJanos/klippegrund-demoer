"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Den faste "Book tid"-knap nederst på mobil. Den glider først frem, når heroens egne knapper er rullet væk,
// og den gemmer sig ved afslutningsfeltet og sidefoden, hvor der står en bookingknap i forvejen
// (design council 21. dec.: "Book tid" stod to gange på samme skærm). Uden JavaScript står den der hele tiden.
export default function BundKnap() {
  const sti = usePathname();
  const [synlig, setSynlig] = useState(true);

  useEffect(() => {
    const tjek = () => {
      const heroKnapper = document.querySelector(".fr-hero .fr-knapper");
      const forbiToppen = heroKnapper ? heroKnapper.getBoundingClientRect().bottom < 0 : window.scrollY > window.innerHeight * 0.6;
      const bund = document.querySelector(".fr-cta, .fr-footer");
      const vedBunden = bund ? bund.getBoundingClientRect().top < window.innerHeight - 80 : false;
      setSynlig(forbiToppen && !vedBunden);
    };
    tjek();
    window.addEventListener("scroll", tjek, { passive: true });
    window.addEventListener("resize", tjek);
    return () => {
      window.removeEventListener("scroll", tjek);
      window.removeEventListener("resize", tjek);
    };
  }, [sti]);

  return (
    <Link href="/frisoer/book" className={synlig ? "fr-knap fr-bundknap" : "fr-knap fr-bundknap fr-bundknap-skjult"} tabIndex={synlig ? undefined : -1} aria-hidden={synlig ? undefined : true}>
      Book tid
    </Link>
  );
}
