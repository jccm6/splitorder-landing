import { ArrowRight } from "lucide-react";
import { RetroGrid } from "@/components/ui/retro-grid";

export function CTAFinal() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-teal-50 via-teal-100 to-teal-50 px-6 py-20 lg:px-12 lg:py-24">
      <RetroGrid
        angle={65}
        cellSize={60}
        opacity={0.3}
        lightLineColor="#0F766E"
      />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6">
        <h2 className="text-center text-3xl font-extrabold text-slate-900 md:text-4xl lg:text-[44px]">
          Transforma tu restaurante hoy
        </h2>
        <p className="max-w-[600px] text-center text-lg leading-relaxed text-gray-700">
          Únete a cientos de restaurantes que ya usan SplitOrder para ofrecer
          una experiencia moderna a sus comensales.
        </p>
        <a
          href="#"
          className="flex items-center gap-2 rounded-xl bg-teal-700 px-10 py-[18px] text-lg font-bold text-white shadow-[0_6px_20px_rgba(15,118,110,0.25)] transition-all hover:bg-teal-800 hover:shadow-[0_8px_28px_rgba(15,118,110,0.35)]"
        >
          Empieza Gratis Ahora
          <ArrowRight className="h-5 w-5" />
        </a>
        <p className="text-sm text-slate-500">
          Sin tarjeta de crédito · Configuración en 2 minutos · Cancela cuando
          quieras
        </p>
      </div>
    </section>
  );
}
