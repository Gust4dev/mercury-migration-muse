import { useState } from "react";
import boticario from "@/assets/logos/boticario.png";
import jaguar from "@/assets/logos/jaguar.png";
import mouragas from "@/assets/logos/mouragas.png";
import diskPopular from "@/assets/logos/disk-popular.png";
import drogariaMg from "@/assets/logos/drogaria-mg.png";
import hapvida from "@/assets/logos/hapvida.png";
import conectapro from "@/assets/logos/conectapro.png";
import multclean from "@/assets/logos/multclean.png";
import farmacias from "@/assets/logos/farmacias-associadas.png";
import fernandesGas from "@/assets/logos/fernandes-gas.jpg";
import grupoAtiva from "@/assets/logos/grupo-ativa.jpg";
import consigaz from "@/assets/logos/consigaz.png";
import artsuprema from "@/assets/logos/artsuprema.png";

const clients = [
  { name: "O Boticário", logo: boticario },
  { name: "Jaguar Auto Peças", logo: jaguar },
  { name: "Mouragas", logo: mouragas },
  { name: "Disk Gás Popular", logo: diskPopular },
  { name: "Drogaria Mato Grosso", logo: drogariaMg },
  { name: "Hapvida", logo: hapvida },
  { name: "Fernandes Gás", logo: fernandesGas },
  { name: "Grupo Ativa", logo: grupoAtiva },
  { name: "Consigaz", logo: consigaz },
  { name: "ArtSuprema", logo: artsuprema },
  { name: "ConectaPro", logo: conectapro },
  { name: "MultClean", logo: multclean },
  { name: "Farmácias Associadas", logo: farmacias },
];

type ClientLogo = { name: string; logo: string };

const LogoRow = ({ hidden = false, logos = clients, preserveOriginal = false }: { hidden?: boolean; logos?: ClientLogo[]; preserveOriginal?: boolean }) => (
  <div className="flex items-center gap-3 pr-3" aria-hidden={hidden || undefined}>
    {logos.map((client) => (
      <div key={`${client.name}-${hidden}`} className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-institutional-white sm:h-32 sm:w-32">
        <img
          src={client.logo}
          alt={hidden ? "" : client.name}
          aria-hidden={hidden || undefined}
          loading="lazy"
          decoding={preserveOriginal ? "async" : undefined}
          width={preserveOriginal ? 128 : undefined}
          height={preserveOriginal ? 128 : undefined}
          className={preserveOriginal ? "block h-full w-full object-contain object-center" : "block h-full w-full object-cover object-center"}
        />
      </div>
    ))}
  </div>
);

const HomeLogos = ({ logos = clients, title = "Empresas e marcas que fazem parte da nossa trajetória.", glp = false }: { logos?: ClientLogo[]; title?: string; glp?: boolean }) => {
  const [paused, setPaused] = useState(false);
  return (
  <section className={`overflow-hidden border-b border-institutional-line/70 bg-institutional-light py-10 sm:py-14 ${glp ? "institutional-glp-logos" : ""}`} aria-label={glp ? "Clientes do segmento GLP" : "Empresas e marcas"} data-ga-section={glp ? "autoridade" : undefined}>
    <div className={glp ? "institutional-container mb-8 flex flex-wrap items-center justify-between gap-5" : "institutional-container mb-8"}>
      <h2 className="max-w-xl text-2xl leading-tight text-institutional-black sm:text-3xl">
        {title}
      </h2>
      {glp && <button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)} className="rounded-xl border border-institutional-line px-4 py-2 text-sm text-institutional-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
        {paused ? "Retomar animação" : "Pausar animação"}
      </button>}
    </div>
    <div className="institutional-marquee flex" style={glp && paused ? { animationPlayState: "paused" } : undefined}>
      <LogoRow logos={logos} preserveOriginal={glp} />
      <LogoRow logos={logos} preserveOriginal={glp} hidden />
    </div>
  </section>
);
};

export default HomeLogos;
