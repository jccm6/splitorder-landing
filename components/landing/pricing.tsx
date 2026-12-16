import { Check } from "lucide-react";
import { APP_LOGIN_URL, APP_REGISTER_URL, SUPPORT_EMAIL } from "@/lib/seo";

const tiers = [
  {
    name: "Starter",
    desc: "Para empezar a digitalizar tu restaurante",
    price: "Gratis",
    per: "",
    features: [
      "Hasta 5 mesas",
      "Menú digital con QR",
      "Split bill básico",
      "1 usuario administrador",
    ],
    cta: "Empezar Gratis",
    href: APP_LOGIN_URL,
    highlighted: false,
  },
  {
    name: "Pro",
    desc: "Para restaurantes que quieren crecer",
    price: "$29",
    per: "/mes",
    badge: "POPULAR",
    features: [
      "Mesas ilimitadas",
      "Tablero Kanban de pedidos",
      "Multi-rol (Admin, Operador, Viewer)",
      "Soporte prioritario",
      "Analíticas avanzadas",
    ],
    cta: "Comenzar con Pro",
    href: APP_REGISTER_URL,
    highlighted: true,
  },
  {
    name: "Enterprise",
    desc: "Para cadenas y operaciones grandes",
    price: "Custom",
    per: "",
    features: [
      "Todo lo de Pro",
      "API e integraciones",
      "SLA garantizado",
      "Soporte dedicado 24/7",
    ],
    cta: "Contactar soporte",
    href: `mailto:${SUPPORT_EMAIL}`,
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="precios" className="bg-white px-6 py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 flex flex-col items-center gap-4">
          <span className="rounded-full bg-teal-100 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-teal-700 uppercase">
            Precios
          </span>
          <h2 className="text-center text-3xl font-extrabold text-slate-900 md:text-4xl lg:text-[44px]">
            Planes para cada restaurante
          </h2>
          <p className="text-center text-lg text-slate-500">
            Empieza gratis, escala cuando quieras
          </p>
        </div>

        {/* Tier Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col gap-6 rounded-2xl p-8 ${
                tier.highlighted
                  ? "border-2 border-teal-700 bg-white shadow-[0_8px_32px_rgba(15,118,110,0.1)]"
                  : "border border-gray-200 bg-white"
              }`}
            >
              {/* Badge */}
              {tier.badge && (
                <span className="w-fit rounded-full bg-teal-700 px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
                  {tier.badge}
                </span>
              )}

              {/* Name + Desc */}
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-semibold text-slate-900">
                  {tier.name}
                </h3>
                <p className="text-sm text-slate-500">{tier.desc}</p>
              </div>

              {/* Price */}
              <div className="flex items-end gap-1">
                <span className="text-[40px] font-extrabold leading-none text-slate-900">
                  {tier.price}
                </span>
                {tier.per && (
                  <span className="mb-1 text-base text-slate-500">
                    {tier.per}
                  </span>
                )}
              </div>

              {/* Divider */}
              <div className="h-px bg-gray-200" />

              {/* Features */}
              <ul className="flex flex-col gap-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <Check className="h-[18px] w-[18px] shrink-0 text-teal-700" />
                    <span className="text-sm text-gray-700">{f}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={tier.href}
                className={`mt-auto w-full rounded-[10px] py-3.5 text-center text-[15px] font-semibold transition-colors ${
                  tier.highlighted
                    ? "bg-teal-700 text-white shadow-[0_4px_12px_rgba(15,118,110,0.2)] hover:bg-teal-800"
                    : "border-[1.5px] border-gray-200 bg-white text-slate-900 hover:bg-gray-50"
                }`}
                data-analytics-event="cta_demo_click"
                target={tier.href.startsWith("http") ? "_blank" : undefined}
                rel={tier.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
