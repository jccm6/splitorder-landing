const testimonials = [
  {
    stars: 5,
    quote:
      '"SplitOrder transformó nuestro servicio. Los comensales piden solos y la cuenta se divide sin dramas. Nuestros meseros ahora atienden mejor."',
    initials: "MC",
    name: "María Cortés",
    role: "Dueña, La Parrilla Central",
    avatarBg: "bg-slate-200",
    avatarText: "text-slate-500",
  },
  {
    stars: 5,
    quote:
      '"El tablero Kanban de pedidos es genial. Veo todo lo que pasa en cocina en tiempo real. Reducimos los tiempos de espera un 40%."',
    initials: "RV",
    name: "Roberto Valdés",
    role: "Chef Ejecutivo, Don Julio",
    avatarBg: "bg-blue-100",
    avatarText: "text-blue-500",
  },
  {
    stars: 5,
    quote:
      '"Montamos SplitOrder en menos de 2 minutos. La interfaz es tan intuitiva que mi equipo no necesitó capacitación. Increíble."',
    initials: "LP",
    name: "Laura Peña",
    role: "Gerente, Casa Toscana",
    avatarBg: "bg-amber-100",
    avatarText: "text-amber-600",
  },
];

export function Testimonials() {
  return (
    <section id="testimonios" className="bg-gray-50/50 px-6 py-20 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 flex flex-col items-center gap-4">
          <span className="rounded-full bg-teal-100 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-teal-700 uppercase">
            Testimonios
          </span>
          <h2 className="text-center text-3xl font-extrabold text-slate-900 md:text-4xl lg:text-[44px]">
            Restaurantes en Chile que ya operan con SplitOrder
          </h2>
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="flex flex-col gap-5 rounded-2xl border border-gray-200 bg-white p-7 shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-shadow hover:shadow-[0_4px_20px_rgba(15,23,42,0.08)]"
            >
              <p className="text-base text-amber-500">
                {"★".repeat(t.stars)}
              </p>
              <p className="flex-1 text-[15px] leading-relaxed text-gray-700">
                {t.quote}
              </p>
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${t.avatarBg}`}
                >
                  <span className={`text-sm font-semibold ${t.avatarText}`}>
                    {t.initials}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {t.name}
                  </p>
                  <p className="text-[13px] text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
