import Link from "next/link";
import Medie from "@/components/restaurant/Medie";
import Tekst from "@/components/restaurant/Tekst";
import Lysstatus from "@/components/restaurant/Lysstatus";
import { aerlig, aftensMenu, firma, forsideRetter, hero, menuer, osTo, tider } from "@/lib/restaurant";

const kr = (n: number) => n.toLocaleString("da-DK");
const romertal = ["i", "ii", "iii", "iv"];

// Forside v4 (12. dec.): billederne bærer siden. Få, store greb og meget luft, som referencerne
// (Falsled Kro, Graziano, Silberbauers). Én signaturform (Årringen), resten er rene billedflader.
export default function Forside() {
  const [saltlys, lille] = menuer;
  return (
    <main id="indhold">
      {/* 1. Video i fuld skærm med overskriften nede i venstre hjørne */}
      <section className="sl-hero">
        <div className="sl-hero-medie">
          <Medie foto="hero.jpg" video="hero.mp4" alt="Tjeneren flamberer husets banana split ved bordet" prioritet />
        </div>
        <div className="sl-hero-indhold">
          <p className="sl-hero-over"><Lysstatus /></p>
          <h1>
            {hero.linjer.map((l, i) => (
              <span key={i} className="sl-linje">
                <span style={{ animationDelay: `${0.25 + i * 0.14}s` }}><Tekst t={l} /></span>
              </span>
            ))}
          </h1>
          <div className="sl-hero-fod">
            <p>{hero.tekst}</p>
            <Link href="/restaurant/bord" className="sl-knap sl-knap-lys">Book bord</Link>
          </div>
        </div>
      </section>

      {/* 2. Velkomst: ét roligt citat med god plads omkring */}
      <section className="sl-intro">
        <p className="sl-overlinje" data-vis>Velkommen</p>
        <blockquote data-vis>{aerlig}</blockquote>
        <p className="sl-signatur" data-vis>Mai &amp; Jonas</p>
      </section>

      {/* 3. Stedet: et skævt magasinopslag med to billeder */}
      <section className="sl-opslag">
        <figure className="sl-opslag-stor" data-vis="gardin">
          <div className="sl-ramme-billede"><Medie foto="spiserum.jpg" alt="Det lille spiserum med stearinlys og murstensvæg" /></div>
        </figure>
        <div className="sl-opslag-side">
          <figure className="sl-opslag-lille" data-vis="gardin">
            <div className="sl-ramme-billede"><Medie foto="facade.jpg" alt="Facaden på Saltgade en regnvåd aften" /></div>
          </figure>
          <div className="sl-opslag-tekst" data-vis>
            <p className="sl-overlinje">Stedet</p>
            <h2>En gammel købmands&shy;butik på <em>Saltgade</em></h2>
            <p>Vinduer mod brostenene og plads til {firma.pladser} gæster. I den gamle købmandsbutik er der altid tid til en snak, et glas og en skefuld sovs mere.</p>
          </div>
        </div>
      </section>

      {/* 4. Menukortet, som det ligger på bordet, ved siden af en video i østersskallen */}
      <section className="sl-menukort">
        <div className="sl-menukort-video" data-vis>
          <div className="sl-oesters"><Medie foto="menukort-and.jpg" video="haand-and.mp4" alt="Andebryst med sprødt skind, rødkål, brunede kartofler, blank sky og kirsebær" /></div>
          <p>Husets andebryst med sprødt skind, rødkål, brunede kartofler og blank sky. En af vores to signaturretter.</p>
        </div>
        <article className="sl-kort" data-vis aria-labelledby="sl-kort-titel">
          <p className="sl-kort-top">{firma.navn} <i>·</i> December 2026</p>
          <h2 id="sl-kort-titel">Månedens menu</h2>
          <ol>
            {aftensMenu.map((r) => (
              <li key={r.ret}><span>{r.ret}</span>{r.tilbehoer}</li>
            ))}
          </ol>
          <dl>
            <div><dt>{saltlys.navn}, {saltlys.serveringer} serveringer</dt><dd>{kr(saltlys.pris)}</dd></div>
            <div><dt>{lille.navn}, {lille.serveringer} serveringer</dt><dd>{kr(lille.pris)}</dd></div>
            <div className="sl-kort-lille"><dt>Vinmenu {kr(saltlys.vin)} <i>·</i> Juicemenu {kr(saltlys.juice)}</dt></div>
          </dl>
          <Link href="/restaurant/menu" className="sl-pil">Se hele menuen</Link>
        </article>
      </section>

      {/* 5. Fire retter i en forskudt række */}
      <section className="sl-retter">
        <header data-vis>
          <p className="sl-overlinje">Fra køkkenet</p>
          <h2>Havet, haven, marken <em>og det søde</em></h2>
        </header>
        <ol>
          {forsideRetter.map((r, i) => (
            <li key={r.gruppe} data-vis>
              {/* Hele kortet er et link, så hover-zoomet lover noget, der også sker (Norman) */}
              <Link href={`/restaurant/menu#${r.id}`} className="sl-ret-link">
                <div className={`sl-ramme-billede sl-form-${r.form}`}><Medie foto={r.foto} alt={r.alt} /></div>
                <p className="sl-ret-gruppe"><span>{romertal[i]}</span> {r.gruppe}</p>
                <h3>{r.navn}</h3>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* 6. Os to: billede i fuld bredde med teksten lagt ovenpå */}
      <section className="sl-ostoo">
        <div className="sl-ostoo-foto"><Medie foto="vaerter.jpg" alt="Mai og Jonas smager på sauce og vin ved vinduet" /></div>
        <div className="sl-ostoo-tekst" data-vis>
          <p className="sl-overlinje">Os to</p>
          <h2><Tekst t={osTo.overskrift} /></h2>
          {osTo.tekst.map((t) => <p key={t}>{t}</p>)}
          <Link href="/restaurant/os-to" className="sl-pil">Læs vores historie</Link>
        </div>
      </section>

      {/* 7. Book bord og åbningstider */}
      <section className="sl-bord">
        <figure className="sl-bord-foto" data-vis="gardin">
          <div className="sl-ramme-billede"><Medie foto="kom-sulten.jpg" alt="Et bord dækket til to med stearinlys, surdejsbrød og pisket smør, lige før gæsterne kommer" /></div>
        </figure>
        <div className="sl-bord-tekst">
          <p className="sl-overlinje" data-vis>Book bord</p>
          <h2 data-vis>Kom <em>sulten</em></h2>
          <p data-vis>{firma.pladser} pladser og borde til op til 6 personer. Er I flere, så skriv til os, så ser vi, om vi kan finde plads til jer.</p>
          <table data-vis>
            <tbody>
              {tider.map((t) => (
                <tr key={t.dag} data-dage={t.dage.join(",")} className={t.tid === "Lukket" ? "er-lukket" : undefined}>
                  <th scope="row">{t.dag}</th>
                  <td>{t.tid}<small>{t.sidst}</small></td>
                </tr>
              ))}
            </tbody>
          </table>
          <Link href="/restaurant/bord" className="sl-knap" data-vis>Find et bord</Link>
        </div>
      </section>
    </main>
  );
}
