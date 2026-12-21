"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

// Telefon og mail i demoen er Klippegrunds egne (Emil 21. dec., som i Egebyg og Prisme). Et tryk viser først en
// kort besked om, at Saltlys er fiktiv, og at man får fat i Emil fra Klippegrund Digital. Derfra kan man ringe eller skrive.
type Props = { href: string; children: React.ReactNode };

export default function DemoLink({ href, children }: Props) {
  const [vis, setVis] = useState(false);
  const erMail = href.startsWith("mailto:");
  const link = erMail ? href : `tel:+45${href.replace(/^tel:/, "").replace(/\s/g, "")}`;
  const nummer = href.replace(/^tel:/, "").replace(/(\d{2})(?=\d)/g, "$1 ");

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
        href={link}
        onClick={(e) => {
          e.preventDefault();
          setVis(true);
        }}
      >
        {children}
      </a>
      {vis &&
        createPortal(
        <div className="sl-toast sl-toast-demo" role="status">
          <span>
            {erMail
              ? "Det her er en demo, og Saltlys findes ikke. Skriver du, går mailen til Emil fra Klippegrund Digital, som har lavet siden."
              : "Det her er en demo, og Saltlys findes ikke. Ringer du, taler du med Emil fra Klippegrund Digital, som har lavet siden."}
          </span>
          <span className="sl-toast-knapper">
            <a href={link} className="sl-knap" onClick={() => setVis(false)}>
              {erMail ? "Skriv til Emil" : `Ring ${nummer}`}
            </a>
            <button type="button" className="sl-toast-luk" onClick={() => setVis(false)}>Luk</button>
          </span>
        </div>,
          // Uden for sidefoden, så beskeden ikke arver dens gennemsigtighed
          document.querySelector(".sl") ?? document.body,
        )}
    </>
  );
}
