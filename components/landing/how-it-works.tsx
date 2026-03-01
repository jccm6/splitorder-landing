import { QrCode, Smartphone, Receipt } from "lucide-react";

const steps = [
  {
    num: "1",
    icon: QrCode,
    title: "Escanea el QR",
    desc: "Cada mesa tiene un código QR único. El comensal lo escanea y accede al menú digital al instante.",
  },
  {
    num: "2",
    icon: Smartphone,
    title: "Pide desde tu celular",
    desc: "Cada comensal elige sus platos de forma independiente. Sin esperar al mesero, sin confusiones.",
  },
  {
    num: "3",
    icon: Receipt,
    title: "Divide y paga",
    desc: "La cuenta se divide automáticamente por comensal. Cada uno ve exactamente lo que pidió y cuánto debe.",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-white px-6 py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 flex flex-col items-center gap-4">
          <span className="rounded-full bg-teal-100 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-teal-700 uppercase">
            Simple y rápido
          </span>
          <h2 className="text-center text-3xl font-extrabold text-slate-900 md:text-4xl lg:text-[44px]">
            Cómo funciona SplitOrder
          </h2>
          <p className="max-w-[500px] text-center text-lg text-slate-500">
            En 3 simples pasos, transforma la experiencia de tus comensales
          </p>
        </div>

        {/* Steps */}
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.num}
              className="flex flex-col items-center gap-5 rounded-2xl border border-gray-200 bg-white p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-shadow hover:shadow-[0_4px_20px_rgba(15,23,42,0.08)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-700">
                <span className="text-xl font-bold text-white">
                  {step.num}
                </span>
              </div>
              <step.icon className="h-10 w-10 text-teal-700" />
              <h3 className="text-center text-xl font-bold text-slate-900">
                {step.title}
              </h3>
              <p className="max-w-[280px] text-center text-[15px] leading-relaxed text-slate-500">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
