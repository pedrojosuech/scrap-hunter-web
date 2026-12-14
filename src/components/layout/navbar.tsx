"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/config/site";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const whatsappGeneralUrl = buildWhatsAppUrl(
    "Hola, me comunico desde la web de Scrap Hunter C.A. para solicitar información.",
  );

  return (
    <header className="sticky top-0 z-50 w-full shadow-md">
      {/* Barra superior de utilidades */}
      <div className="hidden border-b border-white/10 bg-[#071A33] text-xs text-slate-300 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <span className="font-semibold text-white">
              RIF: {SITE_CONFIG.rif}
            </span>
            <span className="inline-flex items-center gap-2">
              <Image
                src={SITE_CONFIG.venezuelaFlagPath}
                alt="Venezuela"
                width={20}
                height={14}
                className="h-3.5 w-5 rounded-[2px] object-cover ring-1 ring-white/20"
              />
              <MapPin className="h-3.5 w-3.5 text-[#FF6B0F]" aria-hidden="true" />
              Coro, Estado Falcón, Venezuela · Desde {SITE_CONFIG.foundedYear}
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#FF6B0F]" aria-hidden="true" />
              {SITE_CONFIG.contact.email}
            </a>
            <a
              href={`tel:${SITE_CONFIG.contact.phoneE164}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-[#FCB207]" aria-hidden="true" />
              {SITE_CONFIG.contact.phoneDisplay}
            </a>
            <div className="flex items-center gap-2 border-l border-white/15 pl-4">
              {SITE_CONFIG.socialLinks.map((item) =>
                item.href ? (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.isExternal ? "_blank" : undefined}
                    rel={item.isExternal ? "noopener noreferrer" : undefined}
                    aria-label={item.label}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/10 p-1 transition-colors hover:bg-[#FF6B0F]"
                  >
                    <Image
                      src={item.iconPath}
                      alt=""
                      width={14}
                      height={14}
                      className="h-3.5 w-3.5 brightness-0 invert"
                    />
                  </a>
                ) : (
                  <span
                    key={item.id}
                    title={`${item.label} (próximamente)`}
                    aria-label={`${item.label} (enlace corporativo pendiente)`}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/5 p-1 opacity-50"
                  >
                    <Image
                      src={item.iconPath}
                      alt=""
                      width={14}
                      height={14}
                      className="h-3.5 w-3.5 brightness-0 invert"
                    />
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Barra de navegación principal */}
      <div className="bg-[#0B2545] text-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/#inicio"
            className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B0F] rounded-lg"
          >
            <Image
              src="/images/logo-shca-circular.webp"
              alt={`Logotipo de ${SITE_CONFIG.companyName}`}
              width={56}
              height={56}
              priority
              className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14"
            />
            <div className="leading-tight">
              <span className="font-display block text-base font-extrabold tracking-tight text-white sm:text-lg">
                SCRAP HUNTER C.A.
              </span>
              <span className="block text-[11px] font-medium tracking-wider text-[#FCB207] uppercase">
                Metales No Ferrosos
              </span>
            </div>
          </Link>

          <nav aria-label="Navegación principal" className="hidden items-center gap-7 lg:flex">
            {SITE_CONFIG.navigation.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-200 transition-colors hover:text-[#FF6B0F]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button asChild variant="outlineLight" size="sm">
              <a href={whatsappGeneralUrl} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
            </Button>
            <Button asChild variant="primary" size="md">
              <Link href="/#contacto">Solicitar Cotización</Link>
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <a
              href={whatsappGeneralUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contactar por WhatsApp"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#FF6B0F] text-white transition-colors hover:bg-[#E55900]"
            >
              <Image
                src="/icons/whatsapp-icon.svg"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 brightness-0 invert"
              />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white hover:bg-white/10 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Menú móvil */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Navegación móvil"
            className="border-t border-white/10 bg-[#071A33] px-4 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-3">
              {SITE_CONFIG.navigation.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 border-t border-white/10 pt-3">
                <Button asChild variant="primary" className="w-full">
                  <Link href="/#contacto" onClick={() => setMobileMenuOpen(false)}>
                    Solicitar Cotización
                  </Link>
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
