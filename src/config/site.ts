export interface SocialLinkConfig {
  id: "whatsapp" | "instagram" | "facebook" | "mail";
  label: string;
  href: string | null;
  iconPath: string;
  isExternal: boolean;
}

export const SITE_CONFIG = {
  companyName: "SCRAP HUNTER C.A.",
  shortName: "Scrap Hunter",
  rif: "J-41260666-2",
  foundedYear: 1995,
  experienceYearsLabel: "+30 años",
  venezuelaFlagPath: "/images/flags/ve.webp",
  locale: "es_VE",
  language: "es",
  address: {
    street: "Sector San José, Calle Rómulo Gallegos entre Altamira y Páez",
    postalCode: "4101",
    city: "Coro",
    state: "Estado Falcón",
    country: "Venezuela",
    full: "Sector San José, Calle Rómulo Gallegos entre Altamira y Páez, Zona Postal 4101, Coro, Estado Falcón, Venezuela",
  },
  contact: {
    email: "scraphunterve@gmail.com",
    phoneDisplay: "+58 4124498926",
    phoneE164: "+584124498926",
    whatsappNumber: "584124498926",
  },
  mission:
    "Recuperar y comercializar metales no ferrosos de forma responsable y eficiente, garantizando a nuestros clientes internacionales calidad, puntualidad y cumplimiento en cada exportación, y contribuyendo al cuidado del ambiente a través del reciclaje.",
  vision:
    "Ser una empresa líder y de referencia en la exportación de metales no ferrosos, reconocida internacionalmente por su solidez, su cumplimiento contractual y su compromiso con el reciclaje y el desarrollo sostenible.",
  values: [
    "Honestidad",
    "Puntualidad",
    "Calidad",
    "Responsabilidad ambiental",
    "Compromiso con el cliente",
  ],
  navigation: [
    { label: "Inicio", href: "/#inicio" },
    { label: "Empresa", href: "/#empresa" },
    { label: "Actividades", href: "/#actividades" },
    { label: "Metales", href: "/#metales" },
    { label: "Exportación", href: "/#exportacion" },
    { label: "Contacto", href: "/#contacto" },
  ],
  socialLinks: [
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: "https://wa.me/584124498926?text=Hola%2C%20me%20comunico%20desde%20el%20sitio%20web%20de%20Scrap%20Hunter%20C.A.%20para%20solicitar%20informaci%C3%B3n.",
      iconPath: "/icons/whatsapp-icon.svg",
      isExternal: true,
    },
    {
      id: "instagram",
      label: "Instagram",
      href: null,
      iconPath: "/icons/instagram-icon.svg",
      isExternal: true,
    },
    {
      id: "facebook",
      label: "Facebook",
      href: null,
      iconPath: "/icons/facebook-icon.svg",
      isExternal: true,
    },
    {
      id: "mail",
      label: "Correo electrónico",
      href: "mailto:scraphunterve@gmail.com",
      iconPath: "/icons/mail-icon.svg",
      isExternal: false,
    },
  ] satisfies SocialLinkConfig[],
} as const;

export function buildWhatsAppUrl(customMessage: string): string {
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
}
