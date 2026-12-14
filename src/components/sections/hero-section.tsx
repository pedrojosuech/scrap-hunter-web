import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Anchor, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hola, deseo información sobre venta de metales no ferrosos o exportación bajo contrato con Scrap Hunter C.A.",
  );

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#0B2545] pt-12 pb-24 text-white md:pt-16 md:pb-32"
    >
      {/* Fondo atmosférico portuario sutil */}
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <Image
          src="/images/hero-puerto-nocturno.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2545] via-[#0B2545]/95 to-[#0B2545]/80" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Columna izquierda */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 backdrop-blur-xs">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#FF6B0F] text-white">
              <Anchor className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="text-xs font-bold tracking-wider text-[#FCB207] uppercase">
              Desde {SITE_CONFIG.foundedYear} · {SITE_CONFIG.experienceYearsLabel} de trayectoria
            </span>
          </div>

          <h1 className="font-display mt-6 text-4xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
            Metales No Ferrosos Listos para{" "}
            <span className="text-[#FF6B0F]">Exportación Global</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            En <strong className="font-semibold text-white">{SITE_CONFIG.companyName}</strong>{" "}
            compramos, almacenamos y preparamos cobre, aluminio, bronce, latón, plomo, zinc y
            acero inoxidable con clasificación rigurosa y cumplimiento bajo contrato para
            empresas internacionales y transnacionales.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <Button asChild variant="primary" size="lg">
              <Link href="/#contacto">
                Solicitar Cotización
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outlineLight" size="lg">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Image
                  src="/icons/whatsapp-icon.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="h-4.5 w-4.5 brightness-0 invert"
                />
                Contactar por WhatsApp
              </a>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-xs text-slate-300 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#FCB207]" aria-hidden="true" />
              Pagos puntuales a proveedores
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#FCB207]" aria-hidden="true" />
              Despacho a 8+ mercados internacionales
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#FCB207]" aria-hidden="true" />
              RIF: {SITE_CONFIG.rif}
            </span>
          </div>
        </div>

        {/* Columna derecha: tarjeta visual portuaria */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#071A33] shadow-2xl">
              <div className="relative aspect-[4/4.3] w-full">
                <Image
                  src="/images/hero-puerto-nocturno.webp"
                  alt="Operación nocturna de carga marítima en puerto de exportación"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071A33] via-[#071A33]/75 to-transparent p-6">
                  <span className="inline-block rounded-md bg-[#FF6B0F] px-2.5 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
                    Operación Bajo Contrato
                  </span>
                  <p className="font-display mt-2 text-lg font-bold text-white">
                    Clasificación, compactación y embalaje técnico
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    Coro, Estado Falcón → Puertos internacionales
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cinta geométrica diagonal naranja inferior (referencia visual) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 overflow-hidden md:h-20"
      >
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <polygon points="0,100 720,25 1440,100" fill="#FF6B0F" />
          <polygon points="0,100 720,58 1440,100" fill="#FFFFFF" />
        </svg>
      </div>
    </section>
  );
}
