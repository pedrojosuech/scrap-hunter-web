import Image from "next/image";
import { buildWhatsAppUrl } from "@/config/site";

export function WhatsAppFloatButton() {
  const url = buildWhatsAppUrl(
    "Hola, me gustaría recibir asesoría comercial de Scrap Hunter C.A.",
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chatear por WhatsApp con Scrap Hunter"
      className="fixed right-5 bottom-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-4 ring-white/80 transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B2545]"
    >
      <Image
        src="/icons/whatsapp-icon.svg"
        alt=""
        width={28}
        height={28}
        className="h-7 w-7 brightness-0 invert"
      />
    </a>
  );
}
