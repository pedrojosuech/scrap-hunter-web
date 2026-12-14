import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description: `Política de privacidad y tratamiento de datos de contacto de ${SITE_CONFIG.companyName}.`,
  alternates: {
    canonical: "/privacidad",
  },
};

export default function PrivacidadPage() {
  return (
    <section className="bg-[#F8FAFC] py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#0B2545]/5 px-4 py-1.5 text-xs font-bold tracking-wider text-[#0B2545] uppercase">
            <ShieldCheck className="h-4 w-4 text-[#FF6B0F]" aria-hidden="true" />
            Protección de Datos Corporativos
          </div>

          <h1 className="font-display text-3xl font-extrabold text-[#0B2545] md:text-4xl">
            Política de Privacidad
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            {SITE_CONFIG.companyName} · RIF: {SITE_CONFIG.rif}
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 md:text-base">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B2545]">
                1. Responsable del tratamiento
              </h2>
              <p className="mt-2">
                {SITE_CONFIG.companyName}, con domicilio fiscal en {SITE_CONFIG.address.full}, es
                responsable del tratamiento de la información suministrada a través de los
                formularios y canales oficiales publicados en este sitio web.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-[#0B2545]">
                2. Datos recopilados y finalidad
              </h2>
              <p className="mt-2">
                Al completar nuestro formulario de contacto o solicitud comercial recopilamos
                únicamente los datos necesarios para atender tu requerimiento: nombre completo,
                correo electrónico, teléfono o WhatsApp, empresa (si aplica), tipo de operación
                solicitada y el detalle de tu mensaje. Esta información se utiliza exclusivamente
                para evaluar operaciones de compra de materiales no ferrosos, coordinar visitas a
                patio o gestionar propuestas de exportación bajo contrato.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-[#0B2545]">
                3. Resguardo y confidencialidad
              </h2>
              <p className="mt-2">
                No vendemos, alquilamos ni cedemos tus datos personales o comerciales a terceros.
                Las solicitudes se almacenan en servidores seguros bajo acceso restringido y
                validación técnica.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-[#0B2545]">
                4. Contacto para actualización o eliminación
              </h2>
              <p className="mt-2">
                Puedes solicitar en cualquier momento la revisión, actualización o eliminación de
                tus datos de contacto escribiendo a{" "}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="font-semibold text-[#226BA8] underline hover:text-[#FF6B0F]"
                >
                  {SITE_CONFIG.contact.email}
                </a>{" "}
                o comunicándote al teléfono{" "}
                <a
                  href={`tel:${SITE_CONFIG.contact.phoneE164}`}
                  className="font-semibold text-[#226BA8] underline hover:text-[#FF6B0F]"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-200 pt-6">
            <Button asChild variant="navy">
              <Link href="/">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Volver al inicio
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
