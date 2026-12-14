import Image from "next/image";
import { HelpCircle, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";
import { ContactForm } from "@/modules/leads/presentation/components/contact-form";

const FAQS = [
  {
    q: "¿Qué materiales no ferrosos compran?",
    a: "Adquirimos cobre, aluminio, bronce, latón, plomo, zinc y acero inoxidable a proveedores y recolectores.",
  },
  {
    q: "¿Operan exportaciones bajo contrato?",
    a: "Sí. Preparamos, clasificamos, compactamos y embalamos material bajo contrato con empresas internacionales y transnacionales.",
  },
  {
    q: "¿Cómo coordinar una visita a las instalaciones?",
    a: "Puedes escribirnos mediante este formulario o por WhatsApp directo para agendar recepción o reunión en Coro, Estado Falcón.",
  },
];

export function ContactSection() {
  const whatsappUrl = buildWhatsAppUrl(
    "Hola, me comunico desde la sección de contacto de Scrap Hunter C.A.",
  );

  return (
    <section id="contacto" className="relative bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-xl lg:grid lg:grid-cols-12">
          {/* Columna izquierda: tarjeta naranja industrial con formulario */}
          <div className="bg-[#FF6B0F] p-7 text-white sm:p-10 lg:col-span-7">
            <span className="inline-block rounded-md bg-[#0B2545] px-3 py-1 text-xs font-bold tracking-wider text-[#FCB207] uppercase">
              Contacto Comercial
            </span>
            <h2 className="font-display mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              Solicitar Cotización o Contacto
            </h2>
            <p className="mt-2 mb-6 text-sm leading-relaxed text-white/95">
              Ya sea para vender material no ferroso o establecer una relación de suministro
              internacional bajo contrato, completa tus datos y te responderemos a la brevedad.
            </p>

            <ContactForm />
          </div>

          {/* Columna derecha: canales oficiales y preguntas frecuentes */}
          <div className="flex flex-col justify-between bg-[#F8FAFC] p-7 sm:p-10 lg:col-span-5">
            <div>
              <span className="text-xs font-extrabold tracking-[0.2em] text-[#226BA8] uppercase">
                Atención Directa
              </span>
              <h3 className="font-display mt-2 text-2xl font-extrabold text-[#0B2545]">
                Canales Oficiales
              </h3>

              <div className="mt-6 space-y-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-xl border border-emerald-200 bg-white p-4 shadow-2xs transition-colors hover:border-emerald-400"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#25D366] text-white">
                    <Image
                      src="/icons/whatsapp-icon.svg"
                      alt=""
                      width={22}
                      height={22}
                      className="h-5.5 w-5.5 brightness-0 invert"
                    />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-emerald-700 uppercase">
                      WhatsApp Directo
                    </p>
                    <p className="font-display text-base font-bold text-[#0B2545]">
                      {SITE_CONFIG.contact.phoneDisplay}
                    </p>
                  </div>
                </a>

                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B0F]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-500 uppercase">Correo</p>
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="font-display block truncate text-sm font-bold text-[#0B2545] hover:text-[#FF6B0F]"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#226BA8]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold text-slate-500 uppercase">Teléfono</p>
                      <a
                        href={`tel:${SITE_CONFIG.contact.phoneE164}`}
                        className="font-display text-sm font-bold text-[#0B2545] hover:text-[#FF6B0F]"
                      >
                        {SITE_CONFIG.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B0F]" aria-hidden="true" />
                    <div>
                      <p className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase">
                        <span>Sede Principal · RIF {SITE_CONFIG.rif}</span>
                        <Image
                          src={SITE_CONFIG.venezuelaFlagPath}
                          alt="Bandera de Venezuela"
                          width={20}
                          height={14}
                          className="h-3.5 w-5 rounded-[2px] object-cover ring-1 ring-slate-300"
                        />
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
                        {SITE_CONFIG.address.full}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Preguntas frecuentes */}
            <div className="mt-8 border-t border-slate-200 pt-6">
              <h4 className="font-display flex items-center gap-2 text-sm font-bold text-[#0B2545] uppercase">
                <HelpCircle className="h-4 w-4 text-[#FF6B0F]" aria-hidden="true" />
                Preguntas Frecuentes
              </h4>
              <dl className="mt-4 space-y-3">
                {FAQS.map((faq) => (
                  <div key={faq.q}>
                    <dt className="text-xs font-bold text-[#0B2545]">{faq.q}</dt>
                    <dd className="mt-0.5 text-xs leading-relaxed text-slate-600">{faq.a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
