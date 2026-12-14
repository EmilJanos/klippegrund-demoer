import { tider } from "@/lib/restaurant";

export default function Aabningstider() {
  return (
    <table className="sl-tider" aria-label="Åbningstider og sidste bord">
      <tbody>
        {tider.map((t) => (
          <tr key={t.dag} data-dage={t.dage.join(",")} className={t.tid === "Lukket" ? "er-lukket" : undefined}>
            <th scope="row">{t.dag}</th>
            <td>{t.tid}{t.sidst && <small>{t.sidst}</small>}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
