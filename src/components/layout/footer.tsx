import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { CORE_ACTIVITIES } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B2545] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Columna 1: Marca */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src={SITE_CONFIG.venezuelaFlagPath}
                alt="Bandera de Venezuela"
                width={44}
                height={30}
                className="h-7 w-10.5 shrink-0 rounded-xs object-cover ring-1 ring-white/25 shadow-xs"
              />
              <Image
                src="/images/logo-shca-circular.webp"
                alt={`Logotipo de ${SITE_CONFIG.companyName}`}
                width={64}
                height={64}
                className="h-14 w-14 shrink-0 object-contain"
              />
              <div>
                <p className="font-display text-base font-extrabold text-white">
                  {SITE_CONFIG.companyName}
                </p>
                <p className="text-xs font-semibold text-[#FCB207]">
                  RIF: {SITE_CONFIG.rif}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Operando de forma continua desde {SITE_CONFIG.foundedYear}. Compra confiable,
              almacenamiento seguro y exportación bajo contrato de metales no ferrosos hacia
              mercados internacionales.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {SITE_CONFIG.socialLinks.map((item) =>
                item.href ? (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.isExternal ? "_blank" : undefined}
                    rel={item.isExternal ? "noopener noreferrer" : undefined}
                    aria-label={item.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-[#FF6B0F]"
                  >
                    <Image
                      src={item.iconPath}
                      alt=""
                      width={18}
                      height={18}
                      className="h-4.5 w-4.5 brightness-0 invert"
                    />
                  </a>
                ) : (
                  <span
                    key={item.id}
                    title={`${item.label} (próximamente)`}
                    aria-label={`${item.label} (enlace corporativo pendiente)`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 opacity-45"
                  >
                    <Image
                      src={item.iconPath}
                      alt=""
                      width={18}
                      height={18}
                      className="h-4.5 w-4.5 brightness-0 invert"
                    />
                  </span>
                ),
              )}
            </div>
          </div>

          {/* Columna 2: Enlaces rápidos */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Navegación
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.navigation.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#FF6B0F]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacidad"
                  className="transition-colors hover:text-[#FF6B0F]"
                >
                  Política de Privacidad
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Actividades */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Actividades Principales
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CORE_ACTIVITIES.map((activity) => (
                <li key={activity.id}>
                  <Link
                    href="/#actividades"
                    className="transition-colors hover:text-[#FF6B0F]"
                  >
                    {activity.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 4: Contacto */}
          <div>
            <h3 className="font-display text-sm font-bold tracking-wider text-white uppercase">
              Contacto Corporativo
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B0F]" aria-hidden="true" />
                <span>{SITE_CONFIG.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#FCB207]" aria-hidden="true" />
                <a
                  href={`tel:${SITE_CONFIG.contact.phoneE164}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#FF6B0F]" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#071A33]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {currentYear} {SITE_CONFIG.companyName} · RIF: {SITE_CONFIG.rif}. Todos los
            derechos reservados.
          </p>
          <Link href="/privacidad" className="transition-colors hover:text-white">
            Política de Privacidad
          </Link>
        </div>
      </div>
    </footer>
  );
}
