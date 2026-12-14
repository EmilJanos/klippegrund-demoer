import Aabningstider from "@/components/restaurant/Aabningstider";
import BordFormular from "@/components/restaurant/BordFormular";
import DemoLink from "@/components/restaurant/DemoLink";
import Medie from "@/components/restaurant/Medie";
import { firma } from "@/lib/restaurant";

export const metadata = { title: "Book bord" };

export default function Bord() {
  return (
    <main id="indhold" data-side="bord">
      <header className="sl-intro">
        <h1>Book <em>bord</em></h1>
        <p>Vi dækker op onsdag til lørdag. Hvor mange bliver I?</p>
      </header>
      <div className="sl-spalter">
        <BordFormular />
        <aside>
          <div className="sl-figur sl-form-glas" data-vis>
            <Medie foto="skaenk.jpg" video="skaenk.mp4" alt="Jonas skænker vin i et bourgogneglas" />
          </div>
          <h2>Åbningstider</h2>
          <Aabningstider />
          <p>Over 8 personer: <DemoLink href={`mailto:${firma.mail}`} demoAnker="#bord-demo">skriv til os</DemoLink>.</p>
          <p id="bord-demo">Saltlys er en demo. Du kan prøve en bordbestilling her på siden.</p>
        </aside>
      </div>
    </main>
  );
}
