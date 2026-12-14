"use client";

import { useState } from "react";

// Telefon og mail i demoen: nummer og adresse er fiktive, så et tryk viser en demobesked i stedet for at ringe eller skrive.
type Props = { href: string; demoAnker?: `#${string}`; children: React.ReactNode };

export default function DemoLink({ href, demoAnker = "#indhold", children }: Props) {
  const [vis, setVis] = useState(false);
  return (
    <>
      <a
        href={href.startsWith("#") ? href : demoAnker}
        onClick={(e) => {
          e.preventDefault();
          setVis(true);
          window.setTimeout(() => setVis(false), 3500);
        }}
      >
        {children}
      </a>
      {vis && (
        <span className="sl-toast" role="status">
          Dette er en demo. Saltlys findes ikke, så der ringes og skrives ikke.
        </span>
      )}
    </>
  );
}
