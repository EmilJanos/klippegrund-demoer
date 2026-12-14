import Aabningstider from "@/components/restaurant/Aabningstider";
import DemoLink from "@/components/restaurant/DemoLink";
import Medie from "@/components/restaurant/Medie";
import { firma } from "@/lib/restaurant";

export const metadata = { title: "Kontakt" };

export default function Kontakt() {
  return (
    <main id="indhold" data-side="kontakt">
      <header className="sl-intro"><h1>Find <em>os</em></h1><p>Du finder den gamle købmandsbutik i Latinerkvarteret.</p></header>
      <div className="sl-spalter">
        <section>
          <h2>Adresse og kontakt</h2>
          <address>
            {firma.adresse}<br />
            <DemoLink href={`tel:${firma.telefon.replace(/\s/g, "")}`} demoAnker="#kontakt-demo">{firma.telefon}</DemoLink><br />
            <DemoLink href={`mailto:${firma.mail}`} demoAnker="#kontakt-demo">{firma.mail}</DemoLink>
          </address>
          <p id="kontakt-demo">Saltlys er fiktiv. Telefon og mail er med som en del af demoen.</p>
          <h2>Åbningstider</h2>
          <Aabningstider />
        </section>
        <section>
          <div className="sl-figur sl-form-lampe" data-vis>
            <Medie foto="facade-2.jpg" alt="Lys fra lampen over døren og et kig ind gennem ruden fra Saltgade" />
          </div>
          <h2>Find vej til os</h2>
          <p>Tag bussen til midtbyen, og gå det sidste stykke gennem Latinerkvarteret.</p>
          <p>Kommer du i bil, så parker i et af p-husene i midtbyen. Turen ad brostenene er en god start på aftenen.</p>
        </section>
      </div>
    </main>
  );
}
