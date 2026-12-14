export interface MetalItem {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const NON_FERROUS_METALS: MetalItem[] = [
  {
    id: "cobre",
    name: "Cobre",
    category: "Alta conductividad y pureza",
    description:
      "Cableado desnudo, tubería y cobre industrial clasificado por grado para fundiciones internacionales.",
    image: "/images/metal-cobre.webp",
    imageAlt: "Chatarra de cobre clasificada lista para preparación y exportación",
  },
  {
    id: "laton-bronce",
    name: "Latón y Bronce",
    category: "Aleaciones de cobre",
    description:
      "Piezas mecanizadas, válvulas y chatarra sólida seleccionadas libres de impurezas ferrosas.",
    image: "/images/metal-laton-bronce.webp",
    imageAlt: "Piezas de latón y bronce industrial clasificadas",
  },
  {
    id: "aluminio",
    name: "Aluminio, Plomo y Zinc",
    category: "Metales compactados",
    description:
      "Perfilería y metales no ferrosos densificados en pacas listas para carga en contenedor.",
    image: "/images/almacen-metales-clasificados.webp",
    imageAlt: "Pacas compactadas de aluminio y metales no ferrosos en almacén",
  },
  {
    id: "acero-inoxidable-logistica",
    name: "Acero Inoxidable y Logística",
    category: "Despacho marítimo",
    description:
      "Lotes clasificados de acero inoxidable y preparación portuaria bajo estándares globales.",
    image: "/images/carga-maritima-muelle.webp",
    imageAlt: "Buque carguero en operación logística portuaria",
  },
];

export const ALL_TRADED_METALS: string[] = [
  "Cobre",
  "Aluminio",
  "Bronce",
  "Latón",
  "Plomo",
  "Zinc",
  "Acero Inoxidable",
];
