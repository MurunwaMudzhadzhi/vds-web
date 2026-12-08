import { useState } from "react";

// Put each official logo in public/partners/ using these file names.
// Until a file exists, the organisation's name is shown instead.
const PARTNERS = [
  { name: "Department of Labour", logo: "/partners/labour.png" },
  { name: "SASSETA", logo: "/partners/sasseta.png" },
  { name: "Gauteng TVET", logo: "/partners/gauteng-tvet.png" },
  { name: "Community Dev Foundation", logo: "/partners/community-dev.png" },
  { name: "SETA South Africa", logo: "/partners/seta.png" },
];

function PartnerLogo({ name, logo }: (typeof PARTNERS)[number]) {
  const [missing, setMissing] = useState(false);

  if (missing) {
    return <span className="text-xl font-display font-bold text-muted-foreground whitespace-nowrap">{name}</span>;
  }
  // White tile so logos keep their real colours in dark mode too.
  return (
    <span className="bg-white rounded-xl px-5 py-3 flex items-center">
      <img src={logo} alt={name} onError={() => setMissing(true)} className="h-14 w-auto max-w-[220px] object-contain" />
    </span>
  );
}

export function Partners() {
  // Two identical halves make the loop seamless.
  const half = [...PARTNERS, ...PARTNERS];

  return (
    <div className="partners-marquee overflow-hidden">
      <div className="partners-track flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex items-center gap-16 pr-16">
            {half.map((partner, i) => (
              <li key={i} aria-hidden={i >= PARTNERS.length}>
                <PartnerLogo {...partner} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
