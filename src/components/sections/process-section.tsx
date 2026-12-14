import Image from "next/image";
import { OPERATIONAL_STEPS } from "@/config/services";

export function ProcessSection() {
  return (
    <section id="proceso" className="border-t border-slate-100 bg-[#F8FAFC] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-extrabold tracking-[0.2em] text-[#FF6B0F] uppercase">
              Metodología Operativa
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-[#0B2545] sm:text-4xl">
              Control Integral de Cada Operación
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Cada lote atraviesa un proceso estandarizado desde su recepción hasta el puerto
              de destino, garantizando pureza, documentación clara y cumplimiento contractual.
            </p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/preparacion-exportacion.webp"
                  alt="Área de preparación, pesaje y embalaje de metales no ferrosos para exportación"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {OPERATIONAL_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-xl border border-slate-200 bg-white p-6 shadow-2xs transition-shadow hover:shadow-md"
              >
                <span className="font-display inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2545] text-sm font-extrabold text-[#FCB207]">
                  {item.step}
                </span>
                <h3 className="font-display mt-4 text-lg font-bold text-[#0B2545]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
