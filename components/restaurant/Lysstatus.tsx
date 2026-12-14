"use client";

import { useSyncExternalStore } from "react";
import { tider } from "@/lib/restaurant";

// "Lyset er tændt": navnet bruges som åbent/lukket-skilt (design-council, Ingels 12. dec.).
// Regnes ud fra åbningstiderne i dansk tid. Uden JavaScript vises kun "Restaurant · Aarhus".
const dagNavne = ["søndag", "mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag"];
const minutter = (t: string) => {
  const [h, m] = t.split(".").map(Number);
  return h * 60 + m;
};

function beregn(): string {
  const dele = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Copenhagen", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const v = (type: string) => dele.find((d) => d.type === type)?.value ?? "";
  const dag = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(v("weekday"));
  const nu = Number(v("hour")) * 60 + Number(v("minute"));
  const aabent = (d: number) => tider.find((t) => t.dage.includes(d) && t.tid !== "Lukket");

  const idag = aabent(dag);
  if (idag) {
    const [fra, til] = idag.tid.split("-").map(minutter);
    const sidst = minutter(idag.sidst.replace(/\D*(\d+\.\d+).*/, "$1"));
    if (nu >= fra && nu < sidst) return `1|Lyset er tændt · ${idag.sidst.toLowerCase()}`;
    if (nu >= sidst && nu < til) return `1|Lyset er tændt til kl. ${idag.tid.split("-")[1]}`;
    if (nu < fra) return `0|Vi tænder lyset i dag kl. ${idag.tid.split("-")[0]}`;
  }
  for (let i = 1; i <= 7; i++) {
    const d = (dag + i) % 7;
    const t = aabent(d);
    if (t) return `0|Vi tænder lyset ${i === 1 ? "i morgen" : dagNavne[d]} kl. ${t.tid.split("-")[0]}`;
  }
  return "0|Restaurant · Aarhus";
}

const abonner = (kald: () => void) => {
  const id = window.setInterval(kald, 60_000);
  return () => window.clearInterval(id);
};

export default function Lysstatus() {
  const status = useSyncExternalStore(abonner, beregn, () => null);
  if (!status) return <>Restaurant <i>·</i> Aarhus</>;
  const [taendt, tekst] = status.split("|");
  return (
    <span className={`sl-lys${taendt === "1" ? " er-taendt" : ""}`}>
      <span className="sl-lys-flamme" aria-hidden="true" />
      {tekst}
    </span>
  );
}
