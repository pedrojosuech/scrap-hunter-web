import Image from "next/image";
import { ArrowRight, PackageCheck, Scale, Ship, Warehouse } from "lucide-react";
import { CORE_ACTIVITIES } from "@/config/services";
import { buildWhatsAppUrl } from "@/config/site";

const ACTIVITY_ICONS = {
  "compra-no-ferrosos": Scale,
  "almacenamiento-seguro": Warehouse,
  "preparacion-exportacion": PackageCheck,
  "exportacion-bajo-contrato": Ship,
} as const;

export function ActivitiesSection() {
  return (
    <section id="actividades" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-extrabold tracking-[0.2em] text-[#FF6B0F] uppercase">
            Lo que hacemos
          </span>
          <h2 className="font-display mt-2 text-3xl font-extrabold text-[#0B2545] sm:text-4xl">
            Nuestras Actividades Principales
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Respaldo integral desde la recepción en patio para proveedores hasta el despacho
            marítimo bajo especificaciones internacionales.
          </p>
        </div>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_ACTIVITIES.map((activity) => {
            const Icon =
              ACTIVITY_ICONS[activity.id as keyof typeof ACTIVITY_ICONS] ?? Scale;
            const whatsappHref = buildWhatsAppUrl(activity.whatsappMessage);

            return (
              <article
                key={activity.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={activity.image}
                    alt={activity.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="relative -mt-6 mx-3 mb-3 flex flex-1 flex-col rounded-lg bg-white p-5 shadow-md">
                  <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#FF6B0F] text-white shadow-sm">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0B2545]">
                    {activity.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {activity.description}
                  </p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#226BA8] uppercase transition-colors hover:text-[#FF6B0F]"
                  >
                    Consultar por WhatsApp
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
