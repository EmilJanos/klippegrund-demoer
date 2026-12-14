import GavekortFormular from "@/components/restaurant/GavekortFormular";
import Medie from "@/components/restaurant/Medie";
import { menuer } from "@/lib/restaurant";

export const metadata = { title: "Gavekort" };

export default function Gavekort() {
  const kort = [
    ...[...menuer].reverse().map((menu) => ({
      navn: `${menu.navn} for to`,
      tekst: `${menu.serveringer} serveringer til hver.`,
      pris: menu.pris * 2,
    })),
    { navn: "Valgfrit beløb", tekst: "Et bidrag til en aften på Saltgade.", pris: null },
  ];

  return (
    <main id="indhold" data-side="gavekort">
      <header className="sl-gaveintro">
        <div><h1>Giv en <em>aften</em></h1><p>Et bord til to eller et beløb, du selv vælger.</p></div>
        <div className="sl-figur sl-form-serviet" data-vis>
          <Medie foto="gavekort.jpg" alt="Et trykt gavekort på en foldet linnedserviet" />
        </div>
      </header>
      <section className="sl-gavekort" aria-label="Vælg gavekort">
        {kort.map(({ navn, tekst, pris }) => (
          <article className="sl-kort" key={navn}>
            <h2>{navn}</h2><p>{tekst}</p>
            {pris !== null && <p className="sl-pris">{pris.toLocaleString("da-DK")} kr.</p>}
            <GavekortFormular navn={navn} valgfrit={pris === null} />
          </article>
        ))}
      </section>
    </main>
  );
}
