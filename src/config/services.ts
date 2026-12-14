export interface ActivityItem {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export const CORE_ACTIVITIES: ActivityItem[] = [
  {
    id: "compra-no-ferrosos",
    title: "Compra de materiales no ferrosos",
    shortTitle: "Compra de Materiales",
    description:
      "Adquisición directa de cobre, aluminio, bronce, latón, plomo, zinc y acero inoxidable a proveedores y recolectores, con pesaje transparente, precios justos y pagos puntuales.",
    image: "/images/compra-pesaje-metales.webp",
    imageAlt: "Recepción y pesaje industrial de metales no ferrosos en Scrap Hunter",
    whatsappMessage:
      "Hola, deseo vender material no ferroso a Scrap Hunter C.A. ¿Podemos coordinar evaluación y precio?",
  },
  {
    id: "almacenamiento-seguro",
    title: "Almacenamiento seguro",
    shortTitle: "Almacenamiento Seguro",
    description:
      "Resguardo ordenado en instalaciones preparadas que conservan la clasificación, pureza y trazabilidad de cada lote hasta su despacho.",
    image: "/images/almacen-metales-clasificados.webp",
    imageAlt: "Almacén industrial ordenado con pacas de metales no ferrosos clasificados",
    whatsappMessage:
      "Hola, quisiera conocer más sobre la capacidad de acopio y almacenamiento de Scrap Hunter C.A.",
  },
  {
    id: "preparacion-exportacion",
    title: "Preparación para exportación",
    shortTitle: "Preparación y Clasificación",
    description:
      "Selección, clasificación rigurosa, limpieza, compactación y embalaje técnico conforme a las especificaciones exactas de cada comprador internacional.",
    image: "/images/preparacion-exportacion.webp",
    imageAlt: "Patio de preparación, clasificación y embalaje de metales para exportación",
    whatsappMessage:
      "Hola, solicito información sobre especificaciones de clasificación y embalaje para exportación.",
  },
  {
    id: "exportacion-bajo-contrato",
    title: "Exportación bajo contrato",
    shortTitle: "Exportación Bajo Contrato",
    description:
      "Suministro continuo a empresas internacionales y transnacionales con estricto cumplimiento de plazos, volúmenes y estándares contractuales.",
    image: "/images/buque-contenedores-exportacion.webp",
    imageAlt: "Buque portacontenedores para exportación marítima internacional",
    whatsappMessage:
      "Hola, represento a una empresa compradora y deseo conversar sobre suministro de metales no ferrosos bajo contrato.",
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const OPERATIONAL_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Recepción y pesaje transparente",
    description:
      "Evaluación técnica en patio con básculas industriales certificadas y liquidación puntual para proveedores y recolectores.",
  },
  {
    step: "02",
    title: "Clasificación y control de pureza",
    description:
      "Separación rigurosa por aleación y grado comercial (cobre, aluminio, bronce, latón, plomo, zinc y acero inoxidable).",
  },
  {
    step: "03",
    title: "Compactación, resguardo y embalaje",
    description:
      "Almacenamiento seguro y acondicionamiento en pacas o contenedores según requerimientos del mercado internacional.",
  },
  {
    step: "04",
    title: "Despacho marítimo bajo contrato",
    description:
      "Consolidación logística y cumplimiento estricto de cronogramas, documentación y volúmenes acordados con aliados globales.",
  },
];
