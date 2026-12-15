"use client";

import { useState, type ReactNode } from "react";

// Emil 15. dec.: Book bord åbner med en hel side velkomst (billede, navn, én knap), som hos Substans.
// Knappen åbner bookingen nedenunder. Uden JavaScript vises bookingen direkte.
type Props = { billede: ReactNode; navn: string; tekst: string; children: ReactNode };

export default function BookingVelkomst({ billede, navn, tekst, children }: Props) {
  const [aaben, setAaben] = useState(false);
  return (
    <>
    <div className="sl-trinindhold" hidden={!aaben}>{children}</div>
    {!aaben && <section className="sl-velkomst" aria-label="Velkommen">
      {billede}
      <div className="sl-velkomst-indhold">
        <p className="sl-velkomst-navn">{navn}</p>
        <p>{tekst}</p>
        <button type="button" className="sl-knap" onClick={() => { setAaben(true); window.scrollTo({ top: 0 }); }}>
          Reserver et bord
        </button>
      </div>
    </section>}
    </>
  );
}
