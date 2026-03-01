import { Twitter, Instagram, Linkedin } from "lucide-react";

const columns = [
  {
    title: "Producto",
    links: ["Características", "Precios", "Changelog"],
  },
  {
    title: "Empresa",
    links: ["Sobre nosotros", "Blog", "Contacto"],
  },
  {
    title: "Legal",
    links: ["Privacidad", "Términos", "Cookies"],
  },
];

const socials = [
  { icon: Twitter, label: "Twitter" },
  { icon: Instagram, label: "Instagram" },
  { icon: Linkedin, label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="bg-slate-900 px-6 py-12 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Top */}
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          {/* Logo + Tagline */}
          <div className="max-w-[280px]">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-teal-700">
                <span className="text-sm font-extrabold text-white">S</span>
              </div>
              <span className="text-lg font-bold text-white">SplitOrder</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              El sistema de gestión de restaurante que divide cuentas y
              multiplica experiencias.
            </p>
          </div>

          {/* Link Columns */}
          <div className="flex gap-16">
            {columns.map((col) => (
              <div key={col.title} className="flex flex-col gap-4">
                <p className="text-sm font-semibold text-white">{col.title}</p>
                {col.links.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-slate-800" />

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-[13px] text-slate-500">
            © 2026 SplitOrder. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4">
            {socials.map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="text-slate-500 transition-colors hover:text-white"
              >
                <s.icon className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
