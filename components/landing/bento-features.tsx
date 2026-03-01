import {
  Split,
  QrCode,
  Columns3,
  LayoutGrid,
  ShieldCheck,
} from "lucide-react";

const bigCards = [
  {
    icon: Split,
    title: "Split Bill Inteligente",
    desc: "Divide la cuenta automáticamente por comensal. Cada persona ve solo lo que pidió y paga lo justo. Sin calculadoras, sin discusiones.",
    visual: "Vista Split Bill UI",
    tall: true,
  },
  {
    icon: QrCode,
    title: "Menú Digital con QR",
    desc: "Los comensales escanean, ven fotos, descripciones y disponibilidad en tiempo real. Piden sin esperar.",
    tall: true,
  },
];

const smallCards = [
  {
    icon: Columns3,
    title: "Tablero Kanban",
    desc: "Visualiza pedidos en Recibido, Preparando y Listo. Arrastra y gestiona en tiempo real.",
  },
  {
    icon: LayoutGrid,
    title: "Gestión de Mesas",
    desc: "Estado en tiempo real de cada mesa. Abre, cierra y gestiona comensales con un clic.",
  },
  {
    icon: ShieldCheck,
    title: "Multi-rol y Seguridad",
    desc: "Roles de Admin, Operador y Solo Lectura. Cada miembro ve solo lo que necesita.",
  },
];

export function BentoFeatures() {
  return (
    <section id="caracteristicas" className="bg-gray-50/50 px-6 py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 flex flex-col items-center gap-4">
          <span className="rounded-full bg-teal-100 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-teal-700 uppercase">
            Características
          </span>
          <h2 className="max-w-[600px] text-center text-3xl font-extrabold leading-tight text-slate-900 md:text-4xl lg:text-[44px] lg:leading-[1.15]">
            Todo lo que necesitas.
            <br />
            Nada que te sobre.
          </h2>
          <p className="text-center text-lg text-slate-500">
            Herramientas diseñadas para que tu restaurante funcione como reloj
          </p>
        </div>

        {/* Bento Grid */}
        <div className="flex flex-col gap-5">
          {/* Row 1 */}
          <div className="grid gap-5 md:grid-cols-[1fr_460px]">
            {bigCards.map((card) => (
              <div
                key={card.title}
                className="flex h-80 flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-shadow hover:shadow-[0_4px_20px_rgba(15,23,42,0.08)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100">
                  <card.icon className="h-6 w-6 text-teal-700" />
                </div>
                <h3 className="text-[22px] font-bold text-slate-900">
                  {card.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-slate-500">
                  {card.desc}
                </p>
                {card.visual && (
                  <div className="mt-auto flex flex-1 items-center justify-center rounded-[10px] bg-teal-50">
                    <span className="text-sm font-medium text-teal-400">
                      {card.visual}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div className="grid gap-5 md:grid-cols-3">
            {smallCards.map((card) => (
              <div
                key={card.title}
                className="flex h-60 flex-col gap-3.5 rounded-2xl border border-gray-200 bg-white p-7 shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-shadow hover:shadow-[0_4px_20px_rgba(15,23,42,0.08)]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-teal-100">
                  <card.icon className="h-[22px] w-[22px] text-teal-700" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-500">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
