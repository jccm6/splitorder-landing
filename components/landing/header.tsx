"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { APP_LOGIN_URL, APP_REGISTER_URL } from "@/lib/seo";
import Image from "next/image";

const navLinks = [
	{ label: "Cómo funciona", href: "/#como-funciona" },
	{ label: "Características", href: "/#caracteristicas" },
	// { label: "Precios", href: "/#precios" },
	{ label: "FAQ", href: "/#faq" },
];

export function Header() {
	const [mobileOpen, setMobileOpen] = useState(false);

	return (
		<header className="sticky top-0 z-50 w-full border-b border-gray-200/60 bg-white/90 backdrop-blur-md">
			<div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-12">
				{/* Logo */}
				<Link href="/" className="flex items-center gap-2.5" aria-label="Ir al inicio de SplitOrder">
					<Image src="/favicon.ico" alt="logo" width={35} height={35} />
					{/* <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-700">
						<span className="text-lg font-extrabold text-white">S</span>
					</div> */}
					<span className="text-xl font-bold text-slate-900">SplitOrder</span>
				</Link>

				{/* Desktop Nav */}
				<nav className="hidden items-center gap-8 md:flex">
					{navLinks.map((link) => (
						<a key={link.href} href={link.href} className="text-sm font-medium text-slate-500 transition-colors hover:text-slate-900">
							{link.label}
						</a>
					))}
				</nav>

				{/* Desktop Actions */}
				<div className="hidden items-center gap-3 md:flex">
					<a
						href={APP_REGISTER_URL}
						className="rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
						data-analytics-event="cta_demo_click"
					>
						Crear cuenta
					</a>
					<a
						href={APP_LOGIN_URL}
						target="_blank"
						rel="noopener noreferrer"
						className="rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-gray-50"
					>
						Iniciar sesión
					</a>
				</div>

				{/* Mobile Menu Button */}
				<button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
					{mobileOpen ? <X className="h-6 w-6 text-slate-900" /> : <Menu className="h-6 w-6 text-slate-900" />}
				</button>
			</div>

			{/* Mobile Menu */}
			{mobileOpen && (
				<div className="border-t border-gray-200 bg-white px-6 py-4 md:hidden">
					<nav className="flex flex-col gap-4">
						{navLinks.map((link) => (
							<a key={link.href} href={link.href} className="text-sm font-medium text-slate-500" onClick={() => setMobileOpen(false)}>
								{link.label}
							</a>
						))}
					</nav>
					<div className="mt-4 flex flex-col gap-3">
						<a
							href={APP_REGISTER_URL}
							className="rounded-lg bg-teal-700 px-5 py-2.5 text-center text-sm font-semibold text-white"
							data-analytics-event="cta_demo_click"
							onClick={() => setMobileOpen(false)}
						>
							Crear cuenta
						</a>
						<a href={APP_LOGIN_URL} target="_blank" rel="noopener noreferrer" className="text-center text-sm font-medium text-slate-900">
							Iniciar sesión
						</a>
					</div>
				</div>
			)}
		</header>
	);
}
