"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// [data-vis] glider frem, når det kommer til syne. Headeren får baggrund, når siden er rullet.
// Alt er synligt uden JavaScript og står stille ved "mindre bevægelse".
export default function Effekter() {
  const sti = usePathname();
  useEffect(() => {
    const rolig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vis = Array.from(document.querySelectorAll<HTMLElement>(".sl [data-vis]"));
    let io: IntersectionObserver | null = null;
    if (rolig || !("IntersectionObserver" in window)) vis.forEach((el) => el.classList.add("er-synlig"));
    else {
      io = new IntersectionObserver(
        (poster) =>
          poster.forEach((p) => {
            if (!p.isIntersecting) return;
            p.target.classList.add("er-synlig");
            io?.unobserve(p.target);
          }),
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
      );
      vis.forEach((el) => io?.observe(el));
    }
    // Dagens åbningstid markeres med "I dag"
    // Samme danske ugedag som "Lyset er tændt", så de to aldrig er uenige
    const dagKort = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Copenhagen", weekday: "short" }).format(new Date());
    const idag = String(["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(dagKort));
    // Mindre bevægelse: videoerne står stille på deres startbillede
    if (rolig) document.querySelectorAll<HTMLVideoElement>(".sl video").forEach((v) => { v.autoplay = false; v.pause(); });
    document.querySelectorAll<HTMLElement>(".sl [data-dage]").forEach((r) =>
      r.classList.toggle("er-idag", (r.dataset.dage ?? "").split(",").includes(idag)),
    );

    const header = document.querySelector<HTMLElement>(".sl-header");
    const sl = document.querySelector<HTMLElement>(".sl");
    const rul = () => {
      header?.classList.toggle("er-rullet", window.scrollY > 16);
      // Den faste bookingknap på mobil kommer først frem, når heroens egne knapper er rullet væk
      sl?.classList.toggle("forbi-hero", !document.querySelector(".sl-hero") || window.scrollY > window.innerHeight * 0.6);
    };
    window.addEventListener("scroll", rul, { passive: true });
    rul();
    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", rul);
    };
  }, [sti]);
  return null;
}
