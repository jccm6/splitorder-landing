import { Marquee } from "@/components/ui/marquee";

const restaurants = [
  "La Parrilla",
  "Don Julio",
  "El Fogón",
  "Sabores",
  "Casa Toscana",
  "Mar y Tierra",
];

export function LogoCloud() {
  return (
    <section className="border-y border-slate-100 bg-gray-50/50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <p className="mb-8 text-center text-sm font-medium tracking-wider text-slate-400 uppercase">
          Restaurantes que confían en SplitOrder
        </p>
        <Marquee pauseOnHover className="[--duration:30s] [--gap:3rem]">
          {restaurants.map((name) => (
            <span
              key={name}
              className="mx-4 text-xl font-bold text-slate-300 select-none"
            >
              {name}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
