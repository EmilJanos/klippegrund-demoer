"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { demokvittering, tider } from "@/lib/restaurant";

// Emil 15. dec.: booking i trin (gæster, dato, tid, oplysninger), højst 6 gæster.
// Demo: fuldt booket til og med 6. januar 2027. Ledige aftener fra 7. januar til 5. februar,
// men nogle aftener er fuldt bookede, og nogle tider er taget. Fast "tilfældighed" ud fra datoen,
// så server og browser viser det samme.
const FOERSTE = "2027-01-07";
const SIDSTE = "2027-02-05";
const MAANEDER = ["2026-12", "2027-01", "2027-02"];
const UGEDAGE = ["man", "tir", "ons", "tor", "fre", "lør", "søn"];

function tal(tekst: string) {
  let h = 7;
  for (const c of tekst) h = (h * 31 + c.charCodeAt(0)) % 1000;
  return h;
}

function aabningstid(dato: string) {
  const ugedag = new Date(dato + "T12:00:00Z").getUTCDay();
  return tider.find((t) => t.dage.includes(ugedag) && t.sidst);
}

function minutter(tid: string) {
  const [timer, min] = tid.split(".").map(Number);
  return timer * 60 + min;
}

function bordtider(dato: string) {
  const aabent = aabningstid(dato);
  if (!aabent) return [];
  const valg: { tid: string; ledig: boolean }[] = [];
  for (let min = minutter(aabent.tid.split("-")[0]); min <= minutter(aabent.sidst.replace("Sidste bord ", "")); min += 30) {
    const tid = `${Math.floor(min / 60)}.${String(min % 60).padStart(2, "0")}`;
    valg.push({ tid, ledig: tal(dato + tid) % 3 !== 0 });
  }
  return valg;
}

function status(dato: string): "lukket" | "booket" | "ledig" | "senere" {
  if (!aabningstid(dato)) return "lukket";
  if (dato < FOERSTE) return "booket";
  if (dato > SIDSTE) return "senere";
  if (dato === FOERSTE) return "ledig";
  if (tal(dato) % 4 === 0 || !bordtider(dato).some((v) => v.ledig)) return "booket";
  return "ledig";
}

function dage(maaned: string) {
  const foerste = new Date(maaned + "-01T12:00:00Z");
  const tom = (foerste.getUTCDay() + 6) % 7;
  const antal = new Date(Date.UTC(foerste.getUTCFullYear(), foerste.getUTCMonth() + 1, 0)).getUTCDate();
  return [...Array(tom).fill(""), ...Array.from({ length: antal }, (_, i) => `${maaned}-${String(i + 1).padStart(2, "0")}`)];
}

const langDato = (dato: string) =>
  new Date(dato + "T12:00:00Z").toLocaleDateString("da-DK", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const maanedNavn = (maaned: string) =>
  new Date(maaned + "-01T12:00:00Z").toLocaleDateString("da-DK", { month: "long", year: "numeric", timeZone: "UTC" });

export default function BordFormular() {
  const [trin, setTrin] = useState(1);
  const [gaester, setGaester] = useState(0);
  const [maaned, setMaaned] = useState(1);
  const [dato, setDato] = useState("");
  const [tid, setTid] = useState("");
  const [svar, setSvar] = useState("");
  const overskrift = useRef<HTMLDivElement>(null);
  const foersteGang = useRef(true);

  // Fokus følger med til det nye trin, så tastatur og skærmlæser ikke bliver efterladt (ui-ux-pro-max: focus-management)
  useEffect(() => {
    if (foersteGang.current) { foersteGang.current = false; return; }
    overskrift.current?.focus({ preventScroll: true });
  }, [trin]);

  const trinliste = [
    gaester ? `${gaester} ${gaester === 1 ? "gæst" : "gæster"}` : "Antal gæster",
    dato ? langDato(dato) : "Dato",
    tid ? `Kl. ${tid}` : "Tidspunkt",
    "Dine oplysninger",
  ];

  function indsend(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSvar(demokvittering);
  }

  return (
    <form className="sl-formular sl-formular-moerk sl-booking" method="dialog" onSubmit={indsend}>
      <ol className="sl-trin">
        {trinliste.map((navn, i) => (
          <li key={i} aria-current={trin === i + 1 ? "step" : undefined}>
            <button type="button" disabled={i + 1 >= trin} onClick={() => { setTrin(i + 1); setSvar(""); }}>
              <span>0{i + 1}</span>{navn}
            </button>
          </li>
        ))}
      </ol>

      <div ref={overskrift} tabIndex={-1} className="sl-trinindhold" key={trin}>
      {trin === 1 && (
        <fieldset>
          <legend>Hvor mange bliver I?</legend>
          <div className="sl-gitter sl-gitter-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <button type="button" key={n} aria-pressed={gaester === n}
                onClick={() => { setGaester(n); setTrin(2); }}>{n}</button>
            ))}
          </div>
        </fieldset>
      )}

      {trin === 2 && (
        <fieldset>
          <legend>Vælg dato</legend>
          <div className="sl-kalenderhoved">
            <button type="button" aria-label="Forrige måned" disabled={maaned === 0} onClick={() => setMaaned(maaned - 1)}>‹</button>
            <strong>{maanedNavn(MAANEDER[maaned])}</strong>
            <button type="button" aria-label="Næste måned" disabled={maaned === MAANEDER.length - 1} onClick={() => setMaaned(maaned + 1)}>›</button>
          </div>
          <div className="sl-gitter sl-gitter-7">
            {UGEDAGE.map((d) => <span key={d} className="sl-ugedag">{d}</span>)}
            {dage(MAANEDER[maaned]).map((d, i) => {
              if (!d) return <span key={i} />;
              const s = status(d);
              return (
                <button type="button" key={d} data-status={s} disabled={s !== "ledig"} aria-pressed={dato === d}
                  aria-label={`${langDato(d)}${s === "booket" ? ", fuldt booket" : s === "ledig" ? "" : ", kan ikke bookes"}`}
                  onClick={() => { setDato(d); setTid(""); setTrin(3); }}>{Number(d.slice(8))}</button>
              );
            })}
          </div>
          <p className="sl-forklaring"><span data-status="ledig" /> Ledige borde <span data-status="booket" /> Fuldt booket</p>
        </fieldset>
      )}

      {trin === 3 && (
        <fieldset>
          <legend>Vælg tidspunkt</legend>
          <div className="sl-gitter sl-gitter-4">
            {bordtider(dato).map((v) => (
              <button type="button" key={v.tid} disabled={!v.ledig} aria-pressed={tid === v.tid}
                aria-label={v.ledig ? `Kl. ${v.tid}` : `Kl. ${v.tid}, optaget`}
                onClick={() => { setTid(v.tid); setTrin(4); }}>{v.tid}</button>
            ))}
          </div>
        </fieldset>
      )}

      {trin === 4 && (
        <>
          <p className="sl-opsummering">{trinliste[0]}, {trinliste[1]}, kl. {tid}</p>
          <label>Navn<input autoComplete="name" required /></label>
          <div className="sl-feltpar">
            <label>Mail<input type="email" autoComplete="email" required /></label>
            <label>Telefon<input type="tel" autoComplete="tel" required /></label>
          </div>
          <label>Allergier eller andre ønsker (valgfrit)<textarea rows={3} placeholder="Fx nøddeallergi, fødselsdag eller barnestol" /></label>
          <button className="sl-knap" type="submit">Book bord</button>
          <p role="status">{svar}</p>
        </>
      )}
      </div>
      <noscript><p>Aktivér JavaScript for at prøve bordbestillingen.</p></noscript>
    </form>
  );
}
