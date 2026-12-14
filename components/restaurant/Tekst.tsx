// Ord i *stjerner* bliver til kursiv i chili-rød.
export default function Tekst({ t }: { t: string }) {
  return (
    <>
      {t.split(/(\*[^*]+\*)/).map((del, i) =>
        del.startsWith("*") ? <em key={i}>{del.slice(1, -1)}</em> : <span key={i}>{del}</span>,
      )}
    </>
  );
}
