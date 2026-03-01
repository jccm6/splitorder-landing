"use client";

import { NumberTicker } from "@/components/ui/number-ticker";

const stats = [
  { value: 200, prefix: "+", suffix: "", label: "Restaurantes activos" },
  { value: 50, prefix: "", suffix: "K+", label: "Pedidos procesados" },
  { value: 99.9, prefix: "", suffix: "%", label: "Uptime garantizado", decimals: 1 },
  { value: 2, prefix: "<", suffix: "min", label: "Tiempo de setup" },
];

export function Stats() {
  return (
    <section className="border-y border-slate-100 bg-white px-6 py-16 lg:px-12">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-1">
            <p className="text-4xl font-extrabold text-teal-700 md:text-5xl">
              {stat.prefix}
              <NumberTicker
                value={stat.value}
                decimalPlaces={stat.decimals ?? 0}
                className="text-teal-700"
              />
              {stat.suffix}
            </p>
            <p className="text-[15px] font-medium text-slate-500">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
