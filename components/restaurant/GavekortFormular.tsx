"use client";

import { useState } from "react";
import { demokvittering } from "@/lib/restaurant";

export default function GavekortFormular({ navn, valgfrit }: { navn: string; valgfrit: boolean }) {
  const [kvittering, setKvittering] = useState("");
  return (
    <details>
      <summary className="sl-knap" aria-label={`Bestil gavekort – ${navn}`}>Bestil gavekort</summary>
      <form className="sl-formular" method="dialog" aria-label={navn} onChange={() => setKvittering("")}
        onSubmit={(e) => { e.preventDefault(); setKvittering(demokvittering); }}>
        {valgfrit && <label>Beløb i kroner<input type="number" min="1" step="1" required /></label>}
        <label>Dit navn<input autoComplete="name" required /></label>
        <label>Din mail<input type="email" autoComplete="email" required /></label>
        <label>Modtagerens navn<input required /></label>
        <label>Hilsen (valgfrit)<textarea rows={3} /></label>
        <noscript><p>Aktivér JavaScript for at prøve bestillingen og se kvitteringen.</p></noscript>
        <button type="submit" className="sl-knap">Bekræft gavekort</button>
        <p role="status">{kvittering}</p>
      </form>
    </details>
  );
}
