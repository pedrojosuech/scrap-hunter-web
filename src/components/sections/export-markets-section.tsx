import Image from "next/image";
import { ArrowRight, Globe2 } from "lucide-react";
import { EXPORT_DESTINATIONS } from "@/config/export-markets";
import { SITE_CONFIG } from "@/config/site";

export function ExportMarketsSection() {
  return (
    <section id="exportacion" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-extrabold tracking-[0.2em] text-[#FF6B0F] uppercase">
            Alcance Internacional
          </span>
          <h2 className="font-display mt-2 text-3xl font-extrabold text-[#0B2545] sm:text-4xl">
            Exportamos a Todo el Mundo
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Desde Venezuela suministramos lotes clasificados y embalados bajo contrato a
            empresas internacionales y transnacionales en los principales mercados industriales.
          </p>

          <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-[#F8FAFC] px-4 py-1.5 text-xs font-bold text-[#0B2545] shadow-2xs">
            <Image
              src={SITE_CONFIG.venezuelaFlagPath}
              alt="Bandera de Venezuela"
              width={24}
              height={16}
              className="h-4 w-6 rounded-[2px] object-cover ring-1 ring-slate-300"
            />
            <span>Origen: Falcón, Venezuela</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#FF6B0F]" aria-hidden="true" />
            <span>8 Destinos Globales</span>
          </div>
        </div>

        {/* Visual panorámico de exportación marítima */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-md">
          <div className="relative aspect-[16/7] w-full">
            <Image
              src="/images/exportacion-global-paises.webp"
              alt="Buque portacontenedores operando exportación hacia China, México, Canadá, India, Estados Unidos, Italia y Francia"
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Grid de 8 países destino con banderas oficiales */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-5">
          {EXPORT_DESTINATIONS.map((country) => (
            <div
              key={country.code}
              className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition-colors hover:border-[#FF6B0F]/40 hover:bg-white"
            >
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-white shadow-2xs">
                <Image
                  src={country.flagImage}
                  alt={`Bandera de ${country.name}`}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display truncate text-sm font-bold text-[#0B2545]">
                  {country.name}
                </p>
                <p className="flex items-center gap-1 text-xs text-slate-500">
                  <Globe2 className="h-3 w-3 shrink-0 text-[#FF6B0F]" aria-hidden="true" />
                  <span className="truncate">{country.region}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
