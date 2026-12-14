import Image from "next/image";
import Link from "next/link";
import { CalendarCheck2, Globe2, Layers, Plus } from "lucide-react";
import { ALL_TRADED_METALS, NON_FERROUS_METALS } from "@/config/metals";
import { SITE_CONFIG } from "@/config/site";

const VERIFIABLE_METRICS = [
  {
    icon: CalendarCheck2,
    value: String(SITE_CONFIG.foundedYear),
    label: "Inicio continuo de operaciones (+30 años)",
  },
  {
    icon: Globe2,
    value: "8+",
    label: "Destinos internacionales de exportación",
  },
  {
    icon: Layers,
    value: String(ALL_TRADED_METALS.length),
    label: "Metales no ferrosos principales clasificados",
  },
];

export function MetalsShowcaseSection() {
  return (
    <section id="metales" className="bg-[#0B2545] py-16 text-white md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Banda de métricas verificables */}
        <div className="grid gap-6 border-b border-white/15 pb-12 sm:grid-cols-3">
          {VERIFIABLE_METRICS.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#071A33]/80 p-5"
              >
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#FF6B0F]/40 bg-[#FF6B0F]/15 text-[#FF6B0F]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-3xl font-extrabold text-white">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-slate-300 sm:text-sm">
                    {metric.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Encabezado de metales */}
        <div className="mt-14 flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
          <div className="max-w-2xl">
            <span className="text-xs font-extrabold tracking-[0.2em] text-[#FCB207] uppercase">
              Portafolio de Materiales
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl">
              Metales No Ferrosos y Operaciones de Exportación
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-2 lg:max-w-md lg:justify-end">
            {ALL_TRADED_METALS.map((metal) => (
              <span
                key={metal}
                className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white"
              >
                {metal}
              </span>
            ))}
          </div>
        </div>

        {/* 4 tarjetas fotográficas estilo referencia */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {NON_FERROUS_METALS.map((item) => (
            <article
              key={item.id}
              className="group relative flex flex-col overflow-hidden rounded-xl bg-[#071A33] shadow-lg"
            >
              <div className="relative aspect-[3/3.4] w-full shrink-0 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071A33]/90 via-transparent to-transparent" />
              </div>

              <div className="relative -mt-12 mx-3 mb-3 flex flex-1 items-stretch justify-between overflow-hidden rounded-lg bg-white text-[#0B2545] shadow-md">
                <div className="flex-1 p-4">
                  <span className="block text-[10px] font-bold tracking-wider text-[#226BA8] uppercase">
                    {item.category}
                  </span>
                  <h3 className="font-display mt-0.5 text-base font-bold text-[#0B2545]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
                <Link
                  href="/#contacto"
                  aria-label={`Solicitar información sobre ${item.name}`}
                  className="flex w-11 shrink-0 items-center justify-center bg-[#FF6B0F] text-white transition-colors hover:bg-[#E55900]"
                >
                  <Plus className="h-5 w-5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
