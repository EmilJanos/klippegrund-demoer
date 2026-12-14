import Link from "next/link";
import DemoLink from "@/components/restaurant/DemoLink";
import { fotoSti } from "@/components/restaurant/Medie";
import { firma, menuPunkter, tider } from "@/lib/restaurant";

export default function Footer() {
  // Foto inde i bogstaverne, når bogstaver.jpg ligger klar (ellers kun omrids)
  const foto = fotoSti("bogstaver.jpg");
  return (
    <footer className="sl-footer">
      <div className="sl-footer-gitter">
        <div>
          <p className="sl-footer-titel">Find os</p>
          <p>{firma.adresse}</p>
          <p><DemoLink href={`tel:${firma.telefon.replace(/\s/g, "")}`}>{firma.telefon}</DemoLink><br /><DemoLink href={`mailto:${firma.mail}`}>{firma.mail}</DemoLink></p>
        </div>
        <div>
          <p className="sl-footer-titel">Åbent</p>
          {tider.filter((t) => t.tid !== "Lukket").map((t) => (
            <p key={t.dag}>{t.dag}<br /><span>{t.tid}</span></p>
          ))}
        </div>
        <nav aria-label="Sidefod">
          <p className="sl-footer-titel">Siden</p>
          {menuPunkter.map((m) => <Link key={m.href} href={m.href}>{m.tekst}</Link>)}
          <Link href="/restaurant/bord">Book bord</Link>
        </nav>
      </div>
      <div className={`sl-footer-ord${foto ? " har-foto" : ""}`} aria-hidden="true" style={foto ? { backgroundImage: `url(${foto})` } : undefined}>{firma.navn}</div>
      <p className="sl-footer-lille">Smiley: elite (demo) · Ingen cookies · Demo lavet af <a href="https://klippegrund.dk" rel="noopener">Klippegrund Digital</a></p>
    </footer>
  );
}
