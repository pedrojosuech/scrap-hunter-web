import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Compass, Eye, HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/config/site";

const COMMITMENT_PILLARS = [
  {
    title: "Compra confiable",
    detail: "Operaciones claras, precios justos y pagos puntuales a proveedores y recolectores.",
  },
  {
    title: "Almacenamiento seguro",
    detail: "Instalaciones ordenadas que preservan la clasificación y calidad del material.",
  },
  {
    title: "Material listo para exportar",
    detail: "Limpieza, compactación y embalaje según especificaciones de cada comprador.",
  },
  {
    title: "Exportación bajo contrato",
    detail: "Experiencia con empresas internacionales cumpliendo plazos y volúmenes acordados.",
  },
];

export function AboutSection() {
  return (
    <section id="empresa" className="border-t border-slate-100 bg-[#F8FAFC] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Columna de texto */}
          <div className="lg:col-span-6">
            <span className="text-xs font-extrabold tracking-[0.2em] text-[#FF6B0F] uppercase">
              Quiénes Somos · Trayectoria desde {SITE_CONFIG.foundedYear}
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-[#0B2545] sm:text-4xl">
              Solidez, Cumplimiento y Responsabilidad Ambiental
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              <strong className="font-semibold text-[#0B2545]">{SITE_CONFIG.companyName}</strong>{" "}
              opera de forma continua desde 1995, sumando más de tres décadas de experiencia en
              la compra, resguardo y preparación de metales no ferrosos para exportación.
              Trabajamos bajo contrato con empresas internacionales y transnacionales,
              respaldando la transparencia y puntualidad de cada operación.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {COMMITMENT_PILLARS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-slate-200 bg-white p-4 shadow-2xs"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4.5 w-4.5 shrink-0 text-[#FF6B0F]"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-sm font-bold text-[#0B2545]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button asChild variant="navy">
                <Link href="/#contacto">Coordinar visita o reunión</Link>
              </Button>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600">
                <Image
                  src={SITE_CONFIG.venezuelaFlagPath}
                  alt="Bandera de Venezuela"
                  width={22}
                  height={15}
                  className="h-3.5 w-5.5 rounded-[2px] object-cover ring-1 ring-slate-300"
                />
                Sede en Coro, Estado Falcón · RIF {SITE_CONFIG.rif}
              </span>
            </div>
          </div>

          {/* Columna visual con badge +30 años */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-lg">
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl">
                  <Image
                    src="/images/almacen-metales-clasificados.webp"
                    alt="Almacén de Scrap Hunter con pacas de metales no ferrosos clasificados"
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Sello circular de trayectoria */}
              <div className="absolute -bottom-5 left-6 flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 border-white bg-[#0B2545] text-center text-white shadow-xl sm:h-32 sm:w-32">
                <span className="font-display text-2xl font-extrabold text-[#FCB207] sm:text-3xl">
                  +30
                </span>
                <span className="text-[11px] font-bold tracking-wider uppercase">
                  Años
                </span>
                <span className="text-[10px] text-slate-300">Desde 1995</span>
              </div>
            </div>
          </div>
        </div>

        {/* Misión, Visión y Valores */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2545] text-[#FCB207]">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-display mt-4 text-lg font-bold text-[#0B2545]">Misión</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {SITE_CONFIG.mission}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2545] text-[#FF6B0F]">
              <Eye className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-display mt-4 text-lg font-bold text-[#0B2545]">Visión</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {SITE_CONFIG.vision}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FF6B0F] text-white">
              <HeartHandshake className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="font-display mt-4 text-lg font-bold text-[#0B2545]">Valores</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {SITE_CONFIG.values.map((value) => (
                <li
                  key={value}
                  className="rounded-md border border-slate-200 bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#0B2545]"
                >
                  {value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
