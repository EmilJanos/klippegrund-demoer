"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import { demokvittering, tider } from "@/lib/restaurant";

const danskUr = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Copenhagen", year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

function nu() {
  return danskUr.format(new Date()).replace(" ", "T");
}

function lytTilUret(opdater: () => void) {
  const ur = window.setInterval(opdater, 30_000);
  return () => window.clearInterval(ur);
}

function minutter(tid: string) {
  const [timer, min] = tid.split(".").map(Number);
  return timer * 60 + min;
}

// Demo (Emil 14. dec.): stedet er fuldt booket otte uger frem.
// Emil 15. dec.: kun åbne aftener kan vælges, og den første ledige er valgt på forhånd.
function ledigeDatoer(nuTid: string) {
  if (!nuTid) return [];
  const dag = new Date(nuTid.slice(0, 10) + "T12:00:00Z");
  dag.setUTCDate(dag.getUTCDate() + 56);
  const datoer: { vaerdi: string; tekst: string }[] = [];
  while (datoer.length < 32) {
    if (tider.some((t) => t.sidst && t.dage.includes(dag.getUTCDay()))) {
      datoer.push({
        vaerdi: dag.toISOString().slice(0, 10),
        tekst: dag.toLocaleDateString("da-DK", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }),
      });
    }
    dag.setUTCDate(dag.getUTCDate() + 1);
  }
  return datoer;
}

function bordtider(dato: string, datoer: { vaerdi: string }[]) {
  if (!datoer.some((d) => d.vaerdi === dato)) return { valg: [], besked: "Vælg en dato." };
  const ugedag = new Date(dato + "T12:00:00Z").getUTCDay();
  const aabent = tider.find((t) => t.dage.includes(ugedag));
  if (!aabent?.sidst) return { valg: [], besked: "Den dag holder vi lukket. Vi dækker op onsdag til lørdag." };

  const start = minutter(aabent.tid.split("-")[0]);
  const slut = minutter(aabent.sidst.replace("Sidste bord ", ""));
  const valg: string[] = [];
  for (let min = start; min <= slut; min += 30) {
    valg.push([Math.floor(min / 60), min % 60].map((n) => String(n).padStart(2, "0")).join(":"));
  }
  return { valg, besked: "" };
}

export default function BordFormular() {
  const nuTid = useSyncExternalStore(lytTilUret, nu, () => "");
  const datoer = ledigeDatoer(nuTid);
  const [valgtDato, setDato] = useState("");
  const dato = valgtDato || datoer[0]?.vaerdi || "";
  const [tid, setTid] = useState("");
  const [svar, setSvar] = useState("");
  const { valg, besked } = bordtider(dato, datoer);
  const ledigTid = valg.includes(tid) ? tid : "";

  function indsend(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const aktuelle = bordtider(dato, ledigeDatoer(nu()));
    setSvar(aktuelle.valg.includes(tid) ? demokvittering : aktuelle.besked || "Vælg et nyt klokkeslæt.");
  }

  return (
    <form className="sl-formular sl-formular-moerk" method="dialog" onSubmit={indsend} onChange={() => setSvar("")}>
      <div className="sl-feltpar">
        <label>Dato<select required value={dato}
          onChange={(e) => { setDato(e.target.value); setTid(""); }}>
          {datoer.map((d) => <option key={d.vaerdi} value={d.vaerdi}>{d.tekst}</option>)}
        </select></label>
        <label>Klokkeslæt<select required disabled={!valg.length} value={ledigTid}
          onChange={(e) => setTid(e.target.value)} aria-describedby="bord-tid">
          <option value="">Vælg tid</option>
          {valg.map((v) => <option key={v} value={v}>{v.replace(":", ".")}</option>)}
        </select></label>
      </div>
      <p id="bord-tid" role="status">{besked}</p>
      <label>Antal gæster<select defaultValue="2" required>
        {Array.from({ length: 8 }, (_, i) => <option key={i + 1}>{i + 1}</option>)}
      </select></label>
      <label>Navn<input autoComplete="name" required /></label>
      <div className="sl-feltpar">
        <label>Mail<input type="email" autoComplete="email" required /></label>
        <label>Telefon<input type="tel" autoComplete="tel" required /></label>
      </div>
      <label>Allergier (valgfrit)<textarea rows={3} /></label>
      <noscript><p>Aktivér JavaScript for at vælge bordtid og se demokvitteringen.</p></noscript>
      <button className="sl-knap" type="submit" disabled={!ledigTid}>Book bord</button>
      <p role="status">{svar}</p>
    </form>
  );
}
