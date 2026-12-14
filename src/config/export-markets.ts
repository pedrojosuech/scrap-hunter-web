export interface ExportCountry {
  code: string;
  name: string;
  region: string;
  flagImage: string;
}

export const EXPORT_DESTINATIONS: ExportCountry[] = [
  {
    code: "CN",
    name: "China",
    region: "Asia Oriental",
    flagImage: "/images/flags/cn.webp",
  },
  {
    code: "MX",
    name: "México",
    region: "Norteamérica",
    flagImage: "/images/flags/mx.webp",
  },
  {
    code: "CA",
    name: "Canadá",
    region: "Norteamérica",
    flagImage: "/images/flags/ca.webp",
  },
  {
    code: "IN",
    name: "India",
    region: "Asia del Sur",
    flagImage: "/images/flags/in.webp",
  },
  {
    code: "US",
    name: "Estados Unidos",
    region: "Norteamérica",
    flagImage: "/images/flags/us.webp",
  },
  {
    code: "IT",
    name: "Italia",
    region: "Europa",
    flagImage: "/images/flags/it.webp",
  },
  {
    code: "TR",
    name: "Turquía",
    region: "Eurasia",
    flagImage: "/images/flags/tr.webp",
  },
  {
    code: "FR",
    name: "Francia",
    region: "Europa",
    flagImage: "/images/flags/fr.webp",
  },
];
