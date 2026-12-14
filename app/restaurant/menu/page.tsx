import Link from "next/link";
import Medie from "@/components/restaurant/Medie";
import Tekst from "@/components/restaurant/Tekst";
import { menuer, menuside, retter } from "@/lib/restaurant";

export const metadata = { title: "Menu" };

export default function Menu() {
  return (
    <main id="indhold" data-side="menu">
      <header className="sl-intro sl-menuintro">
        <div>
          <p className="sl-overlinje">Menuen</p>
          <h1><Tekst t={menuside.titel} /></h1>
          <p>{menuside.intro}</p>
        </div>
        <div className="sl-figur sl-form-blomme" data-vis>
          <Medie foto="menu-blomme.jpg" alt="Oksetatar med æggeblomme, kapers, peberrod og perleløg" />
        </div>
      </header>

      <section className="sl-opslag" aria-label="Månedens menukort">
        {menuer.map((menu) => (
          <article className="sl-kort" key={menu.navn} data-vis>
            <p className="sl-kort-top">{menu.serveringer} serveringer</p>
            <h3>{menu.navn}</h3>
            <ol>
              {menu.retter.map((ret) => (
                <li key={ret.ret}><span>{ret.ret}</span>{ret.tilbehoer}</li>
              ))}
            </ol>
            <dl>
              <div><dt>Pr. gæst</dt><dd>{menu.pris} kr.</dd></div>
            </dl>
          </article>
        ))}
      </section>

      <div className="sl-retter">
        {retter.map((ret) => (
          <section id={ret.id} key={ret.id} aria-labelledby={`titel-${ret.id}`}>
            <figure data-vis="gardin">
              <div className="sl-ramme-billede">
                <Medie foto={ret.foto} alt={ret.alt} />
              </div>
              {ret.id === "det-soede" && (
                <div className="sl-ramme-billede sl-bruelee">
                  <Medie foto="menu-bruelee.jpg" alt="Crème brûlée med hindbær får sukkeret brændt ved bordet" />
                </div>
              )}
            </figure>
            <div className="sl-opslag-tekst">
              <p className="sl-overlinje">{ret.gruppe}</p>
              <h3 id={`titel-${ret.id}`}>{ret.navn}</h3>
              <p>{ret.tekst}</p>
            </div>
          </section>
        ))}
      </div>

      <div className="sl-menukort sl-drikke" role="region" aria-labelledby="drikke">
        <h2 id="drikke">Vin, øl og <em>juice</em></h2>
        <div className="sl-drikkepar">
          <section aria-labelledby="vinmenu">
            <div className="sl-figur sl-form-flaske" data-vis>
              <Medie foto="menu-vin.jpg" alt="Rubinrød naturvin i lyset fra vinduet" />
            </div>
            <h3 id="vinmenu">Vinmenu</h3>
            <div>{menuside.vin.map((linje) => <p key={linje}>{linje}</p>)}</div>
            <dl>{menuer.map((m) => <div key={m.navn}><dt>{m.navn}</dt><dd>{m.vin.toLocaleString("da-DK")} kr.</dd></div>)}</dl>
          </section>
          <section aria-labelledby="oelmenu">
            <div className="sl-figur sl-form-toende" data-vis>
              <Medie foto="menu-oel.jpg" alt="Et glas mørk juleøl ved vinduet" />
            </div>
            <h3 id="oelmenu">Ølmenu</h3>
            <p>{menuside.oel}</p>
            <dl>{menuer.map((m) => <div key={m.navn}><dt>{m.navn}</dt><dd>{m.oel.toLocaleString("da-DK")} kr.</dd></div>)}</dl>
          </section>
          <section aria-labelledby="juicemenu">
            <div className="sl-figur sl-form-vandglas" data-vis>
              <Medie foto="menu-juice.jpg" alt="Et glas friskpresset æblejuice på køkkenbordet" />
            </div>
            <h3 id="juicemenu">Juicemenu</h3>
            <p>Vi presser æbler og smager til med ribs. Du får et glas til hver servering.</p>
            <dl>{menuer.map((m) => <div key={m.navn}><dt>{m.navn}</dt><dd>{m.juice.toLocaleString("da-DK")} kr.</dd></div>)}</dl>
          </section>
        </div>
        <div className="sl-vand" aria-labelledby="vand">
          <h3 id="vand">Sodavand og vand</h3>
          <dl>{menuside.vand.map((v) => <div key={v.navn}><dt>{v.navn} <small>{v.tekst}</small></dt><dd>{v.pris} kr.</dd></div>)}</dl>
        </div>
      </div>

      <section className="sl-eftermad" aria-labelledby="eftermad">
        <div className="sl-figur sl-form-cognac" data-vis>
          <Medie foto="kaffe-avec.jpg" alt="Kaffe og cognac med flødeboller og karameller" />
        </div>
        <div>
          <h2 id="eftermad">Efter <em>maden</em></h2>
          <p>Bliv lidt endnu. Vi maler bønnerne til kaffen, Jonas skænker cognac, og vi sætter flødeboller og karameller på bordet.</p>
        </div>
      </section>

      <aside className="sl-intro" aria-label="Allergier">
        <p>{menuside.allergier}</p>
        <Link className="sl-knap" href="/restaurant/bord">Book bord</Link>
      </aside>
    </main>
  );
}
