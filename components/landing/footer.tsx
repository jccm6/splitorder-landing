import { APP_REGISTER_URL, SUPPORT_EMAIL } from "@/lib/seo";
import Image from "next/image";

const columns = [
	{
		title: "Producto",
		links: [
			{ label: "Cómo funciona", href: "/#como-funciona" },
			{ label: "Características", href: "/#caracteristicas" },
			// { label: "Precios", href: "/#precios" },
			{ label: "FAQ", href: "/#faq" },
		],
	},
	// {
	// 	title: "Contacto",
	// 	links: [
	// 		{
	// 			label: "Crear cuenta",
	// 			href: APP_REGISTER_URL,
	// 		},
	// 		{ label: "Iniciar sesión", href: "https://app.splitorder.cl" },
	// 	],
	// },
];

export function Footer() {
	return (
		<footer className="bg-slate-900 px-6 py-12 lg:px-12">
			<div className="mx-auto max-w-7xl">
				{/* Top */}
				<div className="flex flex-col gap-10 md:flex-row md:justify-between">
					{/* Logo + Tagline */}
					<div className="max-w-70">
						<div className="mb-4 flex items-center gap-2.5">
							<Image src="/favicon.ico" alt="logo" width={35} height={35} />
							{/* <div className="flex h-7 w-7 items-center justify-center rounded-md bg-teal-700">
								<span className="text-sm font-extrabold text-white">S</span>
							</div> */}
							<span className="text-lg font-bold text-white">SplitOrder</span>
						</div>
						<p className="text-sm leading-relaxed text-slate-400">El sistema de gestión de restaurante que divide cuentas y multiplica experiencias.</p>
					</div>

					{/* Link Columns */}
					<div className="flex gap-16">
						{columns.map((col) => (
							<div key={col.title} className="flex flex-col gap-4">
								<p className="text-sm font-semibold text-white">{col.title}</p>
								{col.links.map((link) => (
									<a
										key={link.label}
										href={link.href}
										className="text-sm text-slate-400 transition-colors hover:text-white"
										rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
										target={link.href.startsWith("http") ? "_blank" : undefined}
									>
										{link.label}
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
					<p className="text-[13px] text-slate-500">© 2026 SplitOrder. Todos los derechos reservados.</p>
					<p className="text-[13px] text-slate-500">Soporte: {SUPPORT_EMAIL}</p>
				</div>
			</div>
		</footer>
	);
}
