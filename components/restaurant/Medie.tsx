import fs from "node:fs";
import path from "node:path";
import Filmvalg from "./Filmvalg";

// Fotos og videoer fra public/restaurant/billeder. Mangler en fil endnu (Emils Gemini-fotos),
// vises en farveflade med filnavnet, så layoutet kan ses imens. En .webp bruges før .jpg.
const mappe = path.join(process.cwd(), "public", "restaurant", "billeder");
const findes = (fil: string) => fs.existsSync(path.join(mappe, fil));

export function fotoSti(fil: string): string | null {
  const webp = fil.replace(/\.(jpe?g|png)$/i, ".webp");
  if (findes(webp)) return `/restaurant/billeder/${webp}`;
  if (findes(fil)) return `/restaurant/billeder/${fil}`;
  return null;
}

type Props = { foto: string; video?: string; alt: string; prioritet?: boolean };

export default function Medie({ foto, video, alt, prioritet }: Props) {
  const src = fotoSti(foto);
  const stille = src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="sl-medie" src={src} alt={alt} loading={prioritet ? "eager" : "lazy"} fetchPriority={prioritet ? "high" : undefined} decoding={prioritet ? "sync" : "async"} />
  ) : (
    <div className="sl-medie sl-ph" role="img" aria-label={alt}><span>{video ?? foto}</span></div>
  );
  if (video && findes(video)) {
    return (
      <Filmvalg foto={stille}>
        <video className="sl-medie" src={`/restaurant/billeder/${video}`} poster={src ?? undefined}
          autoPlay muted loop playsInline preload={prioritet ? "auto" : "metadata"} aria-label={alt} />
      </Filmvalg>
    );
  }
  return stille;
}
