import Medie from "@/components/restaurant/Medie";
import Tekst from "@/components/restaurant/Tekst";
import { historie, osTo } from "@/lib/restaurant";

export const metadata = { title: "Os to" };

export default function OsTo() {
  return (
    <main id="indhold" data-side="os-to">
      {/* Hero (Emil 14. dec.): hele holdet ved bordet i fuld bredde, med overskriften lagt ovenpå */}
      <header className="sl-hold-hero">
        <Medie foto="holdet.jpg" alt="Holdet bag Saltlys spiser sammen før service" prioritet />
        <h1><Tekst t={osTo.overskrift} /></h1>
      </header>
      <section className="sl-intro sl-hold-tekst" aria-label="Holdet bag Saltlys">
        <h2>Alle omkring <em>bordet</em></h2>
        <p>Kokke, tjenere og opvaskere. Vi er en tæt kerne, næsten en familie. Før service spiser vi sammen og får vendt dagen. Den omsorg tager vi med, når vi dækker op til jer.</p>
      </section>
      <div className="sl-portraet">
        <Medie foto="os-to/vaerter.jpg" alt="Mai og Jonas smager på sauce og vin ved vinduet" />
      </div>
      <section className="sl-spalter" aria-label="Vores historie">
        <div>
          <h2>Fra Hanoi til Saltgade</h2>
          {historie.map((afsnit) => <p key={afsnit}>{afsnit}</p>)}
        </div>
        <div>
          <div className="sl-figur sl-form-broed" data-vis>
            <Medie foto="koekken.jpg" video="koekken.mp4" alt="Mai skærer surdejsbrød ved køkkenbordet" />
          </div>
          <blockquote><p>“Jeg gemmer altid den første skive brød til den, der kommer forbi køkkenet.”</p><cite>Mai</cite></blockquote>
          <blockquote><p>“Jeg kan bedst lide lyden herinde, når snakken går, og ingen har travlt med at gå hjem.”</p><cite>Jonas</cite></blockquote>
        </div>
      </section>
    </main>
  );
}
