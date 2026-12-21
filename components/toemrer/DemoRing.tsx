"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Ikon from "./Ikon";

// Telefon- og mailknap. Nummer og mail er Klippegrunds egne (Emil 21. dec.). Et tryk viser først en kort
// besked om, at firmaet er fiktivt, og at man får fat i Emil fra Klippegrund Digital. Derfra kan man ringe eller skrive.
export default function DemoRing({
  telefon,
  mail,
  className,
  tekst,
}: {
  telefon?: string;
  mail?: string;
  className?: string;
  tekst?: string;
}) {
  const [vis, setVis] = useState(false);
  const erMail = Boolean(mail);
  const vaerdi = mail ?? telefon ?? "";
  const tel = erMail ? `mailto:${vaerdi}` : `tel:+45${vaerdi.replace(/\s/g, "")}`;

  useEffect(() => {
    if (!vis) return;
    const luk = (e: KeyboardEvent) => e.key === "Escape" && setVis(false);
    const tid = window.setTimeout(() => setVis(false), 12000);
    window.addEventListener("keydown", luk);
    return () => {
      window.clearTimeout(tid);
      window.removeEventListener("keydown", luk);
    };
  }, [vis]);

  return (
    <>
      <a
        href={tel}
        className={className}
        onClick={(e) => {
          e.preventDefault();
          setVis(true);
        }}
      >
        <Ikon navn={erMail ? "mail" : "telefon"} size={17} />
        <span>{tekst ?? vaerdi}</span>
      </a>
      {vis &&
        createPortal(
        <div className="tm-toast tm" role="status">
          <p>
            {erMail
              ? "Det her er en demo, og firmaet findes ikke. Skriver du, går mailen til Emil fra Klippegrund Digital, som har lavet siden."
              : "Det her er en demo, og firmaet findes ikke. Ringer du, taler du med Emil fra Klippegrund Digital, som har lavet siden."}
          </p>
          <div className="tm-toast-knapper">
            <a href={tel} className="tm-toast-ring" onClick={() => setVis(false)}>
              <Ikon navn={erMail ? "mail" : "telefon"} size={16} />
              {erMail ? "Skriv til Emil" : `Ring ${vaerdi}`}
            </a>
            <button type="button" className="tm-toast-luk" onClick={() => setVis(false)}>
              Luk
            </button>
          </div>
        </div>,
          document.body,
        )}
    </>
  );
}
